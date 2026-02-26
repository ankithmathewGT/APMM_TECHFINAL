#!/usr/bin/env node
// Build script: Extracts slides from the monolith into section-based subpages
// This is a build-time utility, not shipped to production

const fs = require('fs');
const path = require('path');

const monolith = fs.readFileSync(path.join(__dirname, 'Audit_Toolbox_HTML_v10_SOLID_1.html'), 'utf8');

// Extract all slide divs using regex on data-section attributes
const slideRegex = /(<div[^>]*class="slide[^"]*"[^>]*data-section="([^"]*)"[^>]*>[\s\S]*?(?=<div[^>]*class="slide|<\/div>\s*\n\s*<!-- ={5,} BOTTOM|<\/div>\s*\n\s*<\/div>\s*\n\s*<!-- ={5,} BOTTOM))/g;

// Better approach: extract between slide markers
const lines = monolith.split('\n');
const slides = [];
let currentSlide = null;
let depth = 0;
let slideContent = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Detect slide start
    const slideStart = line.match(/^\s*<div[^>]*class="slide\s/);
    if (slideStart && !currentSlide) {
        const sectionMatch = line.match(/data-section="([^"]*)"/);
        const labelMatch = line.match(/data-label="([^"]*)"/);
        const idMatch = line.match(/\sid="([^"]*)"/);
        currentSlide = {
            section: sectionMatch ? sectionMatch[1] : 'Unknown',
            label: labelMatch ? labelMatch[1] : 'Unknown',
            id: idMatch ? idMatch[1] : '',
            startLine: i
        };
        depth = 1;
        slideContent = [line];
        continue;
    }

    if (currentSlide) {
        slideContent.push(line);
        // Count div opens and closes
        const opens = (line.match(/<div[\s>]/g) || []).length;
        const closes = (line.match(/<\/div>/g) || []).length;
        depth += opens - closes;

        if (depth <= 0) {
            currentSlide.content = slideContent.join('\n');
            currentSlide.endLine = i;
            slides.push(currentSlide);
            currentSlide = null;
            slideContent = [];
        }
    }
}

console.log(`Found ${slides.length} slides:`);
slides.forEach((s, i) => console.log(`  ${i}: [${s.section}] ${s.label} ${s.id ? '(#' + s.id + ')' : ''}`));

// Group slides by page
const pageConfig = [
    {
        filename: 'tools-tech.html',
        title: 'APMM 2026 — Tools & Tech',
        sections: ['2. Tools &amp; Tech', '2. Tools & Tech'],
        currentLabel: 'TOOLS & TECH',
        cssFeatures: ['../css/features/techgrid.css', '../css/features/genmobius.css'],
        jsFeatures: ['../js/features/genmobius.js']
    },
    {
        filename: 'new-launches.html',
        title: 'APMM 2026 — New Launches',
        sections: ['3. New Launches', '4. The Story'],
        currentLabel: 'NEW LAUNCHES',
        cssFeatures: [],
        jsFeatures: []
    },
    {
        filename: 'roadmap.html',
        title: 'APMM 2026 — Roadmap',
        sections: ['5. Roadmap', '6. Roadmap', '6. Live Polls'],
        currentLabel: 'ROADMAP',
        cssFeatures: ['../css/features/tsa.css', '../css/features/slide-effects.css', '../css/features/carousel.css', '../css/features/context.css'],
        jsFeatures: ['../js/features/cover-wave.js', '../js/features/carousel.js']
    },
    {
        filename: 'frictionless.html',
        title: 'APMM 2026 — Frictionless',
        sections: ['7. Frictionless'],
        currentLabel: 'FRICTIONLESS',
        cssFeatures: ['../css/features/ada-packs.css', '../css/features/atb-deck.css', '../css/features/im.css'],
        jsFeatures: ['../js/features/ada-packs.js', '../js/features/atb-deck.js']
    },
    {
        filename: 'closing.html',
        title: 'APMM 2026 — Closing',
        sections: ['8. Closing'],
        currentLabel: 'CLOSING',
        cssFeatures: [],
        jsFeatures: []
    }
];

function getSlides(sections) {
    return slides.filter(s => sections.some(sec => s.section === sec || s.section.replace(/&amp;/g, '&') === sec || sec.replace(/&amp;/g, '&') === s.section.replace(/&amp;/g, '&')));
}

function buildPage(config) {
    const pageSlides = getSlides(config.sections);
    if (pageSlides.length === 0) {
        console.log(`WARNING: No slides found for ${config.filename} (sections: ${config.sections.join(', ')})`);
        return;
    }
    console.log(`Building ${config.filename} with ${pageSlides.length} slides`);

    const cssFeatureLinks = config.cssFeatures.map(f => `    <link rel="stylesheet" href="${f}">`).join('\n');
    const jsFeatureScripts = config.jsFeatures.map(f => `<script src="${f}"></script>`).join('\n');

    // Make first slide active
    let slideHTML = pageSlides.map((s, i) => {
        let content = s.content;
        if (i === 0) {
            content = content.replace('class="slide ', 'class="slide ');
        }
        return content;
    }).join('\n\n');

    const navLinks = [
        { href: '../index.html', label: 'HOME', current: false },
        { href: 'intro.html', label: 'INTRO', current: false },
        { href: 'tools-tech.html', label: 'TOOLS & TECH', current: false },
        { href: 'new-launches.html', label: 'NEW LAUNCHES', current: false },
        { href: 'roadmap.html', label: 'ROADMAP', current: false },
        { href: 'frictionless.html', label: 'FRICTIONLESS', current: false },
        { href: 'closing.html', label: 'CLOSING', current: false },
    ].map(link => {
        if (link.label === config.currentLabel) {
            return `<span class="nav-btn" style="opacity:1;border-color:rgba(0,139,153,0.5);color:#008B99;">${link.label}</span>`;
        }
        return `<a href="${link.href}" class="nav-btn" style="text-decoration:none;">${link.label}</a>`;
    }).join('\n            ');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.title}</title>
    <script src="https://cdn.tailwindcss.com/3.4.17"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/tokens.css">
    <link rel="stylesheet" href="../css/base.css">
    <link rel="stylesheet" href="../css/layout.css">
    <link rel="stylesheet" href="../css/navigation.css">
    <link rel="stylesheet" href="../css/slides.css">
    <link rel="stylesheet" href="../css/components.css">
    <link rel="stylesheet" href="../css/animations.css">
${cssFeatureLinks}
</head>
<body>

<!-- ==================== SIDEBAR ==================== -->
<div id="sidebar">
    <div id="sidebar-header">
        <div>
            <div class="font-bold text-sm tracking-tight">APMM 2026</div>
            <div class="font-mono text-[10px] text-[#008B99] mt-1">27\u201328 FEB 2026</div>
        </div>
        <div id="sidebar-close" class="w-8 h-8 flex items-center justify-center cursor-pointer rounded hover:bg-white/5 text-white/40 hover:text-white transition-all">\u2715</div>
    </div>
    <div id="sidebar-nav"></div>
</div>

<!-- ==================== TOP BAR ==================== -->
<div id="topbar">
    <div class="flex items-center gap-4">
        <div id="menu-btn"><span></span><span></span><span></span></div>
        <div class="font-bold text-sm tracking-tight">APMM 2026</div>
    </div>
    <div id="current-section" class="font-mono text-[11px] text-[#008B99] tracking-widest"></div>
    <div id="slide-counter"></div>
</div>

<!-- ==================== SPOTLIGHT ==================== -->
<div id="spotlight-overlay">
    <div id="spotlight-box">
        <div id="spotlight-header">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <span>Go to section\u2026</span>
            <kbd>ESC</kbd>
        </div>
        <div class="spotlight-list" id="spotlight-list"></div>
    </div>
</div>

<!-- ==================== SLIDES ==================== -->
<div id="slide-container">

${slideHTML}

</div>

<!-- ==================== SECTION NAV ==================== -->
<div style="position:fixed;bottom:56px;left:0;right:0;z-index:800;background:rgba(5,10,10,0.9);border-top:1px solid rgba(255,255,255,0.05);padding:8px 24px;display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;">
            ${navLinks}
</div>

<!-- ==================== BOTTOM NAV ==================== -->
<div id="bottom-nav">
    <button class="nav-btn" id="prev-btn" disabled>\u2190 PREV</button>
    <div id="progress-bar" class="flex-1 mx-6 h-1 bg-white/5 rounded-full overflow-hidden"><div id="progress-fill" class="h-full bg-[#008B99] rounded-full transition-all duration-500"></div></div>
    <button class="nav-btn" id="next-btn">NEXT \u2192</button>
</div>

<script src="../js/event-bus.js"></script>
<script src="../js/engine.js"></script>
<script src="../js/animation-controller.js"></script>
<script src="../js/substep-manager.js"></script>
<script src="../js/bootstrap.js"></script>
<script src="../js/features/spotlight.js"></script>
${jsFeatureScripts}

</body>
</html>`;

    fs.writeFileSync(path.join(__dirname, 'pages', config.filename), html, 'utf8');
    console.log(`  -> Written ${config.filename} (${pageSlides.length} slides)`);
}

// Build all pages
pageConfig.forEach(buildPage);
console.log('\nDone!');
