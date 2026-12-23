import { still, light } from './motion.js';

// a card that leans toward the pointer, with a light that follows it
export function tilt(node, { max = 7, glare = true } = {}) {
  if (still()) return {};
  let raf = 0;
  const move = (e) => {
    if (light()) return;
    const r = node.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      node.style.setProperty('--rx', ((0.5 - py) * max).toFixed(2) + 'deg'); node.style.setProperty('--ry', ((px - 0.5) * max).toFixed(2) + 'deg');
      if (glare) { node.style.setProperty('--mx', (px * 100).toFixed(1) + '%'); node.style.setProperty('--my', (py * 100).toFixed(1) + '%'); }
    });
  };
  const enter = () => node.style.setProperty('--on', '1');
  const leave = () => { cancelAnimationFrame(raf); node.style.setProperty('--rx', '0deg'); node.style.setProperty('--ry', '0deg'); node.style.setProperty('--on', '0'); };
  node.addEventListener('pointermove', move); node.addEventListener('pointerenter', enter); node.addEventListener('pointerleave', leave);
  return { destroy() { node.removeEventListener('pointermove', move); node.removeEventListener('pointerenter', enter); node.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); } };
}

// moves an element slower than the page scrolls (the scrolling parent is found automatically)
export function parallax(node, { speed = 0.35 } = {}) {
  if (still()) return {};
  let p = node.parentElement; while (p && getComputedStyle(p).overflowY !== 'auto' && getComputedStyle(p).overflowY !== 'scroll') p = p.parentElement;
  if (!p) return {};
  let raf = 0;
  const on = () => { if (light()) { node.style.transform = ''; return; } cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { node.style.transform = `translate3d(0, ${(p.scrollTop * speed).toFixed(1)}px, 0) scale(1.08)`; }); };
  p.addEventListener('scroll', on, { passive: true }); on();
  return { destroy() { p.removeEventListener('scroll', on); cancelAnimationFrame(raf); } };
}

// closes on Escape
export function escape(node, fn) { const k = (e) => { if (e.key === 'Escape') { e.stopPropagation(); fn(); } }; window.addEventListener('keydown', k, true); return { destroy() { window.removeEventListener('keydown', k, true); } }; }

// a horizontal shelf that also scrolls with the mouse wheel
export function wheelX(node) {
  const f = (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && node.scrollWidth > node.clientWidth && e.shiftKey) { node.scrollLeft += e.deltaY; e.preventDefault(); } };
  node.addEventListener('wheel', f, { passive: false }); return { destroy() { node.removeEventListener('wheel', f); } };
}

// things below the fold rise into view when you scroll to them
export function reveal(node) {
  if (still()) return {};
  node.classList.add('rv');
  const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { node.classList.add('in'); io.disconnect(); } }, { root: node.closest('main'), threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
  io.observe(node);
  return { destroy() { io.disconnect(); } };
}

// A separate scale channel keeps the press independent of hover and entrance transforms.
const presses = new WeakMap();
const PRESS = [{ scale: '1' }, { scale: '.964', offset: .26 }, { scale: '1.009', offset: .72 }, { scale: '1' }];
const SOFT_PRESS = PRESS.map((frame,i) => ({...frame,filter:i===1 ? 'blur(.8px)' : 'none'}));
// sparks that fly out of a star when it is switched on
function sparks(el) {
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for (let i = 0; i < 9; i++) {
    const s = document.createElement('i'), a = (Math.PI * 2 * i) / 9 + Math.random() * 0.4, d = 20 + Math.random() * 16;
    s.className = 'spark'; s.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; document.body.appendChild(s);
    s.animate([{ transform: 'translate(' + cx + 'px,' + cy + 'px) scale(1)', opacity: 1 }, { transform: 'translate(' + (cx + Math.cos(a) * d) + 'px,' + (cy + Math.sin(a) * d) + 'px) scale(0)', opacity: 0 }], { duration: 520 + Math.random() * 200, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished.then(() => s.remove(), () => s.remove());
  }
}
export function installClickFx() {
  const press = e => {
    if (e.button !== 0 || still()) return;
    const button = e.target.closest?.('button, [role="button"]');
    if (!button || button.matches(':disabled,[aria-disabled="true"],[role="switch"]')) return;
    if (!light() && button.getAttribute('aria-label') === 'Add to favorites') sparks(button);
    const target = button.matches('.gc, [data-pad-card]') ? button.firstElementChild
      : button.matches('nav.left button') ? button.querySelector('.glyph') : button;
    if (!target) return;
    presses.get(target)?.cancel();
    presses.set(target, target.animate(light() ? PRESS : SOFT_PRESS, { duration: light() ? 225 : 370, easing: 'cubic-bezier(.25,.62,.3,1)' }));
  };
  document.addEventListener('pointerdown', press, true);
  return () => document.removeEventListener('pointerdown', press, true);
}

// smooth wheel scrolling: the page eases toward where the wheel points (like a spring) instead of jumping a notch at a time
export function smooth(node) {
  let target = node.scrollTop, raf = 0, last = 0;
  const off = () => still() || document.documentElement.dataset.gaming === '1';
  const inner = (el) => { for (; el && el !== node; el = el.parentElement) { if (el.tagName === 'TEXTAREA') return true; const o = getComputedStyle(el).overflowY; if ((o === 'auto' || o === 'scroll') && el.scrollHeight > el.clientHeight) return true; } return false; };
  // Keep fractional progress. Rounded scrollTop can otherwise keep the spring
  // a few pixels from its destination and schedule frames indefinitely.
  let position = target;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; target = position = node.scrollTop; };
  const step = t => {
    if (off() || document.hidden) return stop();
    const dt = Math.max(1, Math.min(50, t - last));
    last = t;
    target = Math.max(0, Math.min(node.scrollHeight - node.clientHeight, target));
    position += (target - position) * (1 - Math.exp(-dt / 62));
    if (Math.abs(target - position) < .55) { node.scrollTop = target; return stop(); }
    node.scrollTop = position;
    raf = requestAnimationFrame(step);
  };
  const wheel = (e) => {
    if (e.ctrlKey || e.shiftKey || e.defaultPrevented || off() || Math.abs(e.deltaX) > Math.abs(e.deltaY) || inner(e.target)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? node.clientHeight : 1;
    if (!raf) position = target = node.scrollTop;
    if (node.__snap) { const t = node.__snap(e.deltaY * unit, target); if (t !== null && t !== undefined) { target = t; if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } } return; }       // a page that scrolls row by row
    target = Math.max(0, Math.min(node.scrollHeight - node.clientHeight, target + e.deltaY * unit));
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
  };
  const sync = () => { if (!raf) position = target = node.scrollTop; };
  // a new page starts at the top: any scroll still gliding toward its old place is dropped, so it cannot carry over to the new page
  const reset = () => { node.scrollTop = 0; stop(); };
  node.addEventListener('pointerdown', stop, true);
  node.addEventListener('keydown', stop);
  node.addEventListener('wheel', wheel, { passive: false }); node.addEventListener('scroll', sync, { passive: true }); node.addEventListener('sl-reset', reset);
  return { destroy() { node.removeEventListener('pointerdown', stop, true); node.removeEventListener('keydown', stop); node.removeEventListener('wheel', wheel); node.removeEventListener('scroll', sync); node.removeEventListener('sl-reset', reset); cancelAnimationFrame(raf); } };
}

// Ease horizontal scroll targets for wheel input and custom scrollbar dragging.
export function smoothHorizontal(node) {
  let position = node.scrollLeft, target = position, frame = 0, last = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    position = target = node.scrollLeft;
  };
  function step(now) {
    const dt = Math.max(1, Math.min(50, now-last));
    last = now;
    target = Math.max(0, Math.min(node.scrollWidth-node.clientWidth, target));
    if (still() || document.hidden) { node.scrollLeft = target; stop(); return; }
    position += (target-position) * (1-Math.exp(-dt/85));
    if (Math.abs(target-position) < .55) { node.scrollLeft = target; stop(); return; }
    node.scrollLeft = position;
    frame = requestAnimationFrame(step);
  }
  function seek(value) {
    if (!frame) { position = node.scrollLeft; last = performance.now(); }
    target = Math.max(0, Math.min(node.scrollWidth-node.clientWidth, value));
    if (!frame) frame = requestAnimationFrame(step);
  }
  function wheel(e) {
    if (e.ctrlKey || e.defaultPrevented) return;
    const delta = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)
      ? (e.shiftKey ? e.deltaY : e.deltaX) : e.deltaY;
    const end = node.scrollWidth-node.clientWidth;
    if (end <= 0 || (delta < 0 && target <= 0) || (delta > 0 && target >= end)) return;
    const unit = e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? node.clientWidth : 1;
    e.preventDefault();
    seek(target + delta*unit);
  }
  node.__seekHorizontal = seek;
  node.addEventListener('wheel', wheel, {passive:false});
  node.addEventListener('pointerdown', stop);
  node.addEventListener('keydown', stop);
  return {destroy() {
    stop();
    delete node.__seekHorizontal;
    node.removeEventListener('wheel', wheel);
    node.removeEventListener('pointerdown', stop);
    node.removeEventListener('keydown', stop);
  }};
}
