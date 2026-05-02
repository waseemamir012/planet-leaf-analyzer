class LeafHome extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<div class="home-container fade-in">
    <div class="hero glass">
        <div class="hero-content">
            <span class="badge">AI-Powered Diagnostics</span>
            <h1>Heal Your <br><span class="highlight">Plants</span> Digitally.</h1>
            <p>Advanced neural networks to detect disease in Rice, Guava, and Mango leaves within seconds.</p>

            <div class="hero-actions">
                <button class="primary" onclick="loadUpload()">Start Diagnosis</button>
                <button class="secondary" onclick="loadLiveScan()">Live Scan Mode</button>
            </div>
        </div>
        <div class="hero-image">
            <div class="leaf-glow"></div>
        </div>
    </div>

    <div class="stats-grid">
        <div class="stat-card glass">
            <h3>98%</h3>
            <p>Accuracy</p>
        </div>
        <div class="stat-card glass">
            <h3>3</h3>
            <p>Plant Varieties</p>
        </div>
        <div class="stat-card glass">
            <h3>&lt; 2s</h3>
            <p>Latency</p>
        </div>
    </div>

    <div class="quick-links">
        <button class="glass-btn">📂 Reference Library</button>
        <button class="glass-btn">📊 Analysis History</button>
    </div>
</div>

<style>
    .home-container { display: flex; flex-direction: column; gap: 2rem; }
    .badge { display: inline-block; padding: 4px 12px; background: rgba(74, 222, 128, 0.1); color: var(--primary); border-radius: 100px; font-size: 0.8rem; font-weight: 600; margin-bottom: 1rem; border: 1px solid rgba(74, 222, 128, 0.2); }
    .hero { padding: 3rem 2rem; display: flex; align-items: center; overflow: hidden; position: relative; }
    .hero h1 { font-size: 3rem; line-height: 1.1; margin-bottom: 1rem; }
    .highlight { background: linear-gradient(135deg, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero p { color: var(--text-muted); font-size: 1.1rem; margin-bottom: 2rem; max-width: 80%; }
    .hero-actions { display: flex; gap: 1rem; }
    .leaf-glow { position: absolute; right: -50px; top: 50%; transform: translateY(-50%); width: 300px; height: 300px; background: radial-gradient(circle, rgba(74, 222, 128, 0.15), transparent 70%); z-index: -1; }
    .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .stat-card { padding: 1.5rem; text-align: center; }
    .stat-card h3 { font-size: 1.5rem; color: var(--primary); }
    .stat-card p { font-size: 0.8rem; color: var(--text-muted); }
    .quick-links { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .glass-btn { padding: 1.2rem; background: var(--bg-card); border: 1px solid var(--glass-border); color: var(--text-main); text-align: left; }
</style>
        `;
    }
}

customElements.define('leaf-home', LeafHome);
