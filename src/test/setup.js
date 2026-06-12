import '@testing-library/jest-dom';

// jsdom doesn't implement matchMedia. Return matches:true so useReducedMotion() and
// BotDemo take the reduced-motion path — tests render final state with no timers/animations.
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: true,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  });
}

// jsdom lacks IntersectionObserver, which Framer Motion's useInView (Stats/CountUp) needs.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
window.IntersectionObserver = IntersectionObserverStub;
globalThis.IntersectionObserver = IntersectionObserverStub;
