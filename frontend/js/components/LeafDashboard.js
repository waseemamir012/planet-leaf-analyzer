class LeafDashboard extends HTMLElement {
    async connectedCallback() {
        this.innerHTML = `
<section class="dashboard-wrap fade-in">
    <div class="dash-header glass">
        <div class="dash-title-row">
            <div>
                <h2 data-i18n="dashboard.title">🌿 LeafAI Dashboard</h2>
                <p class="dash-sub">Your plant health analytics overview</p>
            </div>
            <div id="systemStatusBadge" class="status-badge-inline">
                <span class="status-dot"></span>
                <span id="statusText">Checking...</span>
            </div>
        </div>
    </div>

    <div class="dash-stats-row">
        <div class="dash-stat glass">
            <span class="dash-stat-icon">🔬</span>
            <div>
                <h3 id="totalScansVal">–</h3>
                <p data-i18n="dashboard.totalSamples">Total Scans</p>
            </div>
        </div>
        <div class="dash-stat glass">
            <span class="dash-stat-icon">🌱</span>
            <div>
                <h3 id="plantTypesVal">–</h3>
                <p data-i18n="dashboard.plantTypes">Plant Types</p>
            </div>
        </div>
        <div class="dash-stat glass">
            <span class="dash-stat-icon">⚡</span>
            <div>
                <h3>4</h3>
                <p>AI Models</p>
            </div>
        </div>
    </div>

    <div class="dash-charts-row">
        <div class="dash-chart-card glass">
            <h4>🍽️ Plant Distribution</h4>
            <div class="chart-wrap"><canvas id="plantDonut"></canvas></div>
        </div>
        <div class="dash-chart-card glass">
            <h4>📊 Top Diseases</h4>
            <div class="chart-wrap"><canvas id="diseaseBar"></canvas></div>
        </div>
    </div>

    <div class="history-card glass">
        <div class="history-header">
            <h4 data-i18n="dashboard.history">🕒 Recent Scans</h4>
            <span class="history-badge" id="historyCount"></span>
        </div>
        <div class="history-table-wrap">
            <table id="historyTable">
                <thead>
                    <tr>
                        <th data-i18n="labels.date">Date</th>
                        <th data-i18n="labels.plant">Plant</th>
                        <th data-i18n="labels.disease">Disease</th>
                        <th data-i18n="labels.confidence">Conf.</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
        </div>
    </div>
</section>

<style>
    .dashboard-wrap {
        display: flex; flex-direction: column; gap: 1.2rem;
        max-width: 700px; margin: 0 auto;
    }
    .dash-header {
        padding: 1.5rem 2rem;
        background: linear-gradient(135deg, rgba(74,222,128,0.08), rgba(45,212,191,0.05));
    }
    .dash-title-row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
    .dash-header h2 { font-size: 1.6rem; margin-bottom: 0.2rem; }
    .dash-sub { font-size: 0.85rem; color: var(--text-muted); }
    .status-badge-inline {
        display: flex; align-items: center; gap: 0.5rem;
        padding: 6px 14px; border-radius: 100px;
        background: rgba(74,222,128,0.1); border: 1px solid rgba(74,222,128,0.2);
        font-size: 0.8rem; font-weight: 600; color: var(--primary);
    }
    .status-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: var(--primary); display: inline-block;
        animation: greenPulse 2s ease-in-out infinite;
    }
    .dash-stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .dash-stat {
        padding: 1.2rem 1rem; display: flex; align-items: center; gap: 0.8rem;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .dash-stat:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(74,222,128,0.15); }
    .dash-stat-icon { font-size: 1.8rem; }
    .dash-stat h3 { font-size: 1.5rem; color: var(--primary); }
    .dash-stat p { font-size: 0.75rem; color: var(--text-muted); }
    .dash-charts-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .dash-chart-card { padding: 1.2rem; }
    .dash-chart-card h4 { font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.8rem; font-weight: 600; }
    .chart-wrap { height: 170px; display: flex; align-items: center; justify-content: center; }
    .history-card { padding: 1.2rem; }
    .history-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .history-header h4 { font-size: 0.95rem; font-weight: 700; }
    .history-badge {
        background: rgba(74,222,128,0.15); color: var(--primary);
        padding: 2px 10px; border-radius: 100px; font-size: 0.75rem; font-weight: 700;
    }
    .history-table-wrap { overflow-x: auto; }
    #historyTable { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    #historyTable th {
        text-align: left; padding: 8px 10px;
        color: var(--text-muted); font-weight: 600; font-size: 0.75rem;
        text-transform: uppercase; letter-spacing: 0.05em;
        border-bottom: 1px solid var(--glass-border);
    }
    #historyTable td { padding: 10px; border-top: 1px solid var(--glass-border); }
    #historyTable tr:hover td { background: rgba(74,222,128,0.04); }
    .conf-pill {
        display: inline-block; padding: 2px 8px; border-radius: 100px;
        font-size: 0.75rem; font-weight: 700; background: rgba(74,222,128,0.15); color: var(--primary);
    }
    .plant-tag {
        display: inline-block; padding: 2px 8px; border-radius: 6px;
        font-size: 0.75rem; font-weight: 600;
        background: rgba(45,212,191,0.1); color: var(--secondary);
    }
</style>
        `;

        this._loadChartJs().then(() => {
            this.loadSystemStatus();
            this.loadStats();
            this.loadHistory();
        });
    }

    _loadChartJs() {
        return new Promise((resolve) => {
            if (window.Chart) { resolve(); return; }
            const s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
            s.onload = resolve;
            document.head.appendChild(s);
        });
    }

    async loadSystemStatus() {
        try {
            const res = await fetch('/health');
            const data = await res.json();
            const ok = data.status === 'ok';
            document.getElementById('statusText').textContent = ok ? 'All Systems Online' : 'Some Issues';
            if (!ok) {
                const dot = document.querySelector('.status-dot');
                if (dot) { dot.style.background = '#f59e0b'; }
            }
        } catch (e) {
            document.getElementById('statusText').textContent = 'Backend Offline';
            const dot = document.querySelector('.status-dot');
            if (dot) { dot.style.background = '#ef4444'; dot.style.animation = ''; }
        }
    }

    async loadStats() {
        try {
            const res = await fetch('/stats');
            const { totalSamples, breakdown } = await res.json();
            
            // Total scans
            const totalEl = document.getElementById('totalScansVal');
            if (totalEl) totalEl.textContent = totalSamples || 0;

            // Plant types count
            const plants = [...new Set((breakdown || []).map(b => b.plantType))];
            const typesEl = document.getElementById('plantTypesVal');
            if (typesEl) typesEl.textContent = plants.length || 0;

            // ── Doughnut: plant distribution ──
            const plantCounts = {};
            (breakdown || []).forEach(b => {
                plantCounts[b.plantType] = (plantCounts[b.plantType] || 0) + (b.count || 1);
            });
            const plantLabels = Object.keys(plantCounts);
            const plantData = Object.values(plantCounts);

            const CHART_COLORS = ['#4ade80', '#2dd4bf', '#f472b6', '#facc15', '#60a5fa'];
            const isDark = !document.body.classList.contains('light-mode');
            const textColor = isDark ? '#94a3b8' : '#475569';

            if (plantLabels.length && document.getElementById('plantDonut')) {
                new Chart(document.getElementById('plantDonut'), {
                    type: 'doughnut',
                    data: {
                        labels: plantLabels.map(p => (i18n.t('plants.' + p) || p)),
                        datasets: [{ data: plantData, backgroundColor: CHART_COLORS, borderWidth: 0, hoverOffset: 6 }]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false,
                        plugins: {
                            legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 }, padding: 10, boxWidth: 10 } },
                            tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} scans` } }
                        },
                        cutout: '65%',
                        animation: { animateRotate: true, duration: 1000 }
                    }
                });
            } else if (document.getElementById('plantDonut')) {
                document.querySelector('.dash-chart-card:first-of-type .chart-wrap').innerHTML =
                    '<p style="color:var(--text-muted);font-size:0.85rem;">No scan data yet</p>';
            }

            // ── Bar: top diseases ──
            const diseaseCounts = {};
            (breakdown || []).forEach(b => {
                if (b.disease && b.disease !== 'N/A') {
                    const key = b.disease.substring(0, 18);
                    diseaseCounts[key] = (diseaseCounts[key] || 0) + (b.count || 1);
                }
            });
            const dLabels = Object.keys(diseaseCounts).slice(0, 5);
            const dData = dLabels.map(k => diseaseCounts[k]);

            if (dLabels.length && document.getElementById('diseaseBar')) {
                new Chart(document.getElementById('diseaseBar'), {
                    type: 'bar',
                    data: {
                        labels: dLabels,
                        datasets: [{
                            data: dData,
                            backgroundColor: CHART_COLORS.map(c => c + 'bb'),
                            borderColor: CHART_COLORS,
                            borderWidth: 1.5,
                            borderRadius: 6
                        }]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                        scales: {
                            x: { ticks: { color: textColor, font: { size: 10 } }, grid: { display: false } },
                            y: { ticks: { color: textColor, font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } }
                        },
                        animation: { duration: 900, easing: 'easeOutQuart' }
                    }
                });
            } else if (document.getElementById('diseaseBar')) {
                document.querySelector('#diseaseBar').closest('.chart-wrap').innerHTML =
                    '<p style="color:var(--text-muted);font-size:0.85rem;">No disease data yet</p>';
            }

        } catch (e) {
            document.getElementById('totalScansVal').textContent = '–';
            document.getElementById('plantTypesVal').textContent = '–';
        }
    }

    async loadHistory() {
        try {
            const res = await fetch('/history');
            const scans = await res.json();
            const tbody = document.querySelector('#historyTable tbody');
            const badge = document.getElementById('historyCount');
            if (badge) badge.textContent = `${Math.min(scans.length, 5)} recent`;

            tbody.innerHTML = scans.slice(0, 5).map(s => {
                const localizedPlant = i18n.t('plants.' + s.plantType) || s.plantType;
                const diseaseLabel = s.results[0]?.label || '—';
                const localizedDisease = diseaseLabel !== '—'
                    ? (i18n.t('diagnostics.' + diseaseLabel + '.name') || i18n.t('diagnostics.' + diseaseLabel.replace(/\s+/g, '') + '.name') || diseaseLabel)
                    : '—';
                const conf = s.topConfidence ? (s.topConfidence * 100).toFixed(1) + '%' : '—';
                const dateStr = new Date(s.timestamp).toLocaleString(i18n.getLang() === 'ar' ? 'ar-EG' : 'en-US', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });

                return `
                    <tr>
                        <td style="color:var(--text-muted);font-size:0.8rem;">${dateStr}</td>
                        <td><span class="plant-tag">${localizedPlant}</span></td>
                        <td>${localizedDisease}</td>
                        <td><span class="conf-pill">${conf}</span></td>
                    </tr>
                `;
            }).join('');

            if (!scans.length) {
                tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:1.5rem;color:var(--text-muted);">No scans yet. Start your first analysis! 🌿</td></tr>`;
            }
        } catch (e) {
            const tbody = document.querySelector('#historyTable tbody');
            tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:1rem;color:var(--text-muted);">${i18n.t('dashboard.failedHistory')}</td></tr>`;
        }
    }
}
customElements.define('leaf-dashboard', LeafDashboard);
