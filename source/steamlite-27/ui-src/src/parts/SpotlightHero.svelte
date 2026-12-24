<script>
  import Cover from './Cover.svelte';
  import Icon from './Icon.svelte';
  import PlayButton from './PlayButton.svelte';
  import GameCollections from './GameCollections.svelte';
  import { S, api, openGame, toggleFavorite, goBack } from '../lib/state.svelte.js';
  import { played, hours, bytes } from '../lib/util.js';
  let { game:g, mode='home', onInstall=()=>{}, onFolder=()=>{}, onCollections=()=>{} } = $props();
  let logoFailed = $state(false);
  $effect(() => { g?.id; logoFailed = false; });
  const logo = $derived(g && !g.nonSteam && /^\d+$/.test(String(g.id)) ? 'https://cdn.cloudflare.steamstatic.com/steam/apps/'+g.id+'/logo.png' : '');
  const source = $derived(g?.original ? g.owner : g?.epic ? 'Epic Games' : g?.launcherName || (g?.nonSteam ? 'Local game' : 'Steam'));
  const favorite = $derived(g && S.favorites.includes(g.id));
  const date = ms => new Date(ms).toLocaleDateString();
</script>
{#if g}
<section class="spot" class:home={mode==='home'} class:library={mode==='library'} class:detail={mode==='game'}>
  <div class="picture" aria-hidden="true"><Cover {g} kind="hero"/></div>
  <div class="veil" aria-hidden="true"></div>
  {#if mode==='game' && S.settings.navigationLayout!=='left'}
    <button class="back" onclick={goBack}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg>Back</button>
  {/if}
  <div class="copy">
    {#if mode!=='home' && logo && !logoFailed}
      <div class="wordmark"><img src={logo} alt={g.name} onerror={()=>logoFailed=true}/></div>
    {:else}
      <div class="wordmark title"><h1>{g.name}</h1></div>
    {/if}
    <div class="meta">
      <b>{source}</b>
      {#if mode==='home'}<i></i><span><Icon name="clock" size={14}/>{hours(played(g))}</span>{/if}
      {#if mode==='library' && played(g)}<span>{hours(played(g))}</span>{/if}
      {#if mode==='home'}<i></i>{/if}<span>{#if mode==='home'}<Icon name="clock" size={14}/>{/if}{g.lastPlayed ? 'Last played '+date(g.lastPlayed) : 'Never played'}</span>
      {#if mode!=='library' && g.size}<i></i><span>{bytes(g.size)}</span>{/if}
    </div>
    <div class="actions">
      <PlayButton {g} {onInstall}/>
      {#if mode==='library'}<button class="action" onclick={()=>openGame(g.id)}>View details</button>{/if}
      <button class="round" class:fav={favorite} aria-label={favorite?'Remove from favorites':'Add to favorites'} onclick={()=>toggleFavorite(g.id)}><Icon name="star" size={18}/></button>
      {#if mode==='home'}<button class="action" onclick={()=>openGame(g.id)}><Icon name="info" size={18}/>Details</button>{/if}
      {#if mode==='game'}<GameCollections id={g.id}/>{/if}
    </div>
  </div>
</section>
{/if}
<style>
 .spot{position:relative;isolation:isolate;color:#fff;background:#08080a; margin-inline:-4vw; }
 .home,.detail{height:62vh;min-height:400px;max-height:690px}
 .library{height:clamp(320px,48.65vh,560px)}
 .picture,.veil{position:absolute;inset:0;pointer-events:none;z-index:-1}
 .picture{opacity:.55;overflow:hidden}
 .library .picture{height:78vh;mask-image:linear-gradient(#000 10%,transparent 80%)}
 .veil{background:linear-gradient(0deg,var(--bg,#141618),transparent 52%),linear-gradient(90deg,#090a0ddd,transparent 78%)}
 .library .veil{inset:0 0 auto;height:78vh;background:linear-gradient(0deg,#09090b,transparent 75%),linear-gradient(90deg,#08080a99,transparent 80%)}
 .detail .picture{mask-image:linear-gradient(#000 65%,transparent 100%)}
 .detail .veil{background:linear-gradient(0deg,#09090b,transparent 55%),linear-gradient(90deg,#090a0daa,transparent 80%)}
 .copy{position:absolute;left:4vw;right:4vw;bottom:40px;display:flex;flex-direction:column;align-items:flex-start}
 .library .copy{bottom:32px}
 .wordmark{height:96px;display:flex;align-items:flex-end;margin-bottom:16px;max-width:100%}
 .wordmark img{max-height:96px;max-width:min(380px,80vw);object-fit:contain;object-position:left bottom}
 .detail .wordmark,.detail .wordmark img{max-height:118px;height:118px}
 .home .title{align-items:center}
 .detail .wordmark{margin-bottom:24px}
 .title h1{font-size:clamp(2.4rem,4vw,4rem);line-height:1.15;font-weight:800;letter-spacing:-.04em;margin:0}
 .meta,.meta span,.actions,.action,.back{display:flex;align-items:center}
 .meta{gap:16px;font-size:13px;color:#c9c9ce;min-height:20px;flex-wrap:wrap}
 .meta b{color:white;font-weight:600}.meta span{gap:6px}.meta i{width:4px;height:4px;border-radius:50%;background:#777}
 .actions{gap:12px;margin-top:24px}
 .library .actions{margin-top:20px}
 .actions :global(.pbtn){height:48px;min-width:128px;border-radius:999px}
 .round,.action,.back{border:0;color:#fff;background:#08090bbd;border-radius:999px;cursor:pointer;transition:background .22s,transform .38s var(--spring)}
 .round:hover,.action:hover,.back:hover{background:#ffffff25;transform:scale(1.035)}
 .round{display:grid;place-items:center;width:48px;height:48px}
 .round.fav{color:#f5c453}
 .action{height:48px;min-width:128px;justify-content:center;padding:0 20px;gap:8px;font-size:15px;font-weight:600}
 .back{position:absolute;left:4vw;top:80px;height:36px;padding:0 16px 0 12px;gap:8px;font-size:14px;font-weight:600}
</style>
