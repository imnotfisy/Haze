import { tick } from 'svelte';
import { still, light } from './motion.js';

export const SPRING = 'cubic-bezier(.22,.85,.28,1.13)';

// Share pointer capture, elastic travel and release between switches and tabs.
// Commit once on release so dragging over a setting cannot repeatedly enable it.
function drag(node, getStops) {
  let drag, frame, settle, suppress = false;
  const events = new AbortController();
  const listen = (type, fn, capture = false) =>
    node.addEventListener(type, fn, {signal:events.signal, capture});

  function down(e) {
    if (e.button !== 0 || !e.isPrimary || drag) return;
    suppress = false;
    const group = getStops(e);
    if (!group) return;
    const {bar, stops, active} = group;
    settle?.cancel();
    drag = { ...group, id:e.pointerId, x:e.clientX, origin:stops[active], goal:0, pos:0, stretch:0,
      near:active, moved:false, width:bar.offsetWidth, last:0 };
    group.target.setPointerCapture(e.pointerId);
  }
  function paint(time) {
    const d = drag;
    frame = 0;
    if (!d) return;
    const dt = d.last ? Math.max(0,time-d.last) : 16;
    d.last = time;
    d.pos += (d.goal-d.pos) * (d.instant ? 1 : 1-Math.exp(-dt/54));
    const gap = Math.abs(d.goal-d.pos);
    const stretch = d.instant ? 0 : Math.min(.2, (gap*.13 + Math.abs(d.stretch)*.55)/d.width);
    d.bar.style.translate = d.pos + 'px 0';
    d.bar.style.scale = (1 + stretch) + ' ' + (1 - stretch*.42);
    if (gap > .06) frame = requestAnimationFrame(paint);
    else d.last = 0;
  }
  function move(e) {
    const d = drag;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 4) return;
      d.moved = true;
      d.instant = still();
      node.classList.add('grabbing');
      d.bar.classList.add('held');
    }
    const x = d.origin + dx;
    const clamped = Math.max(d.stops[0],Math.min(d.stops.at(-1),x));
    const max = Math.min(15,d.width*.28);
    d.stretch = d.instant ? 0 : max*Math.tanh((x-clamped)/(max*2.7));
    d.goal = clamped - d.origin + d.stretch;
    const nearest = d.stops.reduce((best,p,i) => Math.abs(p-x)<Math.abs(d.stops[best]-x) ? i : best, 0);
    if (nearest !== d.near) {
      d.buttons?.[d.near].removeAttribute('data-near');
      d.near = nearest;
      d.buttons?.[nearest].setAttribute('data-near','');
    }
    if (!frame) frame = requestAnimationFrame(paint);
  }
  async function end(e) {
    const d = drag;
    if (!d || d.id !== e.pointerId) return;
    drag = null;
    cancelAnimationFrame(frame);
    frame = 0;
    if (!d.moved) return;
    suppress = true;
    node.classList.remove('grabbing');
    d.buttons?.[d.near].removeAttribute('data-near');
    const next = e.type === 'pointerup' ? d.near : d.active;
    if (next !== d.active) d.select(next);
    await tick();
    const bar = d.bar;
    const from = d.pos + d.origin - d.stops[next];
    const scale = bar.style.scale;
    bar.style.translate = bar.style.scale = '';
    // Resolve the chosen stop while CSS transitions are suppressed.
    void bar.offsetWidth;
    bar.classList.remove('held');
    if (!bar.isConnected || still()) return;
    settle = bar.animate([
      {translate:from+'px 0',scale,filter:light()?'none':'blur(1px)'},
      {translate:'0px 0',scale:'1 1',filter:'none'}
    ],{duration:430,easing:SPRING});
  }
  listen('pointerdown',down);
  listen('pointermove',move);
  listen('pointerup',end);
  listen('pointercancel',end);
  listen('lostpointercapture',end);
  listen('click',e => {
    if (suppress && e.detail) { e.preventDefault(); e.stopImmediatePropagation(); suppress = false; }
  },true);
  return {destroy() {events.abort(); cancelAnimationFrame(frame); settle?.cancel();}};
}

export function magnet(node) {
  node.dataset.magnetAxis = 'x';
  return drag(node,e => {
    const buttons = [...node.querySelectorAll(':scope > button:not(:disabled)')];
    const active = buttons.findIndex(b => b.matches('.on,[aria-checked=true]'));
    const target = e.target.closest('button');
    const bar = node.querySelector(':scope > .ind, :scope > .pill');
    if (!bar || buttons.length < 2 || !target || buttons[active] !== target) return;
    return {buttons, active, bar, target, stops:buttons.map(b => b.offsetLeft + b.offsetWidth/2),
      select:i => buttons[i].click()};
  });
}

export function switchDrag(node) {
  return drag(node,() => ({
    bar:node.querySelector('i'), target:node, stops:[0,20],
    active:node.getAttribute('aria-checked') === 'true' ? 1 : 0, select:() => node.click()
  }));
}
