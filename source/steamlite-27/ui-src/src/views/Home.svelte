<script>
  import SpotlightHero from '../parts/SpotlightHero.svelte';
  import SpotlightRail from '../parts/SpotlightRail.svelte';
  import { onMount } from 'svelte';
  import { S, api, go, loadLibrary } from '../lib/state.svelte.js';
  import { played, date } from '../lib/util.js';
  import { glowFor } from '../lib/color.js';
  import { reveal } from '../lib/actions.js';
  import GameCard from '../parts/GameCard.svelte';
  import Shelf from '../parts/Shelf.svelte';
  import { hiddenHome } from '../lib/modules.svelte.js';

  import PlayNext from '../parts/PlayNext.svelte';

  const hidden = $derived(new Set(S.hidden));
  const favorites = $derived(new Set(S.favorites));
  const vis = $derived(S.games.filter((g) => !hidden.has(g.id)));
  const recent = $derived([...vis].filter((g) => g.lastPlayed).sort((a, b) => b.lastPlayed - a.lastPlayed));
  const stage = $derived([...recent, ...vis.filter(g => !g.lastPlayed)].slice(0, 16));
  const most = $derived([...vis].sort((a, b) => played(b) - played(a)).filter((g) => played(g)).slice(0, 12));
  const favs = $derived(vis.filter((g) => favorites.has(g.id)));

  let feed = $state([]), cur = $state(0);
  const hero = $derived(stage[cur % Math.max(stage.length, 1)]);


  onMount(() => {
    api('news:feed').then((f) => (feed = f.slice(0, 4))).catch(() => { });

  });
  $effect(() => { if (hero && !S.settings.performanceMode && S.settings.artColour !== false) glowFor(hero); });
  const pick = (i) => { cur = Math.max(0,i); };
  const open = (u) => api('app:openUrl', u);
</script>

<div class="page home" class:compact={S.settings.performanceMode || hiddenHome('hero') || !S.games.length}>


  {#if S.libLoading && !S.games.length}
    <div class="loading" role="status"><span class="spinner"></span>Loading your library from Steam...</div>
    <div class="skel herosk"></div>
  {:else if S.libError && !S.games.length}
    <div class="card empty rise"><h2>Your library did not load</h2><p class="muted">{S.libError}</p><div class="row"><button class="btn primary" onclick={() => loadLibrary()}>Try again</button></div></div>
  {:else if !S.games.length}
    <div class="card empty rise"><h2>No games found</h2><p class="muted">Steam returned no games for this account. If your profile is private, Haze cannot see them. Set "Game details" to Public in Steam, then refresh.</p>
      <div class="row"><button class="btn primary" onclick={() => open('https://steamcommunity.com/my/edit/settings?tab=privacy')}>Open Steam privacy settings</button><button class="btn" onclick={() => loadLibrary()}>Refresh library</button></div></div>
  {:else}
    {#if S.settings.performanceMode}
      <div class="sech"><h2>Games</h2></div>
      <Shelf>{#each stage as g, i (g.id)}<GameCard {g} {i}/>{/each}</Shelf>
    {:else if !hiddenHome('hero')}
      <SpotlightHero game={hero} mode="home" onInstall={() => hero?.epic ? (S.epicInstall=hero.id) : api('game:steamAction',{id:hero.id,action:'install'})}/>
      {#if !hiddenHome('recent')}<SpotlightRail games={stage} selected={hero?.id} onSelect={id=>pick(stage.findIndex(g=>g.id===id))}/>{/if}
    {:else if !hiddenHome('recent')}
      <Shelf>{#each stage as g, i (g.id)}<GameCard {g} {i}/>{/each}</Shelf>
    {/if}

    <PlayNext />
    {#if S.offline}<div class="muted off">You are offline. This is the last saved copy of your library. Reconnect and press refresh in the library to update it.</div>{/if}

    {#if recent.length > 5 && !hiddenHome('recent')}<div class="sech" use:reveal><h2>Recently played</h2></div><Shelf>{#each recent.slice(5, 17) as g, i (g.id)}<GameCard {g} {i} />{/each}</Shelf>{/if}
    {#if most.length && !hiddenHome('most')}<div class="sech" use:reveal><h2>Most played</h2></div><Shelf>{#each most as g, i (g.id)}<GameCard {g} {i} />{/each}</Shelf>{/if}
    {#if favs.length && !hiddenHome('favorites')}<div class="sech" use:reveal><h2>Favorites</h2></div><Shelf>{#each favs as g, i (g.id)}<GameCard {g} {i} />{/each}</Shelf>{/if}

    {#if feed.length && !hiddenHome('news')}
      <div class="sech" use:reveal><h2>News from your games</h2><div class="grow"></div><button class="btn sm" onclick={() => go('news')}>All news</button></div>
      <div class="news" use:reveal>{#each feed as n, i (n.gid)}
        <button class="card item" onclick={() => n.url && api('app:openUrl', n.url)}><div class="eyebrow">{n.game}</div><b>{n.title}</b><div class="faint">{date(n.date)}</div></button>{/each}</div>
    {/if}
  {/if}

</div>

<style>
  .herosk { height: 380px; border-radius: 20px; } .loading { display: flex; align-items: center; gap: 10px; color: var(--muted); margin-bottom: 14px; } .spinner { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--line2); border-top-color: var(--accent); animation: spin .9s linear infinite; } @keyframes spin { to { transform: rotate(360deg); } }
  .off { margin-top: 12px; }
  .news { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 14px; }
  .item { text-align: left; padding: 18px 20px; display: grid; gap: 7px; transition: transform .3s var(--spring), border-color .25s, box-shadow .3s; } .item:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--glow) 60%, transparent); box-shadow: 0 20px 50px -24px var(--glow); } .item b { font-size: 15.5px; line-height: 1.3; }
  .empty { padding: 34px; display: grid; gap: 8px; margin-top: 20px; }
  .home { padding:0 4vw 60px; max-width:none; }
  .home.compact { padding-top:78px; }
  .home.compact .sech:first-child { margin-top:0; }
</style>
