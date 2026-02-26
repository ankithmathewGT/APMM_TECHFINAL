// =============================================================================
// 1. EVENT BUS — Lightweight pub/sub for decoupled module communication
// Dependency Inversion: Core depends on this abstraction, not concrete features
// =============================================================================

class EventBus {
    constructor() { this._listeners = {}; }
    on(event, cb)  { (this._listeners[event] ??= []).push(cb); return () => this.off(event, cb); }
    off(event, cb) { if (this._listeners[event]) this._listeners[event] = this._listeners[event].filter(f => f !== cb); }
    emit(event, data) { (this._listeners[event] || []).forEach(cb => cb(data)); }
}

const bus = new EventBus();
