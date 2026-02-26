// =============================================================================
// 2. SLIDE ENGINE — Single Responsibility: Navigation, sidebar, keyboard
// =============================================================================

class SlideEngine {
    constructor(bus) {
        this.bus = bus;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.currentSlide = 0;
        this.sidebarOpen = false;

        this.dom = {
            sidebar:      document.getElementById('sidebar'),
            sidebarNav:   document.getElementById('sidebar-nav'),
            topbar:       document.getElementById('topbar'),
            bottomNav:    document.getElementById('bottom-nav'),
            container:    document.getElementById('slide-container'),
            prevBtn:      document.getElementById('prev-btn'),
            nextBtn:      document.getElementById('next-btn'),
            counter:      document.getElementById('slide-counter'),
            sectionLabel: document.getElementById('current-section'),
            progressFill: document.getElementById('progress-fill'),
        };

        this._buildSidebar();
        this._bindEvents();
        this._activateFirst();
    }

    // --- Sidebar ---
    _buildSidebar() {
        const sections = {};
        this.slides.forEach((s, i) => {
            const sec = s.dataset.section;
            if (!sections[sec]) sections[sec] = [];
            sections[sec].push({ index: i, label: s.dataset.label });
        });

        this.dom.sidebarNav.innerHTML = Object.entries(sections).map(([section, items]) =>
            `<div class="nav-section">
                <div class="nav-section-header" onclick="this.parentElement.classList.toggle('collapsed')">
                    <span class="chevron">▼</span><span>${section}</span>
                </div>
                <div class="nav-items">
                    ${items.map(it => `<div class="nav-item" data-slide="${it.index}" onclick="goToSlide(${it.index})"><span class="nav-dot"></span><span>${it.label}</span></div>`).join('')}
                </div>
            </div>`
        ).join('');
    }

    // --- Events ---
    _bindEvents() {
        this.dom.prevBtn.addEventListener('click', () => this.goToSlide(this.currentSlide - 1));
        this.dom.nextBtn.addEventListener('click', () => this.goToSlide(this.currentSlide + 1));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); this.goToSlide(this.currentSlide + 1); }
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')    { e.preventDefault(); this.goToSlide(this.currentSlide - 1); }
            if (e.key === 'Escape' && this.sidebarOpen) this.toggleSidebar();
        });

        document.getElementById('menu-btn').addEventListener('click', () => this.toggleSidebar());
        document.getElementById('sidebar-close').addEventListener('click', () => this.toggleSidebar());
    }

    _activateFirst() {
        this.slides[0].classList.add('active');
        setTimeout(() => {
            this.slides[0].querySelectorAll('.fade-up, .scale-in').forEach(el => el.classList.add('show'));
            this.slides[0].querySelectorAll('.ts-card').forEach(el => el.classList.add('ts-show'));
        }, 200);
        this._updateUI();
    }

    // --- Navigation ---
    goToSlide(index) {
        if (index < 0 || index >= this.totalSlides || index === this.currentSlide) return;

        const prev = this.slides[this.currentSlide];
        const next = this.slides[index];

        prev.classList.remove('active');
        if (index > this.currentSlide) prev.classList.add('exit-left');
        prev.querySelectorAll('.fade-up, .scale-in').forEach(el => el.classList.remove('show'));
        prev.querySelectorAll('.ts-card').forEach(el => el.classList.remove('ts-show'));
        setTimeout(() => prev.classList.remove('exit-left'), 600);

        next.classList.add('active');
        setTimeout(() => {
            next.querySelectorAll('.fade-up, .scale-in').forEach(el => el.classList.add('show'));
            next.querySelectorAll('.ts-card').forEach(el => el.classList.add('ts-show'));
        }, 100);

        this.currentSlide = index;
        this._updateUI();
    }

    _updateUI() {
        this.dom.counter.textContent = `${this.currentSlide + 1} / ${this.totalSlides}`;
        this.dom.prevBtn.disabled = this.currentSlide === 0;
        this.dom.nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
        this.dom.progressFill.style.width = `${((this.currentSlide + 1) / this.totalSlides) * 100}%`;
        this.dom.sectionLabel.textContent = this.slides[this.currentSlide].dataset.section;
        document.querySelectorAll('.nav-item').forEach(item =>
            item.classList.toggle('active', parseInt(item.dataset.slide) === this.currentSlide)
        );
    }

    toggleSidebar() {
        this.sidebarOpen = !this.sidebarOpen;
        ['sidebar', 'topbar', 'bottomNav', 'container'].forEach(key => {
            const el = key === 'sidebar' ? this.dom.sidebar : this.dom[key];
            if (el) el.classList.toggle(key === 'sidebar' ? 'open' : 'shifted', this.sidebarOpen);
        });
    }

    getSlideIndex(id) {
        return Array.from(this.slides).findIndex(s => s.id === id);
    }
}
