// =============================================================================
// 4. SUB-STEP MANAGER — Interface Segregation: intercepts navigation for
//    multi-step slides (TSA two-step, ATB card deck)
// =============================================================================

class SubStepManager {
    constructor(engine) {
        this.engine = engine;
        this._interceptors = [];

        // Wrap goToSlide to allow interception
        const original = engine.goToSlide.bind(engine);
        engine.goToSlide = (index) => {
            if (index < 0 || index >= engine.totalSlides || index === engine.currentSlide) return;

            const direction = index > engine.currentSlide ? 'forward' : 'backward';
            for (const interceptor of this._interceptors) {
                const result = interceptor(engine.currentSlide, index, direction, engine);
                if (result === 'block') return;
            }
            original(index);
        };
    }

    /**
     * Add an interceptor function
     * @param {Function} fn - (currentIndex, targetIndex, direction, engine) => 'block' | undefined
     */
    addInterceptor(fn) {
        this._interceptors.push(fn);
    }
}
