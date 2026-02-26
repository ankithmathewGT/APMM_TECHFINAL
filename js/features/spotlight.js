// =============================================================================
// 7b. Spotlight / Command Palette
// Single Responsibility: Only handles spotlight search and navigation
// =============================================================================

(function() {
    const overlay = document.getElementById('spotlight-overlay');
    const list = document.getElementById('spotlight-list');
    const allSlides = document.querySelectorAll('.slide');
    let isOpen = false;
    let focusedIndex = 0;

    const sectionMap = [];
    const seen = new Set();
    allSlides.forEach((slide, i) => {
        const sec = slide.dataset.section;
        if (!seen.has(sec)) {
            seen.add(sec);
            sectionMap.push({ section: sec, slideIndex: i });
        }
    });

    function render() {
        list.innerHTML = sectionMap.map((entry, i) => {
            const numMatch = entry.section.match(/^(\d+)\./);
            const key = numMatch ? numMatch[1] : (i === 0 ? '0' : String(i));
            const label = entry.section;
            const slideCount = Array.from(allSlides).filter(s => s.dataset.section === entry.section).length;
            return `<div class="spotlight-item${i === focusedIndex ? ' focused' : ''}" data-idx="${i}" data-key="${key}">
                <div class="spotlight-key">${key}</div>
                <div class="spotlight-label">${label}</div>
                <div class="spotlight-sublabel">${slideCount} slide${slideCount > 1 ? 's' : ''}</div>
            </div>`;
        }).join('');

        list.querySelectorAll('.spotlight-item').forEach(item => {
            item.addEventListener('click', () => {
                const idx = parseInt(item.dataset.idx);
                navigate(idx);
            });
        });
    }

    function open() {
        isOpen = true;
        focusedIndex = 0;
        render();
        overlay.classList.add('open');
    }

    function close() {
        isOpen = false;
        overlay.classList.remove('open');
    }

    function navigate(idx) {
        const entry = sectionMap[idx];
        if (entry && typeof goToSlide === 'function') {
            goToSlide(entry.slideIndex);
        }
        close();
    }

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (isOpen) { close(); } else { open(); }
            return;
        }

        if (!isOpen) return;

        if (e.key === 'Escape') {
            e.preventDefault();
            close();
            return;
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            focusedIndex = (focusedIndex + 1) % sectionMap.length;
            render();
            return;
        }
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            focusedIndex = (focusedIndex - 1 + sectionMap.length) % sectionMap.length;
            render();
            return;
        }

        if (e.key === 'Enter') {
            e.preventDefault();
            navigate(focusedIndex);
            return;
        }

        const num = e.key;
        if (/^[0-9]$/.test(num)) {
            e.preventDefault();
            const match = sectionMap.findIndex((entry, i) => {
                const numMatch = entry.section.match(/^(\d+)\./);
                const key = numMatch ? numMatch[1] : (i === 0 ? '0' : String(i));
                return key === num;
            });
            if (match !== -1) {
                navigate(match);
            }
            return;
        }
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });
})();
