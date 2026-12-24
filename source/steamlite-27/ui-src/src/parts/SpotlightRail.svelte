<script>
  import Cover from './Cover.svelte';
  import Icon from './Icon.svelte';
  import { S, openGame, go } from '../lib/state.svelte.js';
  import { smoothHorizontal } from '../lib/actions.js';
  let { games=[], selected=null, onSelect=()=>{} } = $props();
  let rail, left=$state(false), right=$state(true);
  function measure(){ if(!rail)return; left=rail.scrollLeft>2; right=rail.scrollLeft+rail.clientWidth<rail.scrollWidth-2; }
  function move(d){rail?.scrollBy({left:d*rail.clientWidth*.8,behavior:document.documentElement.dataset.performance==='1'?'instant':'smooth'});}
</script>
<section class="recent">
  <header><h2>Recently played</h2><button onclick={()=>go('library')}>See all <Icon name="right" size={14}/></button></header>
  <div class="track">
    <button class="arrow" class:off={!left} aria-label="Scroll recently played left" onclick={()=>move(-1)}><Icon name="back" size={18}/></button>
    <div class="rail home-shelf-track" bind:this={rail} use:smoothHorizontal onscroll={measure}>
      {#each games as g (g.id)}
        <button class="tile" class:chosen={selected===g.id} title={g.name} aria-label={g.name} onclick={()=>onSelect(g.id)} ondblclick={()=>openGame(g.id)}>
          <Cover {g}/>
          {#if S.favorites.includes(g.id)}<span class="star"><Icon name="star" size={15}/></span>{/if}
        </button>
      {/each}
    </div>
    <button class="arrow" class:off={!right} aria-label="Scroll recently played right" onclick={()=>move(1)}><Icon name="right" size={18}/></button>
  </div>
</section>
<style>
 .recent{margin:12px 0 26px}
 header{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
 h2{font-size:14px;font-weight:600;color:#ffffffd9;margin:0}
 header button{display:flex;align-items:center;gap:4px;color:#aaa;font-size:12px;font-weight:600;border:0;background:none;cursor:pointer}
 .track{display:flex;align-items:center;gap:8px}
 .rail{display:flex;gap:16px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0;padding:2px}
 .rail::-webkit-scrollbar{display:none}
 .tile :global(.c img){object-fit:contain}
 .tile{width:112px;height:168px;flex:none;position:relative;border:0;border-radius:12px;overflow:hidden;background:#222;cursor:pointer;transition:transform .4s var(--spring)}
 .tile:hover{transform:scale(1.025)}
 .tile.chosen{box-shadow:inset 0 0 0 1px #ffffff44}
 .star{position:absolute;right:6px;top:6px;color:#ffd46b}
 .arrow{width:32px;height:38px;flex:none;display:grid;place-items:center;background:#ffffff14;color:white;border:0;border-radius:999px;cursor:pointer}
 .arrow.off{visibility:hidden}
</style>