// =============================================================================
// 3. ANIMATION CONTROLLER — Open/Closed: register handlers without modifying core
//    Liskov: All handlers implement {activate, deactivate} contract
// =============================================================================

class AnimationController {
    constructor() {
        this._handlers = new Map();
        this._triggered = new Map();
        this._observer = new MutationObserver(() => this._check());
        document.querySelectorAll('.slide').forEach(s =>
            this._observer.observe(s, { attributes: true, attributeFilter: ['class'] })
        );
    }

    register(slideId, handler) {
        this._handlers.set(slideId, handler);
        this._triggered.set(slideId, false);
    }

    _check() {
        this._handlers.forEach((handler, id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const active = el.classList.contains('active');
            const was = this._triggered.get(id);
            if (active && !was) { this._triggered.set(id, true);  handler.activate?.(el); }
            if (!active && was) { this._triggered.set(id, false); handler.deactivate?.(el); }
        });
    }
}
