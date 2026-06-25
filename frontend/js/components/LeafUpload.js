class LeafUpload extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<div class="upload-container fade-in">
    <div class="back-nav">
        <button onclick="loadHome()" class="glass-btn small" data-i18n="nav.backHome">← Back to Home</button>
    </div>

    <div class="config-sec glass">
        <h3 data-i18n="upload.selectPlant">1. Select Plant Type</h3>
        <div class="plant-selector">
            <label class="plant-opt"><input type="radio" name="plantType" value="mango" checked><div class="opt-card"><span class="icon">🥭</span><span data-i18n="plants.mango">Mango</span></div></label>
            <label class="plant-opt"><input type="radio" name="plantType" value="rice"><div class="opt-card"><span class="icon">🌾</span><span data-i18n="plants.rice">Rice</span></div></label>
            <label class="plant-opt"><input type="radio" name="plantType" value="guava"><div class="opt-card"><span class="icon">🍈</span><span data-i18n="plants.guava">Guava</span></div></label>
            <label class="plant-opt"><input type="radio" name="plantType" value="tomato"><div class="opt-card"><span class="icon">🍅</span><span data-i18n="plants.tomato">Tomato</span></div></label>
        </div>
    </div>

    <div class="upload-sec glass" id="dropArea">
        <div class="drop-content">
            <div class="upload-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" /></svg>
            </div>
            <h3 data-i18n="upload.title">Upload Leaf Image</h3>
            <p data-i18n="upload.instruction">Drag and drop or click to browse</p>
            <input type="file" id="fileInput" hidden>
            <button class="primary" onclick="document.getElementById('fileInput').click()" data-i18n="upload.chooseFile">Choose File</button>
        </div>
    </div>

    <div id="previewArea" class="preview-sec glass hidden">
        <img id="imagePreview" src="" alt="Preview">
        <div class="preview-info">
            <p id="fileName">image.jpg</p>
            <button class="primary" onclick="analyzeImages()" data-i18n="upload.startAnalysis">Start Analysis</button>
        </div>
    </div>

    <div id="resultsSec" class="results-sec glass hidden">
        <div class="results-header">
            <h3 data-i18n="upload.resultsHeader">Analysis Results</h3>
            <span class="status-badge" id="highestResult">-</span>
        </div>
        <div class="confidence-list" id="confidenceList"></div>
        <button class="secondary full-width" onclick="location.reload()" data-i18n="upload.newAnalysis">New Analysis</button>
    </div>
</div>

<style>
    .upload-container { display: flex; flex-direction: column; gap: 1.5rem; }
    .back-nav { margin-bottom: 0.5rem; }
    h3 { margin-bottom: 1rem; color: var(--text-main); }
    .plant-selector { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .plant-opt input { display: none; }
    .opt-card { background: rgba(255, 255, 255, 0.03); border: 1px solid var(--glass-border); border-radius: 16px; padding: 1rem; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; cursor: pointer; transition: var(--transition); }
    .plant-opt input:checked+.opt-card { border-color: var(--primary); background: rgba(74, 222, 128, 0.1); }
    .opt-card .icon { font-size: 1.5rem; }
    .upload-sec { padding: 3rem 2rem; text-align: center; border-style: dashed; }
    .upload-icon { color: var(--primary); margin-bottom: 1rem; }
    .drop-content p { color: var(--text-muted); margin-bottom: 1.5rem; }
    .preview-sec { display: flex; align-items: center; padding: 1rem; gap: 1rem; }
    .preview-sec img { width: 60px; height: 60px; object-fit: cover; border-radius: 8px; }
    .hidden { display: none; }
    .full-width { width: 100%; margin-top: 1rem; }
    .results-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .status-badge { background: var(--primary); color: #064e3b; padding: 4px 12px; border-radius: 100px; font-weight: 700; }
    .confidence-list { display: flex; flex-direction: column; gap: 1rem; }
    .conf-item { display: flex; flex-direction: column; gap: 0.5rem; }
    .conf-bar-bg { height: 8px; background: rgba(255, 255, 255, 0.1); border-radius: 4px; overflow: hidden; }
    .conf-bar-fill { height: 100%; background: var(--primary); }
    .glass-btn.small { padding: 8px 16px; font-size: 0.9rem; }
</style>
        `;
    }
}

customElements.define('leaf-upload', LeafUpload);
