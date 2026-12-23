<script>
  import { tick } from 'svelte';
  import { S, go, openGame, api } from '../lib/state.svelte.js';
  import Icon from './Icon.svelte';
  let { open = false, onclose = () => {}, onopen = () => {} } = $props();
  const store = $derived(S.view === 'store');
  let query = $state(''), selected = $state(0), field = $state(null), box = $state(null);
  const remote = $derived(S.storeMatches);
  const pages = [['home','Home'],['library','Library'],['store','Store'],['news','News'],['downloads','Downloads'],['profile','Profile'],['settings','Settings']];
  const normal = v => String(v || '').toLowerCase().trim();
  const results = $derived.by(() => {
    const q = normal(query);
    if (store) return remote.map(g => ({...g, label:g.name, kind:'Store'}));
    const games = [];
    if (!q) return games;
    const hidden = new Set(S.hidden);
    for (const g of S.games) {
      if (!hidden.has(String(g.id)) && normal(g.name).includes(q)) games.push({id:g.id,label:g.name,kind:'Game'});
      if (games.length === 12) break;
    }
    const links = pages.filter(([,n]) => !q || normal(n).includes(q)).map(([id,label]) => ({id,label,kind:'Page'}));
    const collections = q ? Object.keys(S.collections || {}).filter(n => normal(n).includes(q)).slice(0,6).map(n => ({id:n,label:n,kind:'Collection'})) : [];
    return [...games,...links,...collections].slice(0,16);
  });
  $effect(() => {
    if (!open) return;
    const el = field;
    if (el) tick().then(() => el.focus());
  });
  $effect(() => {
    if (!open) { query = ''; selected = 0; return; }
    if (store) query = S.storeQuery;
  });
  // The Store page owns the single debounced lookup for both result surfaces.
  $effect(() => {
    if (!open) return;
    const outside = e => { if (!box?.contains(e.target)) onclose(); };
    window.addEventListener('pointerdown', outside, true);
    return () => window.removeEventListener('pointerdown', outside, true);
  });
  function choose(r) {
    if (!r) return;
    onclose();
    if (r.kind === 'Store') api('app:openUrl', r.url).catch(() => {});
    else if (r.kind === 'Game') openGame(r.id);
    else if (r.kind === 'Collection') { S.ui = {...S.ui, filter:'c:' + r.id}; S.librarySession = {activeCollection:r.id}; S.collectionRequest++; go('library'); }
    else go(r.id);
  }
  function key(e) {
    if (e.isComposing) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onclose(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); selected = Math.max(0, Math.min(results.length - 1, selected + (e.key === 'ArrowDown' ? 1 : -1)));
      tick().then(() => document.getElementById('sl-search-' + selected)?.scrollIntoView({block:'nearest'}));
    } else if (e.key === 'Enter' && query.trim()) { e.preventDefault(); choose(results[selected]); }
  }
</script>

<div class="search" class:expanded={open} bind:this={box} role="search">
  {#if open}
    <div class="field" onclick={() => field?.focus()} role="presentation">
      <span class="search-icon" aria-hidden="true"><Icon name="search" size={18} /></span>
      <input bind:this={field} bind:value={query} autocomplete="off" autocapitalize="off" spellcheck="false"
        oninput={e => { selected = 0; if (store) S.storeQuery = e.currentTarget.value; }} onkeydown={key}
        placeholder={store ? 'Search this store' : 'Search Haze'}
        aria-label={store ? 'Search this store' : 'Search games and pages'} />
      {#if query}<button class="clear" aria-label="Clear search" onclick={(e) => { e.stopPropagation(); query = ''; if (store) S.storeQuery = ''; selected = 0; field?.focus(); }}><Icon name="x" size={15} /></button>{/if}
    </div>
  {:else}
    <button class="collapsed" aria-label="Search Haze" aria-expanded="false" title="Search (Ctrl+K)" onclick={onopen}><Icon name="search" size={18} /></button>
  {/if}
  {#if open && query.trim()}
    <div class="results">
      <div class="caption">Results</div>
      {#each results as r, i (r.kind + r.id)}
        <button id={'sl-search-' + i} class:active={i === selected} onclick={() => choose(r)} onpointermove={() => selected = i}>
          <span>{r.label}</span><small>{r.kind}</small>
        </button>
      {:else}<p>{store && S.storeBusy ? 'Searching…' : store && S.storeFailed ? 'Store search is unavailable.' : 'No matches found.'}</p>{/each}
      <footer>↑ ↓ <span>Navigate</span> <span>Enter to open</span></footer>
    </div>
  {/if}
</div>

<style>
 .search { position:relative; flex:none; width:38px; height:38px; transition:width .42s cubic-bezier(.2,1.15,.4,1); }
 .search.expanded { width:clamp(202px, 23vw, 310px); }
 .collapsed { display:grid; place-items:center start; padding-left:9px; width:100%; transition:background .2s,border-color .2s; height:38px; border-radius:999px; border:1px solid #ffffff30; background:#111316; color:#ddd; }
 .collapsed:hover { background:#25282d; border-color:#ffffff55; }
 .field { height:38px; display:flex; align-items:center; width:100%; border-radius:999px; background:#111316; border:1px solid #ffffff30; color:#ddd; overflow:hidden; transition:border-color .2s; }
 .expanded .field, .field:hover { border-color:#ffffff40; }
 .expanded .field:focus-within { border-color:#ffffff55; }
 .search-icon, .clear { display:grid; place-items:center; flex:none; color:#ddd; }
 .search-icon { width:38px; height:36px; border-radius:50%; }
 .clear { width:28px; height:28px; margin-right:5px; border-radius:50%; color:#aaa; }
 .clear:hover { background:#ffffff18; color:white; }
 .search .field input { height:100%; appearance:none; min-width:0; width:100%; flex:1; border:0 !important; outline:none !important; box-shadow:none !important; background:transparent !important; color:var(--text); font:inherit; font-size:14px; padding:0 8px 0 0; animation:show .3s ease-out both; }
 input::placeholder { color:#a6a8af; opacity:1; }
 .results { position:absolute; overscroll-behavior:contain; right:0; top:46px; width:max(100%, 260px); max-width:calc(100vw - 24px); max-height:min(55vh,440px); overflow:auto; padding:7px; border-radius:17px; background:var(--bg-raise); border:1px solid var(--line2); box-shadow:var(--shadow-lg); color:var(--text); transform-origin:top right; animation:drop .32s cubic-bezier(.2,1.15,.4,1) both; }
 .caption, footer, p { color:var(--muted); font-size:12px; padding:8px 10px; margin:0; }
 .caption { font-weight:650; }
 .results button { width:100%; display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px; border-radius:10px; text-align:left; transition:background .18s; }
 .results button span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
 .results button.active { background:var(--s3); }
 small { color:var(--muted); font-size:11px; flex:none; }
 footer { display:flex; gap:8px; border-top:1px solid var(--line); margin-top:5px; }
 @keyframes show { from { opacity:0; filter:blur(3px); } to { opacity:1; filter:none; } }
 @keyframes drop { from { opacity:0; transform:translateY(-5px) scale(.97); filter:blur(3px); } to { opacity:1; transform:none; filter:none; } }
 @media(max-width:700px) { .search.expanded { width:clamp(130px, 29vw, 210px); } }
</style>
