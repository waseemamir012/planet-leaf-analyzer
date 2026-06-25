async function checkBackendHealth() {
    try {
        const response = await fetch("/health");
        const data = await response.json();

        if (data.status === "ok") {
            const allModelsLoaded = data.mango_loaded && data.rice_loaded && data.guava_loaded && data.tomato_loaded;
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
        alert(i18n.t("messages.selectImageFirst"));
        return;
    }

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("image", file);

    const startBtn = document.querySelector("#previewArea .primary");
    const originalBtnText = startBtn ? startBtn.textContent : "Start Analysis";
    if (startBtn) {
        startBtn.disabled = true;
        startBtn.textContent = i18n.t("messages.analyzing");
    }

    // Start laser scanner overlay
    const previewImg = document.getElementById('imagePreview');
    const previewSec = document.getElementById('previewArea');
    let scanOverlay = null;
    if (previewImg && typeof window.startLaserScan === 'function') {
        const wrapper = previewImg.parentElement || previewSec;
        // Wrap the image if not already wrapped
        if (!previewImg.parentElement.classList.contains('img-scan-wrapper')) {
            const wrapDiv = document.createElement('div');
            wrapDiv.className = 'img-scan-wrapper';
            wrapDiv.style.cssText = 'position:relative; display:inline-block; border-radius:8px; overflow:hidden;';
            previewImg.parentNode.insertBefore(wrapDiv, previewImg);
            wrapDiv.appendChild(previewImg);
            scanOverlay = window.startLaserScan(wrapDiv);
        } else {
            scanOverlay = window.startLaserScan(previewImg.parentElement);
        }
    }

    try {
        const response = await fetch(`/analyze?type=${plantType}`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            if (typeof window.stopLaserScan === 'function') window.stopLaserScan(scanOverlay);
            if (data.error === "CONTENT_MISMATCH") {
                displaySpeciesError(data.message);
                return;
            }
            throw new Error(data.error || `Server error: ${response.statusText}`);
        }

        if (typeof window.stopLaserScan === 'function') window.stopLaserScan(scanOverlay);
        displayResults(data.results, data.isSimulation);
    } catch (error) {
        if (typeof window.stopLaserScan === 'function') window.stopLaserScan(scanOverlay);
        console.error("Error analyzing image:", error);
        alert(i18n.t("messages.analysisFailed") + error.message);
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
    resultsSec.classList.add("slide-up");
    setTimeout(() => resultsSec.classList.remove("slide-up"), 500);
    confidenceList.innerHTML = "";

    if (isSimulation) {
        const badge = document.createElement("div");
        badge.style.cssText = "background:var(--primary); color:black; font-size:0.6rem; font-weight:bold; padding:2px 8px; border-radius:4px; display:inline-block; margin-bottom:1rem;";
        badge.textContent = "SIMULATED RESULT (Pro Simulation Mode)";
        confidenceList.appendChild(badge);
    }

    if (results.length > 0) {
        const top = results[0];
        
        // Find localized version of top label/diagnostics
        const diagnostic = i18n.t(`diagnostics.${top.label}`) || i18n.t(`diagnostics.${top.label.replace(/\s+/g, '')}`);
        let localizedLabel = top.label;
        let localizedDesc = top.treatment.description;
        let localizedActions = top.treatment.actions;

        if (diagnostic && typeof diagnostic === 'object' && diagnostic.name) {
            localizedLabel = diagnostic.name;
            localizedDesc = diagnostic.description;
            localizedActions = diagnostic.actions;
        }

        highestResult.textContent = `${localizedLabel} (${(top.confidence * 100).toFixed(1)}%)`;

        // Add Treatment Section for the highest result
        const treatDiv = document.createElement("div");
        treatDiv.className = "treatment-card glass fade-in";
        treatDiv.style.marginTop = "1rem";
        treatDiv.style.padding = "1.5rem";
        treatDiv.style.borderLeft = "4px solid var(--primary)";
        
        const isHealthy = top.label.toLowerCase().includes("healthy") || top.label.toLowerCase().includes("disease free");
        const actionHeader = isHealthy ? i18n.t("labels.healthReport") : i18n.t("labels.actionPlan");

        // 🎊 Trigger visual effects based on result
        setTimeout(() => {
            if (isHealthy) {
                if (typeof window.launchConfetti === 'function') window.launchConfetti();
                if (typeof window.greenGlowPulse === 'function') window.greenGlowPulse(resultsSec);
            } else {
                if (typeof window.shakeElement === 'function') window.shakeElement(resultsSec);
                if (typeof window.redGlowPulse === 'function') window.redGlowPulse(resultsSec);
            }
        }, 300);

        treatDiv.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                <h4 style="color:var(--primary); margin:0;">${actionHeader}: ${localizedLabel}</h4>
                <span style="font-size:0.7rem; background:rgba(74,222,128,0.1); color:var(--primary); padding:2px 8px; border-radius:4px; font-weight:bold;">${i18n.t("labels.farmReady")}</span>
            </div>
            <p style="font-size:0.95rem; color:var(--text-main); margin-bottom:1.2rem; line-height:1.4;">${localizedDesc}</p>
            <div style="background:rgba(255,255,255,0.02); padding:1rem; border-radius:12px;">
                <h5 style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); margin-bottom:0.8rem; letter-spacing:1px;">${i18n.t("labels.recommendedActions")}</h5>
                <ul style="padding-left:1.2rem; font-size:0.9rem; color:var(--text-main);">
                    ${localizedActions.map(a => `<li style="margin-bottom:0.6rem; line-height:1.4;">${a}</li>`).join('')}
                </ul>
            </div>
            ${top.confidence < 0.6 ? `
                <div style="margin-top:1rem; padding:0.8rem; background:rgba(251,191,36,0.1); border:1px solid rgba(251,191,36,0.3); border-radius:8px; font-size:0.8rem; color:#fbbf24;">
                    ${i18n.t("messages.lowConfidence")}
                </div>
            ` : ''}
        `;
        confidenceList.appendChild(treatDiv);

        const otherHeader = document.createElement("h5");
        otherHeader.style.cssText = "margin: 1.5rem 0 0.5rem 0; font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;";
        otherHeader.textContent = i18n.t("labels.probabilities");
        confidenceList.appendChild(otherHeader);

        results.slice(0, 3).forEach(res => {
            const confPercent = (res.confidence * 100).toFixed(1);
            
            const resDiag = i18n.t(`diagnostics.${res.label}`) || i18n.t(`diagnostics.${res.label.replace(/\s+/g, '')}`);
            const resLabelLocalized = (resDiag && typeof resDiag === 'object' && resDiag.name) ? resDiag.name : res.label;

            const item = document.createElement("div");
            item.className = "conf-item";
            item.style.marginTop = "0.8rem";
            item.innerHTML = `
                <div class="conf-info" style="display:flex; justify-content:space-between; font-size:0.8rem; color:var(--text-muted); margin-bottom:0.4rem;">
                    <span>${resLabelLocalized}</span>
                    <span>${confPercent}%</span>
                </div>
                <div class="conf-bar-bg" style="height:6px; background:rgba(255,255,255,0.05); border-radius:3px; overflow:hidden;">
                    <div class="conf-bar-fill" style="width: 0%; background: ${res === top ? 'var(--primary)' : 'rgba(255,255,255,0.2)'}; height:100%; transition: width 0.9s cubic-bezier(0.22,1,0.36,1);"></div>
                </div>
            `;
            confidenceList.appendChild(item);
            // Animate bar in
            setTimeout(() => {
                const fill = item.querySelector('.conf-bar-fill');
                if (fill) fill.style.width = confPercent + '%';
            }, 50);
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
    highestResult.textContent = i18n.t("labels.error");
    highestResult.style.background = "#ef4444"; // Red for error

    // Localize the mismatch message if it matches a template
    let localizedMsg = message;
    if (message.toLowerCase().includes("not")) {
        const plantMatch = ['mango', 'rice', 'guava', 'tomato'].find(p => message.toLowerCase().includes(p));
        if (plantMatch) {
            const localizedPlant = i18n.t(`plants.${plantMatch}`);
            localizedMsg = i18n.t('messages.contentMismatch', { plant: localizedPlant });
        }
    }

    confidenceList.innerHTML = `
        <div class="treatment-card glass fade-in" style="border-color: #ef4444; background: rgba(239, 68, 68, 0.1);">
            <h4 style="color:#ef4444; margin-bottom:0.5rem;">${i18n.t("labels.validationFailed")}</h4>
            <p style="color:var(--text-main); font-weight:600; font-size:1.1rem;">${localizedMsg}</p>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:1rem;">
                ${i18n.t("messages.validationFailedDesc")}
            </p>
        </div>
        <button class="secondary full-width" onclick="location.reload()" style="margin-top:1rem;" data-i18n="buttons.tryAgain">${i18n.t("buttons.tryAgain")}</button>
    `;

    resultsSec.scrollIntoView({ behavior: 'smooth' });
}