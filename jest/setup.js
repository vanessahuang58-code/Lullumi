/* global jest */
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

// Jest has no list of the pictures' and sounds' addresses.
jest.mock('expo-asset', () => {
  const actual = jest.requireActual('expo-asset');
  actual.Asset.fromModule = () => ({ uri: 'asset' });
  return actual;
});

// jsdom lays nothing out, so nothing ever changes size.
if (!globalThis.ResizeObserver)
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

// jsdom plays no films or sounds.
if (globalThis.HTMLMediaElement)
  Object.assign(HTMLMediaElement.prototype, {
    play: () => Promise.resolve(),
    pause() {},
    load() {},
  });
