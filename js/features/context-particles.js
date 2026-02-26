// =============================================================================
// 7a. Context Setting — 3D Particle Animation
// Single Responsibility: Only handles context setting particle canvas
// =============================================================================

(function() {
    const canvas = document.getElementById('context-nodes-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, t = 0, animId = null;
    const nodes = [];
    const nodeCount = 40;
    let mouse = { x: -9999, y: -9999, active: false };
    const mouseRadius = 150;
    const mouseStrength = 40;

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
    });
    canvas.addEventListener('mouseleave', () => { mouse.active = false; });

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        width = canvas.width = rect.width;
        height = canvas.height = rect.height;
    }
    window.addEventListener('resize', resize);
    resize();

    class Node {
        constructor() {
            this.x3d = (Math.random() - 0.5) * 900;
            this.y3d = (Math.random() - 0.5) * 900;
            this.z3d = (Math.random() - 0.5) * 900;
            this.displaceX = 0;
            this.displaceY = 0;
        }
        update(time) {
            const rotX = time * 0.15;
            const rotY = time * 0.25;
            let x = this.x3d, y = this.y3d, z = this.z3d;
            let cosY = Math.cos(rotY), sinY = Math.sin(rotY);
            let nx = x * cosY - z * sinY;
            let nz = x * sinY + z * cosY;
            x = nx; z = nz;
            let cosX = Math.cos(rotX), sinX = Math.sin(rotX);
            let ny = y * cosX - z * sinX;
            nz = y * sinX + z * cosX;
            y = ny; z = nz;
            const fov = 800;
            const scale = fov / (fov + z);
            this.baseX = (width * 0.5) + x * scale;
            this.baseY = (height * 0.5) + y * scale;
            this.scale = scale;
            this.alpha = Math.min(1, (scale - 0.4) * 1.2);

            if (mouse.active) {
                const dx = this.baseX - mouse.x;
                const dy = this.baseY - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouseRadius && dist > 0) {
                    const force = (1 - dist / mouseRadius) * mouseStrength;
                    this.displaceX += (dx / dist * force - this.displaceX) * 0.15;
                    this.displaceY += (dy / dist * force - this.displaceY) * 0.15;
                } else {
                    this.displaceX *= 0.9;
                    this.displaceY *= 0.9;
                }
            } else {
                this.displaceX *= 0.92;
                this.displaceY *= 0.92;
            }

            this.screenX = this.baseX + this.displaceX;
            this.screenY = this.baseY + this.displaceY;
        }
        draw() {
            const r = Math.max(1.5, 3 * this.scale);
            ctx.beginPath();
            ctx.arc(this.screenX, this.screenY, r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0,194,204,${this.alpha * 0.7})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < nodeCount; i++) nodes.push(new Node());

    function animate() {
        ctx.clearRect(0, 0, width, height);
        t += 0.004;
        nodes.forEach(n => n.update(t));

        if (mouse.active) {
            const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, mouseRadius);
            grad.addColorStop(0, 'rgba(0,194,204,0.04)');
            grad.addColorStop(1, 'rgba(0,194,204,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(mouse.x - mouseRadius, mouse.y - mouseRadius, mouseRadius * 2, mouseRadius * 2);
        }

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].screenX - nodes[j].screenX;
                const dy = nodes[i].screenY - nodes[j].screenY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 220) {
                    const a = (1 - dist / 220) * 0.5;
                    ctx.strokeStyle = `rgba(0,139,153,${a})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].screenX, nodes[i].screenY);
                    ctx.lineTo(nodes[j].screenX, nodes[j].screenY);
                    ctx.stroke();
                }
            }
        }
        nodes.forEach(n => n.draw());
        animId = requestAnimationFrame(animate);
    }

    const observer = new MutationObserver(() => {
        const slide = canvas.closest('.slide');
        if (slide && slide.classList.contains('active')) {
            if (!animId) animate();
        } else {
            if (animId) { cancelAnimationFrame(animId); animId = null; }
        }
    });
    document.querySelectorAll('.slide').forEach(s => observer.observe(s, { attributes: true, attributeFilter: ['class'] }));
    const slide = canvas.closest('.slide');
    if (slide && slide.classList.contains('active')) animate();
})();
