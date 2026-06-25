class LeafHome extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<div class="home-container fade-in">
    <div class="hero glass">
        <div class="hero-content">
            <span class="badge" data-i18n="home.aiPowered">AI-Powered Diagnostics</span>
            <h1 data-i18n="home.healYourPlants">Heal Your <br><span class="highlight">Plants</span> Digitally.</h1>
            <p data-i18n="home.description">Advanced neural networks to detect disease in Rice, Guava, and Mango leaves within seconds.</p>

            <div class="hero-actions">
                <button class="primary" onclick="loadUpload()" data-i18n="buttons.start">Start Diagnosis</button>
                <button class="secondary" onclick="loadLiveScan()" data-i18n="home.liveScanMode">Live Scan Mode</button>
            </div>
        </div>
        <div class="hero-image">
            <img
                src="assets/hero_leaf.png"
                alt="AI Leaf Analysis"
                class="hero-leaf-img"
                onerror="this.style.display='none'; document.querySelector('.leaf-glow-fallback').style.display='block';"
            />
            <div class="leaf-glow-fallback" style="display:none;"></div>
            <div class="leaf-glow"></div>
        </div>
    </div>

    <div class="stats-grid">
        <div class="stat-card glass" id="statAccuracy">
            <h3 class="counter" data-target="98" data-suffix="%">0%</h3>
            <p data-i18n="home.statAccuracyLabel">Accuracy</p>
        </div>
        <div class="stat-card glass" id="statVarieties">
            <h3 class="counter" data-target="4" data-suffix="">0</h3>
            <p data-i18n="home.statVarietiesLabel">Plant Varieties</p>
        </div>
        <div class="stat-card glass" id="statLatency">
            <h3 class="counter" data-target="2" data-prefix="&lt; " data-suffix="s">0s</h3>
            <p data-i18n="home.statLatencyLabel">Latency</p>
        </div>
    </div>

    <div class="quick-links">
        <button class="glass-btn" data-i18n="home.referenceLibrary">📂 Reference Library</button>
        <button class="glass-btn" onclick="loadDashboard()" data-i18n="home.analysisHistory">📊 Analysis History</button>
    </div>
</div>

<style>
    .home-container { display: flex; flex-direction: column; gap: 2rem; }
    .badge {
        display: inline-block; padding: 5px 14px;
        background: rgba(74, 222, 128, 0.12); color: var(--primary);
        border-radius: 100px; font-size: 0.8rem; font-weight: 700;
        margin-bottom: 1rem; border: 1px solid rgba(74, 222, 128, 0.25);
        animation: badgePulse 2.5s ease-in-out infinite;
        letter-spacing: 0.03em;
    }
    .hero {
        padding: 3rem 2rem; display: flex; align-items: center;
        overflow: hidden; position: relative; gap: 1rem;
    }
    .hero-content { flex: 1; z-index: 1; }
    .hero-image {
        flex-shrink: 0; width: 160px; height: 160px;
        position: relative; display: flex; align-items: center; justify-content: center;
    }
    .hero-leaf-img {
        width: 100%; height: 100%; object-fit: contain;
        border-radius: 12px;
    }
    .hero h1 { font-size: 2.6rem; line-height: 1.1; margin-bottom: 1rem; }
    .highlight {
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .hero p { color: var(--text-muted); font-size: 1rem; margin-bottom: 2rem; }
    .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
    .leaf-glow {
        position: absolute; right: -30px; top: 50%; transform: translateY(-50%);
        width: 200px; height: 200px;
        background: radial-gradient(circle, rgba(74, 222, 128, 0.12), transparent 70%);
        z-index: 0; pointer-events: none;
    }
    .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .stat-card {
        padding: 1.5rem; text-align: center;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        cursor: default;
    }
    .stat-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 40px rgba(74, 222, 128, 0.2);
    }
    .stat-card h3 { font-size: 1.8rem; color: var(--primary); }
    .stat-card p { font-size: 0.8rem; color: var(--text-muted); margin-top: 0.3rem; }
    .quick-links { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .glass-btn {
        padding: 1.2rem; background: var(--bg-card);
        border: 1px solid var(--glass-border); color: var(--text-main); text-align: left;
        transition: all 0.3s ease;
    }
    .glass-btn:hover {
        border-color: rgba(74, 222, 128, 0.4);
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(74,222,128,0.15);
    }
</style>
        `;

        // Animate counters after component mounts
        this._animateCounters();
    }

    _animateCounters() {
        const duration = 1800;
        const easeOut = t => 1 - Math.pow(1 - t, 3);

        this.querySelectorAll('.counter').forEach((el, idx) => {
            const target = parseInt(el.dataset.target);
            const suffix = el.dataset.suffix || '';
            const prefix = el.dataset.prefix || '';
            const delay = idx * 200;

            setTimeout(() => {
                const start = performance.now();
                const card = el.closest('.stat-card');

                function step(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const value = Math.round(easeOut(progress) * target);
                    el.textContent = prefix + value + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        // Pop animation when done
                        el.textContent = prefix + target + suffix;
                        if (card) {
                            card.classList.add('popped');
                            setTimeout(() => card.classList.remove('popped'), 500);
                        }
                    }
                }
                requestAnimationFrame(step);
            }, delay);
        });
    }
}

customElements.define('leaf-home', LeafHome);
