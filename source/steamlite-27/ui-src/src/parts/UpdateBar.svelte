<script>
  import { slide } from 'svelte/transition';
  import { expoOut } from 'svelte/easing';
  import { S } from '../lib/state.svelte.js';
  import { still } from '../lib/motion.js';
  import { updateVersion } from '../lib/util.js';
  import Icon from './Icon.svelte';

  const downloading = $derived(S.updateState === 'downloading');
  const status = $derived(downloading ? 'Downloading ' + S.updatePct + '%' :
    S.updateState === 'opening' ? 'Opening installer…' :
    S.updateState === 'ready' ? 'Installer couldn’t open' : 'Download failed');
  let dismissed = $state(false);
  $effect(() => { if (!S.updateHidden) dismissed = false; });
</script>

{#if S.update && S.updateHidden && S.updateState && !dismissed}
  <div class="wrap" transition:slide={{ duration: still() ? 0 : 300, easing: expoOut }}>
    <div class="bar">
      <button class="details" onclick={() => S.updateHidden = false}>
        <img src="/icon.png" alt="" width="30" height="30" />
        <b>Haze {updateVersion(S.update.buildVersion || S.update.version).label}</b>
        <span class:failed={S.updateError}>{status}</span>
        {#if downloading}<div class="track"><i style:transform={'scaleX(' + S.updatePct / 100 + ')'}></i></div>{/if}
        <Icon name="right" size={16} />
      </button>
      {#if S.updateError}
        <button class="dismiss" aria-label="Dismiss update message" onclick={() => dismissed = true}><Icon name="x" size={15} /></button>
      {/if}
    </div>
  </div>
{/if}

<style>
  .wrap { position: fixed; bottom: 18px; right: 24px; z-index: 45; max-width: calc(100vw - 48px); }
  .bar, .details { display: flex; align-items: center; gap: 12px; }
  .bar { padding: 0 14px; border-radius: 18px; background: var(--bg-raise); border: 1px solid var(--line2); box-shadow: var(--shadow-lg); }
  .details { flex: 1; text-align: left; font-size: 13px; padding: 10px 0; }
  .details span { margin-left: auto; color: var(--muted); }
  .details .failed { color: var(--bad); }
  .track { width: 105px; height: 5px; background: var(--s3); border-radius: 8px; overflow: hidden; }
  .track i { display: block; height: 100%; background: var(--accent); transform-origin: left; transition: transform .22s var(--ease); }
  .dismiss { padding: 7px; border-radius: 50%; display: grid; }
  .dismiss:hover { background: var(--s2); }
  @media (max-width: 570px) { .track { display: none; } }
</style>
