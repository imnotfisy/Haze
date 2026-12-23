<script>
  import { still } from '../lib/motion.js';
  // a number that counts up to its value, then follows changes smoothly
  let { value = 0, format = (n) => Math.round(n).toLocaleString(), duration = 900 } = $props();
  let shown = $state(0), from = 0, raf = 0;
  function run(to) {
    if (still() || !duration || document.hidden || !document.hasFocus()) { cancelAnimationFrame(raf); shown = from = to; return; }
    cancelAnimationFrame(raf); const t0 = performance.now(), a = from;
    const step = (t) => { const k = document.hidden || !document.hasFocus() ? 1 : Math.min(1, (t - t0) / duration), e = 1 - Math.pow(1 - k, 4); shown = from = a + (to - a) * e; if (k < 1) raf = requestAnimationFrame(step); else from = to; };
    raf = requestAnimationFrame(step);
  }
  $effect(() => { run(Number(value) || 0); return () => cancelAnimationFrame(raf); });
</script>
{format(shown)}
