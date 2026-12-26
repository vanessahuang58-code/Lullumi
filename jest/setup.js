// jsdom has no matchMedia; Reanimated's web build asks it about reduced motion.
// A test of code that runs outside a browser has no window.
if (typeof window !== 'undefined')
  window.matchMedia ??= (query) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
