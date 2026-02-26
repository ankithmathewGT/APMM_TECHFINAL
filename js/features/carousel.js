// =============================================================================
// 7d. 3D Concept Carousel
// Single Responsibility: Only handles concept carousel rendering and interaction
// =============================================================================

(function() {
    const conceptData = [
        {
            abbr: 'PAR', title: 'PAR Intelligence', tagline: 'AI-Powered Planning Analytics',
            accent: '#7B5EA7', bg: 'linear-gradient(135deg, #2d1f4e 0%, #1a1230 100%)',
            caps: ['Trial balance analysis', 'Automated risk flagging', 'Draft PAR generation'],
            icon: '<circle cx="50" cy="50" r="28" stroke="currentColor" stroke-width="2" fill="none" opacity="0.5"/><circle cx="50" cy="50" r="14" fill="currentColor" opacity="0.4"/><circle cx="50" cy="50" r="5" fill="currentColor"/>'
        },
        {
            abbr: 'LI', title: 'Lease Intelligence', tagline: 'AI Lease Database & ICFR Validator',
            accent: '#008B99', bg: 'linear-gradient(135deg, #0a2e33 0%, #061a1d 100%)',
            caps: ['Lease term extraction', 'Automatic GAAP calcs', 'Control gap detection'],
            icon: '<rect x="30" y="18" width="40" height="58" rx="4" stroke="currentColor" fill="none" stroke-width="2"/><line x1="38" y1="32" x2="62" y2="32" stroke="currentColor" stroke-width="1.5"/><line x1="38" y1="42" x2="56" y2="42" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><line x1="38" y1="52" x2="52" y2="52" stroke="currentColor" stroke-width="1.5" opacity="0.3"/>'
        },
        {
            abbr: 'PI', title: 'Payroll Integrity', tagline: 'Full-Population Anomaly Detection',
            accent: '#C44D30', bg: 'linear-gradient(135deg, #3a1810 0%, #1f0f0a 100%)',
            caps: ['Full population analysis', 'Ghost employee detection', 'Risk-grouped register'],
            icon: '<rect x="18" y="18" width="26" height="26" rx="3" fill="currentColor" opacity="0.15"/><rect x="56" y="18" width="26" height="26" rx="3" fill="currentColor" opacity="0.8"/><rect x="18" y="56" width="26" height="26" rx="3" fill="currentColor" opacity="0.15"/><rect x="56" y="56" width="26" height="26" rx="3" fill="currentColor" opacity="0.3"/>'
        },
        {
            abbr: 'VI', title: 'Variance Engine', tagline: 'Agentic Price-Volume-Mix Analyzer',
            accent: '#E8A020', bg: 'linear-gradient(135deg, #3a2c0a 0%, #1f1805 100%)',
            caps: ['Variance driver breakdown', 'Journal-level attribution', 'Movement flagging'],
            icon: '<rect x="20" y="50" width="14" height="30" rx="2" fill="currentColor" opacity="0.6"/><rect x="42" y="30" width="14" height="50" rx="2" fill="currentColor"/><rect x="64" y="55" width="14" height="25" rx="2" fill="currentColor" opacity="0.4"/>'
        },
        {
            abbr: 'ER', title: 'Expert Reliance', tagline: 'SA 620-Compliant Evaluation',
            accent: '#1A3C34', bg: 'linear-gradient(135deg, #0f231e 0%, #081510 100%)',
            caps: ['Expert check automation', 'Evaluation memo gen', 'Evidence checklists'],
            icon: '<circle cx="44" cy="44" r="20" stroke="currentColor" stroke-width="2" fill="none"/><line x1="58" y1="58" x2="78" y2="78" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>'
        },
        {
            abbr: 'IR', title: 'Inspection Bot', tagline: 'Regulator Simulation & Quality Scanner',
            accent: '#00C2CC', bg: 'linear-gradient(135deg, #0a2e30 0%, #051a1c 100%)',
            caps: ['File scanning vs findings', 'Gap comparison', 'Risk dashboard'],
            icon: '<path d="M50 18 L80 28 V48 C80 68 50 88 50 88 C50 88 20 68 20 48 V28 Z" stroke="currentColor" fill="none" stroke-width="2"/><polyline points="38 50 46 58 62 42" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        }
    ];

    const strip = document.getElementById('concept-strip');
    const viewport = document.getElementById('concept-viewport');
    const dotsContainer = document.getElementById('concept-dots');
    if (!strip || !viewport) return;

    const cardSpacing = 320;

    conceptData.forEach((c, i) => {
        const card = document.createElement('div');
        card.className = 'concept-card-3d';
        card.dataset.index = i;
        card.innerHTML = `
            <div class="concept-card-inner" style="background:${c.bg};">
                <div class="card-accent-line" style="background:${c.accent};"></div>
                <div class="card-badge">CONCEPT</div>
                <div class="card-icon-area" style="color:${c.accent};">
                    <svg width="100" height="100" viewBox="0 0 100 100">${c.icon}</svg>
                </div>
                <div>
                    <h3 style="font-size:18px;font-weight:700;color:#fff;margin-bottom:4px;">${c.title}</h3>
                    <p style="font-family:'JetBrains Mono',monospace;font-size:10px;color:${c.accent};margin-bottom:10px;">${c.tagline}</p>
                    <div class="card-caps">
                        ${c.caps.map(cap => `<div style="display:flex;align-items:center;gap:6px;font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(255,255,255,0.5);"><span style="color:${c.accent};">+</span>${cap}</div>`).join('')}
                    </div>
                </div>
            </div>
        `;
        strip.appendChild(card);

        const dot = document.createElement('div');
        dot.style.cssText = 'width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,0.2);transition:all 0.3s;';
        dotsContainer.appendChild(dot);
    });

    const cards = strip.querySelectorAll('.concept-card-3d');
    const dots = dotsContainer.children;

    let currentScroll = 0;
    let targetScroll = 0;
    let isDragging = false;
    let lastX = 0;
    let velocity = 0;
    let carouselAnimId = null;
    const autoSpeed = 0.35;

    function animateCarousel() {
        if (!isDragging) {
            targetScroll += velocity;
            velocity *= 0.95;
            if (Math.abs(velocity) < 0.01) velocity = 0;
            targetScroll += autoSpeed;
        }

        currentScroll += (targetScroll - currentScroll) * 0.08;

        let closestDist = Infinity;
        let closestIdx = 0;

        cards.forEach(card => {
            const idx = parseInt(card.dataset.index);
            let vPos = idx * cardSpacing - currentScroll;
            const totalSet = conceptData.length * cardSpacing;
            while (vPos < -totalSet / 2) vPos += totalSet;
            while (vPos > totalSet / 2) vPos -= totalSet;

            const vpWidth = viewport.offsetWidth || 800;
            if (Math.abs(vPos) < vpWidth * 1.2) {
                card.style.display = 'block';
                const progress = vPos / (vpWidth / 1.8);
                const clamped = Math.max(-1, Math.min(1, progress));
                const x = vPos;
                const z = -Math.pow(Math.abs(clamped), 2) * 400;
                const rotY = clamped * 40;
                const opacity = Math.max(0, 1 - Math.pow(Math.abs(clamped), 2.5));

                card.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg)`;
                card.style.opacity = opacity;
                card.style.zIndex = Math.round((1 - Math.abs(clamped)) * 100);

                if (Math.abs(vPos) < closestDist) {
                    closestDist = Math.abs(vPos);
                    closestIdx = idx;
                }
            } else {
                card.style.display = 'none';
            }
        });

        Array.from(dots).forEach((d, i) => {
            d.style.background = i === closestIdx ? '#008B99' : 'rgba(255,255,255,0.2)';
            d.style.transform = i === closestIdx ? 'scale(1.5)' : 'scale(1)';
        });

        carouselAnimId = requestAnimationFrame(animateCarousel);
    }

    viewport.addEventListener('mousedown', e => {
        isDragging = true; lastX = e.clientX; velocity = 0;
        e.preventDefault();
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', e => {
        if (!isDragging) return;
        const delta = e.clientX - lastX;
        lastX = e.clientX;
        targetScroll -= delta * 1.8;
        velocity = -delta * 0.4;
    });

    viewport.addEventListener('touchstart', e => {
        isDragging = true; lastX = e.touches[0].clientX; velocity = 0;
    }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });
    window.addEventListener('touchmove', e => {
        if (!isDragging) return;
        const x = e.touches[0].clientX;
        const delta = x - lastX;
        lastX = x;
        targetScroll -= delta * 1.8;
        velocity = -delta * 0.4;
    }, { passive: true });

    const carouselObserver = new MutationObserver(() => {
        const slide = document.getElementById('concepts-slide');
        if (slide && slide.classList.contains('active')) {
            if (!carouselAnimId) animateCarousel();
        } else {
            if (carouselAnimId) { cancelAnimationFrame(carouselAnimId); carouselAnimId = null; }
        }
    });
    document.querySelectorAll('.slide').forEach(s => carouselObserver.observe(s, { attributes: true, attributeFilter: ['class'] }));
    const cSlide = document.getElementById('concepts-slide');
    if (cSlide && cSlide.classList.contains('active')) animateCarousel();
})();
