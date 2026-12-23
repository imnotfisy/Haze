// Start optional UI work only while the main view is actually being used.
export function foreground(start) {
  let cleanup;
  function stop() { cleanup?.(); cleanup = undefined; }
  function sync() {
    if (document.hidden || !document.hasFocus()) stop();
    else if (!cleanup) cleanup = start();
  }
  window.addEventListener('blur', stop);
  window.addEventListener('focus', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
  return () => {
    stop();
    window.removeEventListener('blur', stop);
    window.removeEventListener('focus', sync);
    document.removeEventListener('visibilitychange', sync);
  };
}

export function foregroundInterval(fn, ms, immediate = false) {
  let last = 0;
  return foreground(() => {
    const run = () => { last = Date.now(); fn(); };
    if (immediate && Date.now()-last >= ms) run();
    const timer = setInterval(run, ms);
    return () => clearInterval(timer);
  });
}
