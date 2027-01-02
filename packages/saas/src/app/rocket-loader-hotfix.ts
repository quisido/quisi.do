/**
 * The Rocket Loader hotfix loads synchronously, before the Rocket Loader
 * script and before any other scripts that may add unload event listeners.
 */

// eslint-disable-next-line import-x/no-unused-modules
const addWindowEventListener: Window['addEventListener'] = Window.prototype.addEventListener.bind(window);

window.addEventListener = function addEventListener(
  type: string,
  listener: EventListenerOrEventListenerObject,
  options?: AddEventListenerOptions | boolean | undefined,
) {
  if (type === 'unload') {
    addWindowEventListener('pagehide', listener, options);
    return;
  }

  addWindowEventListener(type, listener, options);
};

// Marks module as side-effects-only.
export {};
