// =============================================================================
// 7e. Audit Toolbox Interactive Deck
// Single Responsibility: Only handles ATB card deck interaction
// =============================================================================

(function() {
    const cards = Array.from(document.querySelectorAll('#atb-stack .atb-card'));
    if (!cards.length) return;

    const slots = [
        { x: 0,   y: 0,   rot: -4, z: 40 },
        { x: 60,  y: 20,  rot: -1, z: 30 },
        { x: 120, y: 40,  rot:  2, z: 20 },
        { x: 180, y: 60,  rot:  1, z: 10 },
    ];
    let order = [0, 1, 2, 3];
    const EASE = 'cubic-bezier(0.19, 1, 0.22, 1)';
    const DURATION = 700;
    let animating = false;

    function applySlot(domIdx, slot, animate) {
        const card = cards[domIdx];
        const transform = `translate(${slot.x}px, ${slot.y}px) rotate(${slot.rot}deg)`;
        card.style.transition = animate ? `transform ${DURATION}ms ${EASE}, z-index 0ms ${DURATION/2}ms, opacity ${DURATION}ms ${EASE}` : 'none';
        card.style.zIndex = slot.z;
        card.style.transform = transform;
        card.style.opacity = '1';
    }

    function pulseHighlight(domIdx) {
        const card = cards[domIdx];
        card.classList.remove('atb-card-highlight');
        void card.offsetWidth;
        card.classList.add('atb-card-highlight');
        card.addEventListener('animationend', () => card.classList.remove('atb-card-highlight'), { once: true });
    }

    function updateDots() {
        for (let i = 0; i < 4; i++) {
            const dot = document.getElementById('atb-dot-' + i);
            if (!dot) continue;
            if (order[0] === i) {
                dot.style.width = '24px';
                dot.style.background = '#374151';
            } else {
                dot.style.width = '8px';
                dot.style.background = '#D1D5DB';
            }
        }
    }

    function resetDeck() {
        order = [0, 1, 2, 3];
        animating = false;
        order.forEach((domIdx, slotIdx) => applySlot(domIdx, slots[slotIdx], false));
        updateDots();
        pulseHighlight(order[0]);

        const overlay = document.getElementById('atb-summary');
        const closeBtn = document.getElementById('atb-summary-close');
        if (overlay) {
            overlay.classList.remove('active');
            [0,1,2,3].forEach(i => { const sc = document.getElementById('atb-sc-' + i); if (sc) sc.classList.remove('entered'); });
        }
        if (closeBtn) closeBtn.classList.remove('visible');

        const header = document.getElementById('atb-header');
        const stack = document.getElementById('atb-stack');
        const dots = document.getElementById('atb-dots');
        const hint = document.getElementById('atb-key-hint');
        [stack, dots, hint].forEach(el => { if (el) { el.style.opacity = ''; el.style.transform = ''; } });
        if (header) { header.style.opacity = ''; header.style.transform = ''; }

        if (typeof atbSummaryActive !== 'undefined') atbSummaryActive = false;
    }

    function advance(direction) {
        if (animating) return;
        animating = true;

        if (direction === 'right') {
            const frontDomIdx = order[0];
            const frontCard = cards[frontDomIdx];

            frontCard.style.transition = `transform ${DURATION}ms ${EASE}, opacity ${DURATION * 0.6}ms ${EASE}`;
            frontCard.style.transform = 'translate(-280px, -100px) rotate(-22deg) scale(0.88)';
            frontCard.style.opacity = '0';
            frontCard.style.zIndex = '5';

            const newOrder = [order[1], order[2], order[3], order[0]];

            setTimeout(() => {
                const lastSlot = slots[3];
                frontCard.style.transition = 'none';
                frontCard.style.transform = `translate(${lastSlot.x}px, ${lastSlot.y}px) rotate(${lastSlot.rot}deg)`;
                frontCard.style.zIndex = lastSlot.z;

                setTimeout(() => {
                    newOrder.forEach((domIdx, slotIdx) => applySlot(domIdx, slots[slotIdx], true));
                    cards[newOrder[3]].style.opacity = '1';
                    order = newOrder;
                    pulseHighlight(order[0]);
                    updateDots();
                    setTimeout(() => { animating = false; }, DURATION);
                }, 20);
            }, DURATION * 0.55);

        } else if (direction === 'left') {
            const backDomIdx = order[3];
            const backCard = cards[backDomIdx];
            const frontSlot = slots[0];

            backCard.style.transition = 'none';
            backCard.style.transform = 'translate(500px, 60px) rotate(10deg) scale(0.88)';
            backCard.style.opacity = '0';
            backCard.style.zIndex = '50';

            const newOrder = [order[3], order[0], order[1], order[2]];

            setTimeout(() => {
                [newOrder[1], newOrder[2], newOrder[3]].forEach((domIdx, i) => {
                    applySlot(domIdx, slots[i + 1], true);
                });
                backCard.style.transition = `transform ${DURATION}ms ${EASE}, opacity ${DURATION * 0.5}ms ${EASE}`;
                backCard.style.transform = `translate(${frontSlot.x}px, ${frontSlot.y}px) rotate(${frontSlot.rot}deg)`;
                backCard.style.opacity = '1';
                backCard.style.zIndex = frontSlot.z;

                order = newOrder;
                pulseHighlight(order[0]);
                updateDots();
                setTimeout(() => { animating = false; }, DURATION);
            }, 20);
        }
    }

    function showSummary() {
        atbSummaryActive = true;
        const overlay = document.getElementById('atb-summary');
        const closeBtn = document.getElementById('atb-summary-close');
        const header = document.getElementById('atb-header');
        const stack = document.getElementById('atb-stack');
        const dots = document.getElementById('atb-dots');
        const hint = document.getElementById('atb-key-hint');

        [stack, dots, hint].forEach(el => {
            if (!el) return;
            el.style.transition = 'opacity 0.4s ease, transform 0.5s ease';
            el.style.opacity = '0';
            el.style.transform = 'scale(0.96)';
        });
        if (header) {
            header.style.transition = 'opacity 0.4s ease, transform 0.5s ease';
            header.style.opacity = '0';
            header.style.transform = 'translateY(-20px)';
        }

        setTimeout(() => {
            overlay.classList.add('active');
            requestAnimationFrame(() => {
                [0,1,2,3].forEach(i => {
                    const sc = document.getElementById('atb-sc-' + i);
                    setTimeout(() => { if (sc) sc.classList.add('entered'); }, i * 90);
                });
                setTimeout(() => { if (closeBtn) closeBtn.classList.add('visible'); }, 600);
            });
        }, 380);
    }

    function closeSummary() {
        atbSummaryActive = false;
        const overlay = document.getElementById('atb-summary');
        const closeBtn = document.getElementById('atb-summary-close');
        const header = document.getElementById('atb-header');
        const stack = document.getElementById('atb-stack');
        const dots = document.getElementById('atb-dots');
        const hint = document.getElementById('atb-key-hint');

        if (closeBtn) closeBtn.classList.remove('visible');
        [0,1,2,3].forEach(i => { const sc = document.getElementById('atb-sc-' + i); if (sc) sc.classList.remove('entered'); });

        setTimeout(() => { if (overlay) overlay.classList.remove('active'); }, 700);

        [stack, dots, hint].forEach(el => { if (el) { el.style.opacity = '1'; el.style.transform = ''; } });
        if (header) { header.style.opacity = '1'; header.style.transform = ''; }
    }

    const closeBtn = document.getElementById('atb-summary-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeSummary();
            atbStep = 5;
        });
    }

    const stackEl = document.getElementById('atb-stack');
    if (stackEl) {
        stackEl.addEventListener('click', () => {
            if (atbStep < 3) {
                atbStep++;
                advance('right');
            } else if (atbStep === 3) {
                atbStep = 4;
                showSummary();
            }
        });
    }

    order.forEach((domIdx, slotIdx) => applySlot(domIdx, slots[slotIdx], false));
    updateDots();

    window._atbAdvance = advance;
    window._atbShowSummary = showSummary;
    window._atbCloseSummary = closeSummary;
    window._atbReset = resetDeck;
    window._atbIsAnimating = function() { return animating; };

    const observer = new MutationObserver(() => {
        const slide = document.getElementById('atb-slide');
        if (slide && slide.classList.contains('active')) {
            resetDeck();
        }
    });
    const atbEl = document.getElementById('atb-slide');
    if (atbEl) observer.observe(atbEl, { attributes: true, attributeFilter: ['class'] });
})();
