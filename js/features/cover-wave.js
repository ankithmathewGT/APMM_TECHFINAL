// =============================================================================
// 5a. Cover Wave Grid & TSA Dots — Static initialization
// Single Responsibility: Only initializes cover wave grid and TSA dots
// =============================================================================

// Cover wave grid
const coverWaveGrid = document.getElementById('cover-wave-grid');
if (coverWaveGrid) {
    for (let i = 0; i < 80; i++) {
        const fin = document.createElement('div');
        fin.className = 'wave-fin';
        fin.style.animationDelay = (i * 0.06) + 's';
        fin.style.opacity = Math.random() * 0.4 + 0.2;
        if (i % 5 === 0) {
            fin.style.background = 'var(--brand-cyan)';
        } else if (i % 7 === 0) {
            fin.style.background = '#006064';
        }
        coverWaveGrid.appendChild(fin);
    }
}

// TSA dots
const tsaDots = document.getElementById('tsa-dots');
if (tsaDots) {
    for (let i = 0; i < 120; i++) {
        const dot = document.createElement('div');
        dot.className = 'tsa-dot';
        dot.style.animationDelay = Math.random() * 2 + 's';
        tsaDots.appendChild(dot);
    }
    setTimeout(() => {
        const dots = tsaDots.querySelectorAll('.tsa-dot');
        const flagIndices = [12, 27, 34, 51, 67, 73, 89, 98, 105, 112, 44, 56, 78, 91];
        flagIndices.forEach(idx => {
            if (dots[idx]) dots[idx].classList.add(Math.random() > 0.5 ? 'flagged' : 'flagged-red');
        });
    }, 1500);
}
