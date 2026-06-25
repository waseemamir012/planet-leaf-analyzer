/**
 * LeafAI Visual Effects – Confetti, Shake, Glow, Laser Scanner
 */

// ── Confetti (Pure Canvas, no libraries) ──────────────────────────────────
window.launchConfetti = function () {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position:fixed; top:0; left:0; width:100%; height:100%;
        pointer-events:none; z-index:9999;
    `;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const COLORS = ['#4ade80', '#2dd4bf', '#f472b6', '#facc15', '#60a5fa', '#a78bfa'];
    const pieces = Array.from({ length: 130 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        r: Math.random() * 8 + 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        speedY: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 6,
        shape: Math.random() > 0.5 ? 'circle' : 'rect',
        opacity: 1
    }));

    let frame = 0;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;
            if (frame > 90) p.opacity = Math.max(0, p.opacity - 0.012);
            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            if (p.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, p.r, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
            }
            ctx.restore();
        });
        frame++;
        if (frame < 200) requestAnimationFrame(draw);
        else canvas.remove();
    }
    draw();
};

// ── Shake Element ─────────────────────────────────────────────────────────
window.shakeElement = function (el) {
    if (!el) return;
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'leafShake 0.6s cubic-bezier(.36,.07,.19,.97)';
    setTimeout(() => { el.style.animation = ''; }, 700);
};

// ── Red Glow Pulse ────────────────────────────────────────────────────────
window.redGlowPulse = function (el) {
    if (!el) return;
    el.style.boxShadow = '0 0 0 0 rgba(239,68,68,0.6)';
    el.style.animation = 'redPulse 0.8s ease-out 2';
    setTimeout(() => {
        el.style.animation = '';
        el.style.boxShadow = '';
    }, 1700);
};

// ── Green Glow Pulse ──────────────────────────────────────────────────────
window.greenGlowPulse = function (el) {
    if (!el) return;
    el.style.animation = 'greenPulse 0.8s ease-out 2';
    setTimeout(() => { el.style.animation = ''; }, 1700);
};

// ── Laser Scanner Overlay ─────────────────────────────────────────────────
window.startLaserScan = function (container) {
    if (!container) return null;
    const overlay = document.createElement('div');
    overlay.className = 'scan-overlay';
    overlay.innerHTML = `
        <div class="scan-line"></div>
        <div class="scan-corners">
            <span class="corner tl"></span>
            <span class="corner tr"></span>
            <span class="corner bl"></span>
            <span class="corner br"></span>
        </div>
        <div class="scan-label">🔬 AI Analyzing...</div>
    `;
    container.style.position = 'relative';
    container.appendChild(overlay);
    return overlay;
};

window.stopLaserScan = function (overlay) {
    if (!overlay) return;
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity 0.4s ease';
    setTimeout(() => overlay.remove(), 450);
};
