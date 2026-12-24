<script>
  import { S, api, goBack, toggleFavorite } from '../lib/state.svelte.js';
  import { played, hours, bytes } from '../lib/util.js';
  import Cover from './Cover.svelte';
  import Icon from './Icon.svelte';
  import PlayButton from './PlayButton.svelte';
  import GameCollections from './GameCollections.svelte';
  let { g, onInstall } = $props();
  const source = $derived(g.original ? 'Haze Original' : g.epic ? 'Epic Games' : g.launcherName || (g.nonSteam ? 'Local game' : 'Steam'));
  const favorite = $derived(S.favorites.includes(g.id));
  const lastPlayed = $derived(g.lastPlayed ? new Date(g.lastPlayed * 1000).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '');
</script>

<section class="hero" aria-label={g.name}>
  <div class="art" aria-hidden="true"><Cover {g} kind="hero" /></div>
  <div class="shade" aria-hidden="true"></div>
  {#if S.settings.navigationLayout !== 'left'}
    <button class="back" onclick={goBack}><Icon name="back" size={16} /> Back</button>
  {/if}
  <div class="content">
    <div class="source"><span></span>{source}</div>
    <h1>{g.name}</h1>
    <div class="facts">
      <span><Icon name="clock" size={16}/>{hours(played(g))} played</span>
      {#if lastPlayed}<span><Icon name="clock" size={16}/>Last played {lastPlayed}</span>{/if}
      {#if g.size}<span><Icon name="folder" size={16}/>{bytes(g.size)}</span>{/if}
    </div>
    <div class="actions">
      <PlayButton {g} {onInstall}/>
      <button class="secondary" class:favorite aria-pressed={favorite} onclick={()=>toggleFavorite(g.id)}><Icon name="star" size={18}/>{favorite ? 'Favorited' : 'Favorite'}</button>
      <GameCollections id={g.id} labeled/>
      {#if g.installed && (!g.nonSteam || g.epic || g.launcher)}
        <button class="secondary folder" onclick={()=>api('game:openFolder',g.id)} aria-label="Open game folder" title="Open game folder"><Icon name="folder" size={18}/></button>
      {/if}
    </div>
  </div>
</section>

<style>
  .hero { position:relative; isolation:isolate; min-height:clamp(340px, 47vh, 530px); display:flex; align-items:flex-end; overflow:hidden; background:#101216; }
  .art,.shade { position:absolute; inset:0; z-index:-1; pointer-events:none; }
  .art { mask-image:linear-gradient(#000 48%, transparent 100%); }
  .shade { background:linear-gradient(0deg,#101216 0%,#101216d9 18%,#10121635 65%,transparent 100%),linear-gradient(90deg,#101216cb,transparent 78%); }
  .back,.secondary { display:inline-flex; align-items:center; justify-content:center; gap:8px; border:1px solid #ffffff26; border-radius:99px; background:#17191dcc; color:#f1f1f3; font-weight:600; transition:background .2s,transform .3s var(--spring); }
  .back:hover,.secondary:hover { background:#30333a; transform:translateY(-1px); }
  .back { position:absolute; top:78px; left:4vw; height:34px; padding:0 14px 0 10px; font-size:13px; }
  .content { padding:135px 4vw 30px; width:100%; }
  .source { display:flex; align-items:center; gap:8px; font-size:12px; font-weight:650; color:#d3dce7; letter-spacing:.035em; }
  .source span { width:7px; height:7px; border-radius:50%; background:#adbed3; box-shadow:0 0 0 4px #b9d2ef19; }
  h1 { font-size:clamp(34px,5vw,70px); line-height:1.08; letter-spacing:-.05em; margin:10px 0 13px; font-weight:750; color:#fff; overflow-wrap:anywhere; }
  .facts,.facts span,.actions { display:flex; align-items:center; flex-wrap:wrap; }
  .facts { gap:9px; color:#c4c8d1; font-size:13px; }
  .facts span { gap:7px; background:#ffffff0d; border:1px solid #ffffff18; padding:5px 10px; border-radius:99px; }
  .actions { gap:9px; margin-top:20px; }
  .actions :global(.pbtn) { min-width:135px; height:46px; border-radius:99px; }
  .actions :global(.trigger) { width:46px; height:46px; border:1px solid #ffffff26; }
  .actions :global(.trigger.labeled) { width:auto; }
  .secondary { height:46px; padding:0 17px; font-size:14px; }
  .favorite { color:#f2c15c; }
  .folder { width:46px; padding:0; }
  @media(max-width:600px) { .hero { min-height:320px; } .content { padding-top:110px; } .back { top:54px; } .shade { background:linear-gradient(0deg,#101216 0%,#101216ae 55%,#10121633); } }
</style>
