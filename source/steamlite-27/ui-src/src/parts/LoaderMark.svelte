<script>
  // Shared, indeterminate loading mark for startup and applying changes.
  let { compact = false, wordmark = false } = $props();
</script>

<div class="loader" class:compact aria-hidden="true">
  <div class="brand">
    <img src="/icon.png" alt="" draggable="false" />
    {#if wordmark}<span>Haze</span>{/if}
  </div>
  <div class="track"><i></i></div>
</div>

<style>
  .loader { --mark:64px; --track:156px; display:grid; justify-items:center; gap:22px; }
  .brand { display:flex; align-items:center; gap:14px; }
  img { width:var(--mark); height:var(--mark); object-fit:contain; }
  .brand span { color:#f1f3f7; font-size:34px; font-weight:700; letter-spacing:-.055em; }
  .track { width:var(--track); height:3px; overflow:hidden; border-radius:99px; background:#aebbd429; }
  .track i { display:block; width:38%; height:100%; border-radius:inherit; background:#b6c4da; animation:travel 1.8s cubic-bezier(.45,0,.25,1) infinite; }
  .compact { --mark:40px; --track:104px; gap:12px; }
  @keyframes travel { from { transform:translateX(-110%); } to { transform:translateX(270%); } }
  @media (prefers-reduced-motion:reduce) { .track i { animation:none; transform:translateX(80%); } }
  :global([data-motion="reduced"]) .track i,
  :global([data-performance="1"]) .track i { animation:none; transform:translateX(80%); }
</style>
