import { fly as translate } from 'svelte/transition';
export const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
export function still() {
  const { motion, performance } = document.documentElement.dataset;
  return motion === 'reduced' || performance === '1' || systemMotion.matches;
}
export function light() {
  const { lite, gaming } = document.documentElement.dataset;
  return still() || lite === '1' || gaming === '1';
}
export function finishMotion() {
  for (const animation of document.getAnimations()) {
    try {
      if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
      else animation.cancel();
    } catch { /* Animation was already detached. */ }
  }
}

// A reversible transition. The last frame is fully transparent in either
// direction and the panel stays mounted until Svelte finishes the outro.
export function drawer() {
  const cheap = light();
  return {
    duration:still() ? 0 : cheap ? 200 : 570,
    easing:t => t,
    css:(t,u) => {
      // Smooth opacity independently from the softly settling slide.
      const fade = t*t*(3-2*t);
      const travel = u*u*(3-2*u);
      return 'opacity:' + fade + ';transform:translateX(' + (travel * (cheap ? 40 : 185)) + 'px)' +
        (cheap ? '' : ';filter:blur(' + (travel * 5) + 'px)');
    }
  };
}

// Give fly-ins the same short focus change as pages and controls. Each Svelte
// transition retains its own lifetime, including interrupted and reversed moves.
export function fly(node, options = {}) {
  const base = translate(node, options);
  if (light()) return base;
  return {
    ...base,
    easing:t => 1 - (1-t)**3,
    css:(t,u) => base.css(t,u) + ';filter:blur(' + (u*2.8) + 'px)'
  };
}
