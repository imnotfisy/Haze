<script>
  import { onMount } from 'svelte';
  import { still } from '../lib/motion.js';
  import LoaderMark from './LoaderMark.svelte';
  let { duration = 800, ready = true, ondone } = $props();
  let elapsed = $state(false);
  onMount(() => {
    const timer = setTimeout(() => elapsed = true, duration);
    return () => clearTimeout(timer);
  });
  $effect(() => { if (elapsed && ready) ondone?.(); });
  function dissolve() { return { duration:still() ? 0 : 320, css:t => 'opacity:' + t }; }
</script>

<div class="splash" out:dissolve role="status" aria-label="Starting Haze">
  <LoaderMark wordmark />
</div>

<style>
  .splash { position:fixed; inset:0; z-index:55; display:grid; place-items:center; color:#f2f4f8; background:radial-gradient(ellipse at 50% 44%,#242c3a 0%,#171c26 45%,#11141b 85%); }
</style>
