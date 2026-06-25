class LeafLiveScan extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<div class="live-container fade-in">
    <div class="back-nav">
        <button onclick="stopAndHome()" class="glass-btn small" data-i18n="liveScan.exit">← Exit Live Scan</button>
    </div>

    <div class="scanner-viewport glass">
        <video id="videoFeed" autoplay playsinline muted></video>
        <div class="scan-overlay">
            <div class="scan-beam"></div>
            <div class="corner tl"></div>
            <div class="corner tr"></div>
            <div class="corner bl"></div>
            <div class="corner br"></div>
        </div>
        <div class="live-status" id="liveStatus" data-i18n="liveScan.initializing">Initialising Camera...</div>
    </div>

    <div class="live-results glass">
        <div class="live-species-toggle">
            <label class="species-btn"><input type="radio" name="livePlantType" value="mango" checked><div class="btn-content">🥭 <span data-i18n="plants.mango">Mango</span></div></label>
            <label class="species-btn"><input type="radio" name="livePlantType" value="rice"><div class="btn-content">🌾 <span data-i18n="plants.rice">Rice</span></div></label>
            <label class="species-btn"><input type="radio" name="livePlantType" value="guava"><div class="btn-content">🍈 <span data-i18n="plants.guava">Guava</span></div></label>
            <label class="species-btn"><input type="radio" name="livePlantType" value="tomato"><div class="btn-content">🍅 <span data-i18n="plants.tomato">Tomato</span></div></label>
        </div>

        <div class="results-header">
            <h3 data-i18n="liveScan.resultHeader">Live Analysis</h3>
            <span class="pulse-icon"></span>
        </div>
        <div class="prediction-main" id="livePredictionMain">
            <span class="label" data-i18n="liveScan.detection">Detection</span>
            <span class="value" id="liveValue" data-i18n="liveScan.waiting">Waiting...</span>
        </div>
        <div class="mini-conf-bars" id="liveConfBars"></div>
    </div>

    <div class="live-actions" style="display:grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; margin-top: 1rem;">
        <button onclick="runSingleAnalysis()" class="primary small" data-i18n="liveScan.scanButton">📸 Scan Once</button>
        <button id="autoBtn" onclick="toggleAutoScan()" class="secondary small" data-i18n="liveScan.autoScan">🔄 Auto-Scan</button>
    </div>
</div>

<style>
    .live-container { display: flex; flex-direction: column; gap: 1rem; height: 90vh; }
    .scanner-viewport { position: relative; width: 100%; aspect-ratio: 3/4; overflow: hidden; background: #000; }
    #videoFeed { width: 100%; height: 100%; object-fit: cover; }
    .scan-overlay { position: absolute; inset: 20px; border: 1px solid rgba(74, 222, 128, 0.2); pointer-events: none; }
    .scan-beam { position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, var(--primary), transparent); box-shadow: 0 0 15px var(--primary); animation: scanMove 3s ease-in-out infinite; }
    @keyframes scanMove { 0%, 100% { top: 0%; opacity: 0.5; } 50% { top: 100%; opacity: 1; } }
    .corner { position: absolute; width: 20px; height: 20px; border: 2px solid var(--primary); }
    .tl { top: -2px; left: -2px; border-right: none; border-bottom: none; }
    .tr { top: -2px; right: -2px; border-left: none; border-bottom: none; }
    .bl { bottom: -2px; left: -2px; border-right: none; border-top: none; }
    .br { bottom: -2px; right: -2px; border-left: none; border-top: none; }
    .live-status { position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); background: rgba(0, 0, 0, 0.6); padding: 4px 12px; border-radius: 100px; font-size: 0.8rem; color: var(--primary); }
    .prediction-main { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--glass-border); margin-bottom: 1rem; }
    .prediction-main .value { font-weight: 800; font-size: 1.2rem; color: var(--primary); }
    .pulse-icon { width: 10px; height: 10px; background: #ef4444; border-radius: 50%; display: inline-block; animation: pulse 1.5s infinite; }
    @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
    .live-species-toggle { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; margin-bottom: 1.5rem; background: rgba(255, 255, 255, 0.05); padding: 4px; border-radius: 12px; }
    .species-btn input { display: none; }
    .btn-content { padding: 8px 4px; border-radius: 8px; text-align: center; font-size: 0.75rem; font-weight: 600; cursor: pointer; transition: var(--transition); color: var(--text-muted); }
    .species-btn input:checked+.btn-content { background: var(--primary); color: #064e3b; }
</style>
        `;

        window.toggleAutoScan = function() {
            const btn = document.getElementById('autoBtn');
            if (btn.classList.contains('secondary')) {
                if (typeof startAnalysisLoop === 'function') startAnalysisLoop();
                btn.setAttribute("data-i18n", "liveScan.stopAuto");
                i18n.translatePage();
                btn.classList.replace('secondary', 'glass-btn');
            } else {
                if (typeof stopAnalysisLoop === 'function') stopAnalysisLoop();
                btn.setAttribute("data-i18n", "liveScan.autoScan");
                i18n.translatePage();
                btn.classList.replace('glass-btn', 'secondary');
            }
        };
    }
}

customElements.define('leaf-live-scan', LeafLiveScan);
