async function checkBackendHealth() {
    try {
        const response = await fetch("/health");
        const data = await response.json();

        if (data.status === "ok") {
            const allModelsLoaded = data.mango_loaded && data.rice_loaded && data.guava_loaded && data.citrus_loaded && data.tomato_loaded;
            if (allModelsLoaded) {
                console.log("All models loaded and ready.");
            } else {
                console.warn("Some models are missing. Check backend logs.");
            }
        }
    } catch (error) {
        console.error("Backend health check failed:", error);
    }
}

function initUpload() {
    checkBackendHealth();

    const fileInput = document.getElementById("fileInput");
    const dropArea = document.getElementById("dropArea");
    const previewArea = document.getElementById("previewArea");
    const imagePreview = document.getElementById("imagePreview");
    const fileName = document.getElementById("fileName");

    if (!fileInput || !dropArea) return;

    // File Input Change
    fileInput.addEventListener("change", () => {
        handleFiles(fileInput.files);
    });

    // Drag and Drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, () => dropArea.classList.add('highlight'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, () => dropArea.classList.remove('highlight'), false);
    });

    dropArea.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    });

    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onloadend = () => {
                imagePreview.src = reader.result;
                fileName.textContent = file.name;
                previewArea.classList.remove("hidden");
                // Reset results if any
                document.getElementById("resultsSec").classList.add("hidden");
            };
            fileInput.files = files; // Sync files
        }
    }
}

async function analyzeImages() {
    const fileInput = document.getElementById("fileInput");
    const plantTypeElement = document.querySelector('input[name="plantType"]:checked');
    const plantType = plantTypeElement ? plantTypeElement.value : 'mango';

    if (!fileInput || fileInput.files.length === 0) {
        alert("Please select an image first!");
        return;
    }

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("image", file);

    const startBtn = document.querySelector("#previewArea .primary");
    const originalBtnText = startBtn ? startBtn.textContent : "Start Analysis";
    if (startBtn) {
        startBtn.disabled = true;
        startBtn.textContent = "Analyzing...";
    }

    try {
        const response = await fetch(`/analyze?type=${plantType}`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            if (data.error === "CONTENT_MISMATCH") {
                displaySpeciesError(data.message);
                return;
            }
            throw new Error(data.error || `Server error: ${response.statusText}`);
        }

        displayResults(data.results, data.isSimulation);
    } catch (error) {
        console.error("Error analyzing image:", error);
        alert("Analysis Failed:\n" + error.message);
    } finally {
        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = originalBtnText;
        }
    }
}

function displayResults(results, isSimulation = false) {
    const resultsSec = document.getElementById("resultsSec");
    const confidenceList = document.getElementById("confidenceList");
    const highestResult = document.getElementById("highestResult");

    resultsSec.classList.remove("hidden");
    confidenceList.innerHTML = "";

    if (isSimulation) {
        const badge = document.createElement("div");
        badge.style.cssText = "background:var(--primary); color:black; font-size:0.6rem; font-weight:bold; padding:2px 8px; border-radius:4px; display:inline-block; margin-bottom:1rem;";
        badge.textContent = "SIMULATED RESULT (Pro Simulation Mode)";
        confidenceList.appendChild(badge);
    }

    if (results.length > 0) {
        const top = results[0];
        highestResult.textContent = `${top.label} (${(top.confidence * 100).toFixed(1)}%)`;

        // Add Treatment Section for the highest result
        const treatDiv = document.createElement("div");
        treatDiv.className = "treatment-card glass fade-in";
        treatDiv.style.marginTop = "1rem";
        treatDiv.style.padding = "1.5rem";
        treatDiv.style.borderLeft = "4px solid var(--primary)";
        
        const isHealthy = top.label.toLowerCase().includes("healthy") || top.label.toLowerCase().includes("disease free");
        const actionHeader = isHealthy ? "✨ Plant Health Report" : "🚜 Farm Action Plan";

        treatDiv.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                <h4 style="color:var(--primary); margin:0;">${actionHeader}: ${top.label}</h4>
                <span style="font-size:0.7rem; background:rgba(74,222,128,0.1); color:var(--primary); padding:2px 8px; border-radius:4px; font-weight:bold;">FARM READY</span>
            </div>
            <p style="font-size:0.95rem; color:var(--text-main); margin-bottom:1.2rem; line-height:1.4;">${top.treatment.description}</p>
            <div style="background:rgba(255,255,255,0.02); padding:1rem; border-radius:12px;">
                <h5 style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); margin-bottom:0.8rem; letter-spacing:1px;">Recommended Actions:</h5>
                <ul style="padding-left:1.2rem; font-size:0.9rem; color:var(--text-main);">
                    ${top.treatment.actions.map(a => `<li style="margin-bottom:0.6rem; line-height:1.4;">${a}</li>`).join('')}
                </ul>
            </div>
            ${top.confidence < 0.6 ? `
                <div style="margin-top:1rem; padding:0.8rem; background:rgba(251,191,36,0.1); border:1px solid rgba(251,191,36,0.3); border-radius:8px; font-size:0.8rem; color:#fbbf24;">
                    ⚠️ <strong>Note:</strong> Confidence is low. Please ensure the leaf is well-lit and centered for a better diagnosis.
                </div>
            ` : ''}
        `;
        confidenceList.appendChild(treatDiv);

        const otherHeader = document.createElement("h5");
        otherHeader.style.cssText = "margin: 1.5rem 0 0.5rem 0; font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;";
        otherHeader.textContent = "Probabilities Breakdown";
        confidenceList.appendChild(otherHeader);

        results.slice(0, 3).forEach(res => {
            const confPercent = (res.confidence * 100).toFixed(1);
            const item = document.createElement("div");
            item.className = "conf-item";
            item.style.marginTop = "0.8rem";
            item.innerHTML = `
                <div class="conf-info" style="display:flex; justify-content:space-between; font-size:0.8rem; color:var(--text-muted); margin-bottom:0.4rem;">
                    <span>${res.label}</span>
                    <span>${confPercent}%</span>
                </div>
                <div class="conf-bar-bg" style="height:6px; background:rgba(255,255,255,0.05); border-radius:3px; overflow:hidden;">
                    <div class="conf-bar-fill" style="width: ${confPercent}%; background: ${res === top ? 'var(--primary)' : 'rgba(255,255,255,0.2)'}; height:100%;"></div>
                </div>
            `;
            confidenceList.appendChild(item);
        });
    }

    // Scroll to results
    resultsSec.scrollIntoView({ behavior: 'smooth' });
}

function displaySpeciesError(message) {
    const resultsSec = document.getElementById("resultsSec");
    const confidenceList = document.getElementById("confidenceList");
    const highestResult = document.getElementById("highestResult");

    resultsSec.classList.remove("hidden");
    highestResult.textContent = "Error";
    highestResult.style.background = "#ef4444"; // Red for error

    confidenceList.innerHTML = `
        <div class="treatment-card glass fade-in" style="border-color: #ef4444; background: rgba(239, 68, 68, 0.1);">
            <h4 style="color:#ef4444; margin-bottom:0.5rem;">🚨 Validation Failed</h4>
            <p style="color:var(--text-main); font-weight:600; font-size:1.1rem;">${message}</p>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:1rem;">
                Our AI detected that this image does not match the selected plant category. 
                Please ensure you have selected the correct plant type and provided a clear leaf image.
            </p>
        </div>
        <button class="secondary full-width" onclick="location.reload()" style="margin-top:1rem;">Try Again</button>
    `;

    resultsSec.scrollIntoView({ behavior: 'smooth' });
}