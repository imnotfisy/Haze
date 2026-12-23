<script>
  import { still } from '../lib/motion.js';
  let { children } = $props();
  let frame;

  // Measure the natural content height separately from the animated wrapper.
  function resize(node) {
    let height = node.offsetHeight, animation;
    const observer = new ResizeObserver(() => {
      const next = node.offsetHeight;
      if (next === height) return;
      const from = animation?.playState === 'running' ? frame.getBoundingClientRect().height : height;
      animation?.cancel();
      if (!still()) {
        animation = frame.animate([{height:from+'px'}, {height:next+'px'}],
          {duration:400,easing:'cubic-bezier(.22,.8,.28,1)'});
      }
      height = next;
    });
    observer.observe(node);
    return { destroy() { observer.disconnect(); animation?.cancel(); } };
  }
</script>

<div bind:this={frame} class="frame">
  <div use:resize>{@render children()}</div>
</div>

<style>
  .frame { overflow:clip; overflow-clip-margin:4px; }
</style>
