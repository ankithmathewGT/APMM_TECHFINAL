// =============================================================================
// 7f. GenMobius Chat Switching
// Single Responsibility: Only handles GenMobius chat thread switching
// =============================================================================

(function() {
    const chips = document.querySelectorAll('#gmeChips .gme-ext-chip');
    const threads = document.querySelectorAll('#gmeMessages .gme-thread');
    const nameEl = document.getElementById('gmeActiveName');
    const msgEl = document.getElementById('gmeMessages');
    const heroOverlay = document.getElementById('gmeHero');
    const heroText = document.getElementById('gmeHeroText');
    if (!chips.length || !heroOverlay) return;

    let isAnimating = false;
    let currentGme = '1';

    function smartScroll(el, target) {
        if (!el || !target) return;
        const containerRect = el.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const overflowBelow = targetRect.bottom - containerRect.bottom;
        if (overflowBelow > 0) {
            el.scrollTo({ top: el.scrollTop + overflowBelow + 16, behavior: 'smooth' });
        }
    }

    const typingRow = document.createElement('div');
    typingRow.className = 'gme-typing-row';
    typingRow.innerHTML = `
        <div style="width:26px;height:26px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a1a2e,#0f3460);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#7b83eb" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#7b83eb"/></svg>
        </div>
        <div style="display:flex;flex-direction:column;gap:2px;">
            <div style="font-size:10px;font-weight:600;color:#242424;display:flex;align-items:center;gap:6px;">GenMobius <span style="font-weight:400;color:#616161;font-size:9px;">typing…</span></div>
            <div class="gme-typing-dots"><span></span><span></span><span></span></div>
        </div>
    `;

    function switchGme(id) {
        if (isAnimating || id === currentGme) return;
        isAnimating = true;
        currentGme = id;

        chips.forEach(c => c.classList.toggle('active', c.dataset.gme === id));

        const targetThread = document.querySelector(`#gmeMessages .gme-thread[data-gme="${id}"]`);
        if (!targetThread) { isAnimating = false; return; }

        const activeChip = document.querySelector(`#gmeChips .gme-ext-chip[data-gme="${id}"]`);
        if (activeChip && nameEl) nameEl.textContent = activeChip.querySelector('.gme-ext-chip-title').textContent;

        const userBubble = targetThread.querySelector('.gme-bubble.user-b');
        const questionHTML = userBubble ? userBubble.innerHTML : '';
        const botRow = targetThread.querySelector('.gme-row.bot');
        const botBubble = targetThread.querySelector('.gme-bubble.bot-b');
        const userRow = targetThread.querySelector('.gme-row.user');
        const fbRow = targetThread.querySelector('.gme-fb');
        const retentionEl = targetThread.querySelector('.gme-retention');
        const tsEl = targetThread.querySelector('.gme-ts');

        // === PHASE 1: Hero question ===
        threads.forEach(t => t.classList.remove('active'));
        heroText.innerHTML = questionHTML;
        heroOverlay.classList.add('visible');

        // === PHASE 2: Transition to chat ===
        setTimeout(() => {
            heroOverlay.classList.add('shrinking');

            setTimeout(() => {
                heroOverlay.classList.remove('visible', 'shrinking');

                if (retentionEl) retentionEl.style.display = 'none';
                if (tsEl) tsEl.style.display = 'none';
                if (userRow) userRow.classList.add('gme-user-entering');
                if (botRow) {
                    botRow.classList.add('gme-streaming');
                    botRow.classList.remove('gme-stream-visible');
                }
                if (fbRow) {
                    fbRow.classList.add('gme-fb-hidden');
                    fbRow.classList.remove('gme-fb-visible');
                }

                targetThread.classList.add('active');
                msgEl.scrollTop = 0;

                requestAnimationFrame(() => {
                    if (userRow) userRow.classList.add('gme-user-visible');
                });

                // === PHASE 3: Typing indicator ===
                setTimeout(() => {
                    if (botRow) botRow.parentNode.insertBefore(typingRow, botRow);
                    requestAnimationFrame(() => {
                        typingRow.classList.add('visible');
                        smartScroll(msgEl, typingRow);
                    });

                    // === PHASE 4: Stream response ===
                    setTimeout(() => {
                        typingRow.classList.remove('visible');
                        setTimeout(() => {
                            if (typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);

                            if (botRow) botRow.classList.add('gme-stream-visible');

                            const cursor = document.createElement('span');
                            cursor.className = 'gme-stream-cursor';
                            if (botBubble) {
                                botBubble.classList.add('gme-revealing');
                                botBubble.appendChild(cursor);
                            }

                            const revealTargets = [];
                            if (botBubble) {
                                botBubble.childNodes.forEach(node => {
                                    if (node.nodeType === 1 && !node.classList.contains('gme-stream-cursor')) {
                                        if (node.tagName === 'UL') {
                                            revealTargets.push(node);
                                            node.querySelectorAll(':scope > li').forEach(li => {
                                                revealTargets.push(li);
                                                li.querySelectorAll(':scope > ul > li').forEach(subLi => {
                                                    revealTargets.push(subLi);
                                                });
                                            });
                                        } else {
                                            revealTargets.push(node);
                                        }
                                    }
                                });
                            }

                            let revealIdx = 0;
                            const revealInterval = setInterval(() => {
                                if (revealIdx < revealTargets.length) {
                                    const target = revealTargets[revealIdx];
                                    target.classList.add('gme-line-visible');
                                    revealIdx++;
                                    if (botBubble && cursor.parentNode) {
                                        botBubble.appendChild(cursor);
                                    }
                                    smartScroll(msgEl, target);
                                } else {
                                    clearInterval(revealInterval);
                                    setTimeout(() => {
                                        if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
                                        if (botBubble) botBubble.classList.remove('gme-revealing');
                                        if (retentionEl) retentionEl.style.display = '';
                                        if (tsEl) tsEl.style.display = '';
                                        if (fbRow) {
                                            fbRow.classList.remove('gme-fb-hidden');
                                            fbRow.classList.add('gme-fb-visible');
                                        }
                                        if (userRow) userRow.classList.remove('gme-user-entering', 'gme-user-visible');
                                        if (botRow) botRow.classList.remove('gme-streaming', 'gme-stream-visible');
                                        revealTargets.forEach(el => el.classList.remove('gme-line-visible'));
                                        isAnimating = false;
                                    }, 400);
                                }
                            }, 65);

                        }, 250);
                    }, 1200);
                }, 500);

            }, 350);
        }, 1400);
    }

    chips.forEach(c => c.addEventListener('click', e => {
        e.stopPropagation();
        switchGme(c.dataset.gme);
    }));
})();
