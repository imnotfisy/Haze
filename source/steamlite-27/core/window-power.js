'use strict';

// Keep the last frame visible on blur. Only hide WebView2 when the window
// is hidden/minimized or the user explicitly requested in-game suspension.
module.exports = function windowPower({native, pauseForGame, onResume, onPark, onIdleCheck, parkDelay = 30000, checkInterval = 15000}) {
  let focused = true, minimized = false, visible = true;
  let low = false, suspended = false, pending, updating = false;
  const inactive = () => minimized || !visible || !focused;
  const sleep = () => minimized || !visible || (!focused && pauseForGame());

  // Re-evaluate after each asynchronous command. Rapid Alt-Tab and restore
  // events must not leave a late suspend command queued behind a resume.
  async function update() {
    pending = null;
    if (updating) return;
    updating = true;
    try {
      while (suspended !== sleep() || low !== inactive()) {
        if (suspended !== sleep()) {
          const next = sleep();
          await native('webviewSuspend', next);
          suspended = next;
          if (!next && !sleep()) onResume();
        } else {
          const next = inactive();
          await native('webviewMemory', next);
          low = next;
        }
      }
    } catch (error) {
      console.warn('WebView power change failed', error.message);
    } finally { updating = false; }
  }
  // Ignore short minimize/restore sequences and keep visible windows warm.
  let parkTimer, idleTimer;
  function schedulePark() {
    if (!onPark) return;
    if (!sleep()) {
      clearTimeout(parkTimer);
      clearInterval(idleTimer);
      parkTimer = undefined;
    } else if (!parkTimer) {
      parkTimer = setTimeout(async () => {
        if (!sleep()) return;
        if (onIdleCheck) {
          idleTimer = setInterval(() => {
            if (sleep()) onIdleCheck().catch(error => console.warn('Idle check failed', error.message));
          }, checkInterval);
          idleTimer.unref();
        }
        try { await onPark(); }
        catch (error) { console.warn('Idle memory release failed', error.message); }
      }, parkDelay);
      parkTimer.unref();
    }
  }
  function apply() {
    schedulePark();
    clearTimeout(pending);
    if (!focused && !sleep() && !suspended && !low) {
      pending = setTimeout(update, 250);
    } else return update();
  }
  function note(s) {
    if (!s) return;
    if ('minimized' in s) minimized = !!s.minimized;
    if ('visible' in s) visible = !!s.visible;
    if ('focused' in s) {
      focused = !!s.focused;
      if (focused) { visible = true; minimized = false; }
    }
    return apply();
  }
  return {apply, note, inactive};
};
