// =============================================================================
// 6. BOOTSTRAP — Composition Root (Dependency Inversion)
//    All wiring happens here; modules don't instantiate each other
// =============================================================================

(function bootstrap() {

    // --- Core infrastructure ---
    const engine = new SlideEngine(bus);
    window._slideEngine = engine;
    window.goToSlide = engine.goToSlide.bind(engine);

    const animCtrl = new AnimationController();
    const subSteps = new SubStepManager(engine);

    // --- Register slide animations (Open/Closed: add new handlers here) ---

    // Podcast Hub
    animCtrl.register('ph-slide', {
        activate() {
            const textBlock = document.getElementById('ph-text-block');
            const waveContainer = document.getElementById('ph-wave-container');
            textBlock.innerHTML = '';
            waveContainer.innerHTML = '';
            for (let i = 0; i < 10; i++) {
                const line = document.createElement('div');
                line.className = 'ph-text-line';
                line.style.width = (Math.random() * 30 + 70) + '%';
                line.style.transitionDelay = (i * 40) + 'ms';
                textBlock.appendChild(line);
            }
            for (let i = 0; i < 30; i++) {
                const bar = document.createElement('div');
                bar.style.cssText = 'width:3px; border-radius:3px; background:#C44D30; height:10%; flex-shrink:0;';
                bar.style.animation = 'wave-pulse ' + (0.5 + Math.random()) + 's infinite ease-in-out';
                bar.style.animationDelay = (Math.random()) + 's';
                bar.style.setProperty('--h', (Math.random() * 60 + 20) + '%');
                waveContainer.appendChild(bar);
            }
            setTimeout(() => {
                document.getElementById('ph-graphic').classList.add('ph-dissolve');
                setTimeout(() => {
                    const player = document.getElementById('ph-player');
                    player.style.opacity = '1';
                    player.style.transform = 'translateY(0)';
                }, 1200);
            }, 2000);
        },
        deactivate() {
            const g = document.getElementById('ph-graphic');
            if (g) g.classList.remove('ph-dissolve');
            const t = document.getElementById('ph-text-block');
            if (t) t.innerHTML = '';
            const p = document.getElementById('ph-player');
            if (p) { p.style.opacity = '0'; p.style.transform = 'translateY(24px)'; }
        }
    });

    // NPSG
    animCtrl.register('npsg-slide', {
        activate() { setTimeout(() => document.getElementById('npsg-container').classList.add('npsg-anim-active'), 2500); },
        deactivate() { const c = document.getElementById('npsg-container'); if (c) c.classList.remove('npsg-anim-active'); }
    });

    // Paper Vault
    animCtrl.register('pv-slide', {
        activate() {
            const g = document.getElementById('pv-graphic');
            setTimeout(() => {
                g.classList.add('pv-anim-active');
                ['pv-n1','pv-n2','pv-n3','pv-n4'].forEach((n, i) => {
                    setTimeout(() => document.getElementById(n).classList.add('active'), 1200 + i * 1200);
                });
                const file = document.getElementById('pv-file');
                setTimeout(() => { file.style.opacity = '1'; file.style.left = '88%'; }, 800);
            }, 600);
        },
        deactivate() {
            const g = document.getElementById('pv-graphic');
            if (g) g.classList.remove('pv-anim-active');
            ['pv-n1','pv-n2','pv-n3','pv-n4'].forEach(n => { const el = document.getElementById(n); if (el) el.classList.remove('active'); });
            const f = document.getElementById('pv-file');
            if (f) { f.style.opacity = '0'; f.style.left = '8%'; }
        }
    });

    // WP Automation
    animCtrl.register('wpa-slide', {
        activate() {
            const paper = document.getElementById('wpa-paper');
            paper.innerHTML = '';
            for (let i = 0; i < 7; i++) { const l = document.createElement('div'); l.className = 'wpa-gen-line'; l.style.width = '0'; paper.appendChild(l); }
            const auditor = document.getElementById('wpa-auditor');
            const dots = [document.getElementById('wpa-dot-1'), document.getElementById('wpa-dot-2'), document.getElementById('wpa-dot-3')];
            let step = 0;
            setTimeout(() => {
                const cycle = setInterval(() => {
                    if (step >= 7) { clearInterval(cycle); document.getElementById('wpa-stamp').style.opacity = '1'; return; }
                    auditor.style.transform = 'translate(' + (Math.random()*40-20) + 'px, ' + (Math.random()*20-10) + 'px)';
                    const td = dots[step % 3]; td.style.boxShadow = '0 0 10px #E8A020';
                    setTimeout(() => { td.style.boxShadow = 'none'; }, 600);
                    paper.children[step].style.width = (Math.random() * 35 + 60) + '%';
                    step++;
                }, 700);
            }, 800);
        },
        deactivate() {
            const p = document.getElementById('wpa-paper'); if (p) p.innerHTML = '';
            const s = document.getElementById('wpa-stamp'); if (s) s.style.opacity = '0';
            const a = document.getElementById('wpa-auditor'); if (a) a.style.transform = 'translate(0,0)';
        }
    });

    // FSCheck+
    animCtrl.register('fs-slide', {
        activate() { setTimeout(() => document.getElementById('fs-graphic').classList.add('fs-converged'), 2500); },
        deactivate() { const g = document.getElementById('fs-graphic'); if (g) g.classList.remove('fs-converged'); }
    });

    // Team of the Future
    animCtrl.register('im-slide', {
        activate() {
            const l = document.getElementById('totf-left'), r = document.getElementById('totf-right'), c = document.getElementById('totf-center');
            setTimeout(() => { if (l) { l.style.opacity='1'; l.style.transform='translateX(56%) scale(1)'; } if (r) { r.style.opacity='1'; r.style.transform='translateX(-56%) scale(1)'; } }, 400);
            setTimeout(() => { if (l) l.style.transform='translateX(0) scale(1)'; if (r) r.style.transform='translateX(0) scale(1)'; }, 2400);
            setTimeout(() => { if (c) { c.style.opacity='1'; c.style.transform='scale(1)'; } }, 3400);
        },
        deactivate() {
            const l = document.getElementById('totf-left'), r = document.getElementById('totf-right'), c = document.getElementById('totf-center');
            if (l) { l.style.opacity='0'; l.style.transform='translateX(56%) scale(0.95)'; }
            if (r) { r.style.opacity='0'; r.style.transform='translateX(-56%) scale(0.95)'; }
            if (c) { c.style.opacity='0'; c.style.transform='scale(0.92)'; }
        }
    });


    // --- Register sub-step interceptors ---

    // TSA two-step
    (function() {
        let tsaStep = 1;
        const tsaSlide = document.getElementById('tsa-slide');
        const tsaContent = document.getElementById('tsa-content');
        if (!tsaSlide || !tsaContent) return;
        const tsaIndex = engine.getSlideIndex('tsa-slide');

        subSteps.addInterceptor((from, to, dir, eng) => {
            if (from === tsaIndex && dir === 'forward' && tsaStep === 1) {
                tsaStep = 2;
                tsaContent.classList.add('tsa-step2');
                tsaSlide.classList.add('tsa-expanded');
                return 'block';
            }
            if (from === tsaIndex && dir === 'backward' && tsaStep === 2) {
                tsaStep = 1;
                tsaContent.classList.remove('tsa-step2');
                tsaSlide.classList.remove('tsa-expanded');
                return 'block';
            }
            // Reset when leaving
            if (from === tsaIndex) {
                tsaStep = 1;
                tsaContent.classList.remove('tsa-step2');
                tsaSlide.classList.remove('tsa-expanded');
            }
            // Reset when entering
            if (to === tsaIndex) {
                tsaStep = 1;
                tsaContent.classList.remove('tsa-step2');
                tsaSlide.classList.remove('tsa-expanded');
            }
        });
    })();

    // ATB deck sub-steps
    (function() {
        let atbStep = 0;
        let atbSummaryActive = false;
        const atbSlide = document.getElementById('atb-slide');
        if (!atbSlide) return;
        const atbIndex = engine.getSlideIndex('atb-slide');

        subSteps.addInterceptor((from, to, dir, eng) => {
            // Forward from ATB
            if (from === atbIndex && dir === 'forward') {
                if (window._atbIsAnimating && window._atbIsAnimating()) return 'block';
                if (atbStep < 3) { atbStep++; if (window._atbAdvance) window._atbAdvance('right'); return 'block'; }
                if (atbStep === 3) { atbStep = 4; atbSummaryActive = true; if (window._atbShowSummary) window._atbShowSummary(); return 'block'; }
                if (atbStep === 4 && atbSummaryActive) { if (window._atbCloseSummary) window._atbCloseSummary(); atbStep = 5; atbSummaryActive = false; }
            }
            // Backward from ATB
            if (from === atbIndex && dir === 'backward') {
                if (window._atbIsAnimating && window._atbIsAnimating()) return 'block';
                if (atbStep === 4 && atbSummaryActive) { if (window._atbCloseSummary) window._atbCloseSummary(); atbStep = 3; atbSummaryActive = false; return 'block'; }
                if (atbStep === 5) { atbStep = 4; atbSummaryActive = true; if (window._atbShowSummary) window._atbShowSummary(); return 'block'; }
                if (atbStep > 0 && atbStep <= 3) { atbStep--; if (window._atbAdvance) window._atbAdvance('left'); return 'block'; }
            }
            // Reset when leaving/entering
            if (from === atbIndex && to !== atbIndex) { atbStep = 0; atbSummaryActive = false; if (window._atbReset) window._atbReset(); }
            if (to === atbIndex && from !== atbIndex) { atbStep = 0; atbSummaryActive = false; if (window._atbReset) window._atbReset(); }
        });
    })();

})();
