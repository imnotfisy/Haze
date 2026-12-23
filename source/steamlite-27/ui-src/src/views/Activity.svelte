<script>
  import { tick } from 'svelte';
  import { S, A, openWeekly } from '../lib/state.svelte.js';
  import PlayActivity from '../parts/PlayActivity.svelte';
  import Icon from '../parts/Icon.svelte';
  let selected = $state(''), open = $state(false), picker = $state(), trigger = $state();
  const profile = $derived(A.profiles.find(p => p.steamId === selected) ||
    A.profiles.find(p => p.steamId === S.steamId));
  const owner = $derived(profile?.steamId || S.steamId);
  const hidden = $derived(new Set(S.hidden));
  const games = $derived(S.games.filter(g => !hidden.has(g.id)));
  const favorites = $derived(games.filter(g => S.favorites.includes(g.id)).length);
  const installed = $derived(games.filter(g => g.installed).length);
  $effect(() => { S.steamId; selected = ''; open = false; });
  function close() { open = false; trigger?.focus({preventScroll:true}); }
  async function keys(e) {
    if (!picker?.contains(e.target)) return;
    if (e.key === 'Escape' && open) { e.preventDefault(); close(); return; }
    if (!['ArrowUp','ArrowDown','Home','End'].includes(e.key)) return;
    e.preventDefault();
    open = true;
    await tick();
    const options = [...picker.querySelectorAll('[role=option]')];
    if (!options.length) return;
    const i = options.indexOf(e.target);
    const next = e.key==='Home' ? 0 : e.key==='End' ? options.length-1 :
      i < 0 ? options.findIndex(b=>b.ariaSelected==='true') : (i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length;
    options[Math.max(0,next)].focus();
  }
</script>
<svelte:window onkeydown={keys} onpointerdown={e=>{ if (open && !picker?.contains(e.target)) open=false; }}
  onfocusin={e=>{ if (open && !picker?.contains(e.target)) open=false; }} onblur={()=>open=false}/>

{#snippet avatar(p)}
  <span class="avatar">{#if p.avatar}<img src={p.avatar} alt=""/>{:else}{(p.name || '?')[0].toUpperCase()}{/if}</span>
{/snippet}
<div class="page">
  <div class="phead">
    <h1 class="title">Activity</h1>
    <button class="weekly" onclick={()=>openWeekly(owner)}>Weekly Wrapped <Icon name="right" size={14}/></button>
    {#if profile}
      <div class="picker" bind:this={picker}>
        <button class="trigger" bind:this={trigger} aria-label={'View activity for '+profile.name}
          aria-haspopup="listbox" aria-expanded={open} onclick={()=>open=!open}>
          {@render avatar(profile)}<b>{profile.name || owner}</b><span class="arrow" class:up={open}><Icon name="down" size={17}/></span>
        </button>
        {#if open}
          <div class="options" role="listbox" aria-label="View account activity">
            {#each A.profiles as p (p.steamId)}
              <button role="option" aria-selected={p.steamId===owner} onclick={()=>{ selected=p.steamId; close(); }}>
                {@render avatar(p)}
                <span class="identity"><b>{p.name || p.steamId}</b><small>{p.steamId===S.steamId?'Signed in':p.steamId}</small></span>
                {#if owner===p.steamId}<Icon name="check" size={16}/>{/if}
              </button>
            {/each}
          </div>
        {/if}
      </div>
    {/if}
  </div>
  {#key owner}<PlayActivity {owner} {games} {favorites} {installed}/>{/key}
</div>
<style>
  .phead { display:flex; align-items:center; gap:16px; flex-wrap:wrap; }
  h1 { margin-right:auto; }
  button,.avatar,.arrow { display:flex; align-items:center; }
  button { gap:10px; font-size:13px; color:var(--text); font-weight:600; }
  .weekly { gap:4px; color:var(--muted); }
  .weekly:hover { color:var(--text); }
  .picker { position:relative; }
  .avatar { width:28px; height:28px; justify-content:center; background:#373941; border-radius:50%; overflow:hidden; flex:none; }
  img { width:100%; height:100%; object-fit:cover; }
  .trigger,.options { border:1px solid var(--line2); background:#1c1d21; }
  .trigger { padding:5px 12px 5px 6px; border-radius:30px; max-width:230px; transition:background .2s; }
  .arrow { color:var(--muted); transition:transform .32s var(--spring); }
  .up { transform:rotate(180deg); }
  .options { position:absolute; right:0; top:calc(100% + 7px); width:260px; max-height:min(50vh,330px); overflow:auto; padding:6px; border-radius:20px; box-shadow:var(--shadow-lg); transform-origin:top right; animation:reveal .22s var(--ease); }
  .options button { text-align:left; width:100%; padding:9px 10px; border-radius:14px; }
  .options [aria-selected=true] { background:#ffffff12; }
  .picker button:hover { background:#303238; }
  .identity { flex:1; min-width:0; }
  b { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  small { font-size:11px; color:var(--muted); }
  @keyframes reveal { from { opacity:0; transform:translateY(-4px) scale(.97); } }
</style>
