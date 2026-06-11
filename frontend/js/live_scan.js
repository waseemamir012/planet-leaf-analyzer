let stream = null;
let analysisInterval = null;
let isPaused = false;

async function initLiveScan() {
    const video = document.getElementById('videoFeed');
    const status = document.getElementById('liveStatus');

    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' }
        });
        video.srcObject = stream;
        status.textContent = "Live Scan Active";
    } catch (err) {
        console.error("Camera error:", err);
        status.textContent = "Camera Access Denied";
        alert("Could not access camera. Please check permissions.");
    }
}

function startAnalysisLoop() {
    if (analysisInterval) clearInterval(analysisInterval);
    analysisInterval = setInterval(async () => {
        if (!isPaused) await captureAndAnalyze();
    }, 2000);
    document.getElementById('liveStatus').textContent = "Auto-Scanning...";
}

function stopAnalysisLoop() {
    if (analysisInterval) clearInterval(analysisInterval);
    analysisInterval = null;
    document.getElementById('liveStatus').textContent = "Paused";
}

async function runSingleAnalysis() {
    const status = document.getElementById('liveStatus');
    status.textContent = "Analyzing once...";
    await captureAndAnalyze();
    status.textContent = "Analysis Complete";
}

function stopAndHome() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    if (analysisInterval) {
        clearInterval(analysisInterval);
    }
    loadHome();
}

async function captureAndAnalyze() {
    const video = document.getElementById('videoFeed');
    const canvas = document.createElement('canvas');
    canvas.width = 224;
    canvas.height = 224;
    const ctx = canvas.getContext('2d');

    // Draw current video frame to canvas
    ctx.drawImage(video, 0, 0, 224, 224);

    // Convert canvas to blob
    canvas.toBlob(async (blob) => {
        const plantType = document.querySelector('input[name="livePlantType"]:checked')?.value || 'mango';
        const formData = new FormData();
        formData.append('image', blob, 'frame.jpg');

        try {
            const response = await fetch(`/analyze?type=${plantType}`, {
                method: "POST",
                body: formData
            });
            const data = await response.json();

            if (data.results) {
                updateLiveResults(data.results, data.isSimulation);
            }
        } catch (err) {
            console.error("Live analysis failed:", err);
        }
    }, 'image/jpeg', 0.8);
}

function updateLiveResults(results, isSimulation = false) {
    const liveValue = document.getElementById('liveValue');
    const liveBars = document.getElementById('liveConfBars');

    if (results && results.length > 0) {
        liveValue.innerHTML = results[0].label + (isSimulation ? ' <small style="font-size:0.6rem; opacity:0.6;">(Simulated)</small>' : '');

        liveBars.innerHTML = "";
        results.slice(0, 3).forEach(res => {
            const pct = (res.confidence * 100).toFixed(0);
            const bar = document.createElement('div');
            bar.style.marginBottom = "8px";
            bar.innerHTML = `
                <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-muted); padding-bottom:2px;">
                    <span>${res.label}</span>
                    <span>${pct}%</span>
                </div>
                <div class="conf-bar-bg" style="height:4px;">
                    <div class="conf-bar-fill" style="width: ${pct}%; height:100%;"></div>
                </div>
            `;
            liveBars.appendChild(bar);
        });
    }
}
/* Live scan helper for file input */
async function liveScan(file) {
  // Validation
  if (!file || !(file instanceof File)) {
    return { success: false, error: 'Invalid input' };
  }
  // Size limit 5 MB (adjust as needed)
  const MAX_SIZE = 5 * 1024 * 1024;
  if (file.size > MAX_SIZE) {
    return { success: false, error: 'File too large' };
  }
  // MIME type check
  if (!file.type) {
    return { success: false, error: 'Unsupported file type' };
  }
  // Determine plant type safely (fallback to 'mango' if document not available)
  const plantType = (typeof document !== 'undefined' && document.querySelector('input[name="livePlantType"]:checked')?.value) || 'mango';
  const formData = new FormData();
  formData.append('image', file, file.name);
  try {
    const response = await fetch(`/analyze?type=${plantType}`, {
      method: "POST",
      body: formData
    });
    const data = await response.json();
    if (data.error) {
      return { success: false, error: data.error };
    }
    if (data.results && data.results.length > 0) {
      return {
        success: true,
        prediction: data.results[0].label,
        metadata: data.metadata || {}
      };
    }
    return { success: false, error: 'No results' };
  } catch (err) {
    console.error('Live scan failed:', err);
    return { success: false, error: err.message };
  }
}

module.exports = { liveScan };
