<script>
  import { S } from '../lib/state.svelte.js';
  import { still } from '../lib/motion.js';
  import LoaderMark from './LoaderMark.svelte';
  function soften() { return { duration:still() ? 0 : 220, css:t => 'opacity:' + t }; }
</script>

<div class="overlay" role="status" aria-live="polite" in:soften out:soften>
  <div class="center">
    <LoaderMark compact />
    {#if S.applying?.label}<div class="label">{S.applying.label}</div>{/if}
  </div>
</div>

<style>
  .overlay { position:fixed; inset:0; z-index:190; display:grid; place-items:center; background:#151922f5; color:#f2f4f8; }
  .center { display:grid; justify-items:center; gap:14px; padding:24px; text-align:center; }
  .label { color:#b9c2d1; font-size:14px; font-weight:550; }
</style>
