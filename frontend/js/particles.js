/**
 * LeafAI Particles – Animated background with mouse parallax
 */
(function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particleCanvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0; left: 0;
        width: 100%; height: 100%;
        pointer-events: none;
        z-index: 0;
        opacity: 0.55;
    `;
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    let mouseX = W / 2, mouseY = H / 2;

    // Palette – matches LeafAI green/teal theme
    const COLORS = ['#4ade80', '#2dd4bf', '#22c55e', '#86efac', '#5eead4'];

    class Particle {
        constructor() { this.reset(true); }
        reset(initial = false) {
            this.x = Math.random() * W;
            this.y = initial ? Math.random() * H : H + 10;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = -(Math.random() * 0.6 + 0.2);
            this.opacity = Math.random() * 0.6 + 0.1;
            this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
            this.parallaxFactor = Math.random() * 0.04 + 0.005;
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = this.size * 3;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        update() {
            const dx = (mouseX - W / 2) * this.parallaxFactor;
            const dy = (mouseY - H / 2) * this.parallaxFactor;
            this.x += this.speedX + dx * 0.02;
            this.y += this.speedY + dy * 0.02;
            if (this.y < -10 || this.x < -10 || this.x > W + 10) this.reset();
        }
    }

    // Create particles
    const COUNT = Math.min(90, Math.floor((W * H) / 15000));
    const particles = Array.from({ length: COUNT }, () => new Particle());

    // Lines between nearby particles
    function drawConnections() {
        const MAX_DIST = 100;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MAX_DIST) {
                    ctx.save();
                    ctx.globalAlpha = (1 - dist / MAX_DIST) * 0.12;
                    ctx.strokeStyle = '#4ade80';
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                    ctx.restore();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, W, H);
        drawConnections();
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }

    animate();

    // Mouse parallax
    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Resize
    window.addEventListener('resize', () => {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    });
})();
