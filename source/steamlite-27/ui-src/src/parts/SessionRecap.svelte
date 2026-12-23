<script>
  import { S, openGame } from '../lib/state.svelte.js';
  import { hours } from '../lib/util.js';
  import { fly } from '../lib/motion.js';
  import { fade } from 'svelte/transition';
  const recap = S.sessionRecap;
  const close = () => { S.sessionRecap = null; };
  function view() { const id = S.sessionRecap?.gameId; close(); if (id) openGame(id); }
</script>
<div class="shade" role="presentation" onclick={close} transition:fade={{ duration: 160 }}></div>
<svelte:window onkeydown={e => { if (e.key === 'Escape') close(); }}/>
<div class="recap card" role="dialog" aria-modal="true" aria-label="Session recap" transition:fly={{ y: 18, duration: 280 }}>
  <div class="eyebrow">Session recap</div>
  <h2>{recap.title}</h2>
  <p class="muted">{hours(recap.seconds || 0)} played in this session.</p>
  {#if recap.achievements?.length}
    <b>Achievements earned</b><ul>{#each recap.achievements as a}<li>{a}</li>{/each}</ul>
  {:else if recap.achievements === null}<small class="muted">Achievement changes were unavailable for this session.</small>
  {:else}<small class="muted">No new achievements detected.</small>{/if}
  <div class="row"><button class="btn primary" onclick={view}>View game</button><button class="btn" onclick={close}>Close</button></div>
</div>
<style>
 .shade { position: fixed; inset: 0; z-index: 110; background: #0008; }
 .recap { position: fixed; z-index: 111; top: 50%; left: 50%; transform: translate(-50%, -50%); width: min(440px, 90vw); padding: 26px; display: grid; gap: 12px; background: var(--bg-raise); }
 h2,p,ul { margin: 0; } ul { max-height: 150px; overflow: auto; }
</style>
