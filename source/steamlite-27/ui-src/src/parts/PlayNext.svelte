<script>
  import { S, openGame } from '../lib/state.svelte.js';
  import { playNextPool } from '../lib/playNext.js';
  import Cover from './Cover.svelte';
  import Icon from './Icon.svelte';
  import { fly } from '../lib/motion.js';
  let seen = $state([]), chosen = $state('');
  const pool = $derived(playNextPool(S.games, S.hidden));
  const pick = $derived(pool.find(x => String(x.game.id) === chosen) || pool[0]);
  function reroll() {
    if (pool.length < 2) return;
    const current = String(pick.game.id);
    const visited = [...new Set([...seen, current])];
    let remaining = pool.filter(x => !visited.includes(String(x.game.id)));
    if (!remaining.length) { seen = []; remaining = pool.filter(x => String(x.game.id) !== current); }
    else seen = visited;
    chosen = String(remaining[0].game.id);
  }
</script>
{#if pick}
  <section class="card next" aria-label="Play Next">
    <div class="art" aria-hidden="true"><Cover g={pick.game} /></div>
    <div class="body">
      <div class="eyebrow">Play Next</div>
      {#key pick.game.id}
        <div class="details" in:fly={{ y: 8, duration: 260 }}>
          <h2>{pick.game.name}</h2><p class="muted">{pick.reason}</p>
        </div>
      {/key}
    </div>
    <div class="actions">
      <button class="btn primary" onclick={() => openGame(pick.game.id)}>View game</button>
      <button class="btn" disabled={pool.length < 2} onclick={reroll}><Icon name="refresh" size={17} /> Another</button>
    </div>
  </section>
{/if}
<style>
  .next { display: flex; align-items: center; gap: 18px; padding: 16px; margin-top: 18px; }
  .art { position: relative; width: 54px; height: 78px; flex: none; border-radius: 9px; overflow: hidden; }
  .body { flex: 1; min-width: 0; }
  h2 { font-size: 22px; margin: 3px 0; } p { margin: 0; font-size: 13px; }
  .actions { display: flex; gap: 8px; flex-wrap: wrap; }
  @media (max-width: 900px) { .next { flex-wrap: wrap; } }
  @media (prefers-reduced-motion: reduce) { .details { animation: none; } }
</style>
