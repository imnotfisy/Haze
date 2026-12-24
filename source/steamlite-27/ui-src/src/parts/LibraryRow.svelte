<script>
  import { S, openGame, pick, toggleFavorite } from '../lib/state.svelte.js';
  import { played, hours, bytes } from '../lib/util.js';
  import Cover from './Cover.svelte';
  import Icon from './Icon.svelte';
  let { g, onpreview = () => {} } = $props();
  const favorite = $derived(S.favorites.includes(g.id));
  const selected = $derived(S.sel.includes(g.id));
  const source = $derived(g.original ? g.owner : g.epic ? 'Epic' : g.launcherName || (g.nonSteam ? 'Local game' : 'Steam'));
  const last = $derived(g.lastPlayed ? new Date(g.lastPlayed).toLocaleDateString() : '—');
  function activate(e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || S.sel.length) pick(g.id,e);
    else openGame(g.id);
  }
</script>
<div class="row" role="button" tabindex="0" class:selected onkeydown={e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();activate(e)}}} onpointerenter={()=>onpreview(g.id)} onfocus={()=>onpreview(g.id)} onclick={activate}>
  <span class="identity">
    <span class="cover"><Cover {g}/></span>
    <span class="label"><b>{g.name}</b><small>{source}{#if !g.installed && !g.original} <em>Not downloaded</em>{/if}</small></span>
  </span>
  <span class="value">{last}</span>
  <span class="value">{played(g) ? hours(played(g)) : '—'}</span>
  <span class="value">{g.size ? bytes(g.size) : '—'}</span>
  <button class="favorite" class:marked={favorite} aria-label={favorite?'Remove from favorites':'Add to favorites'} onclick={e=>{e.stopPropagation();toggleFavorite(g.id)}}><Icon name="star" size={16}/></button>
</div>
<style>
  .row{width:100%;display:grid;grid-template-columns:minmax(160px,55%) 15% 12% 7% 1fr;align-items:center;text-align:left;padding:8px 12px;min-height:76px;border:0;border-radius:12px;background:transparent;color:#aaa;cursor:pointer}
  .row:hover,.row:focus-visible,.row.selected{background:#ffffff0c;color:#fff}
  .identity{display:flex;align-items:center;gap:14px;min-width:0}
  .cover{position:relative;display:block;width:40px;height:60px;border-radius:5px;overflow:hidden;flex:none;background:#222}
  .label{display:grid;gap:4px;min-width:0}.label b{font-size:14px;color:#e2e2e4;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .label small,.value{font-size:12px;color:#aaa}.label em{font-style:normal;color:#e3b54c;margin-left:5px}
  .value:nth-child(3),.value:nth-child(4){text-align:right;padding-right:14px}
  .favorite{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;justify-self:start;opacity:0;cursor:pointer;color:#eee}
  .favorite.marked,.row:hover .favorite,.row:focus-visible .favorite{opacity:1}.favorite.marked :global(path){fill:currentColor}.favorite:hover{background:#ffffff20}
</style>
