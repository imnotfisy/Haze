<script>
  import { S, api } from '../lib/state.svelte.js';
  import Icon from '../parts/Icon.svelte';
  import { providers } from '../lib/stores.js';
  import StorePicker from '../parts/StorePicker.svelte';
  import StoreLogo from '../parts/StoreLogo.svelte';
  import { fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { still, light } from '../lib/motion.js';
  function motionDuration() {
    return still() ? 0 : light() ? 145 : 410;
  }
  function copyMotion(node, {duration = motionDuration()} = {}) {
    return {duration, easing:cubicOut, css: t => 'opacity:' + t + ';transform:translateY(' + (10 * (1-t)) + 'px);filter:blur(' + (light() ? 0 : 3*(1-t)) + 'px)'};
  }
  let data = $state(null), loading = $state(false), error = $state(''), retry = $state(0);
  let featureIndex = $state(0), sort = $state('featured'), broken = $state({});
  const provider = $derived(providers.find(p => p.id === S.storeProvider) || providers[0]);
  const query = $derived(S.storeQuery.trim());
  const free = $derived(data?.free || []);
  const deals = $derived(data?.deals || []);
  const featured = $derived(query ? [] : [...free, ...deals].slice(0, 8));
  const hero = $derived(featured[featureIndex] || featured[0]);
  const results = $derived.by(() => {
    const rows = [...(query ? data?.results || [] : deals)];
    if (sort === 'discount') rows.sort((a,b) => (b.discount || 0) - (a.discount || 0));
    if (sort === 'name') rows.sort((a,b) => a.name.localeCompare(b.name));
    return rows;
  });
  function change(id) { S.storeProvider = id; S.storeQuery = ''; }
  function open(url) { if (url) api('app:openUrl', url).catch(() => {}); }
  function move(n) { if (featured.length) featureIndex = (featureIndex + n + featured.length) % featured.length; }
  function failImage(id) { broken = {...broken, [id]:true}; }
  let handledRetry = 0;
  $effect(() => {
    const p = S.storeProvider, q = query, attempt = retry;
    const refresh = attempt !== handledRetry;
    handledRetry = attempt;
    let live = true;
    S.storeMatches = []; S.storeBusy = !!q; S.storeFailed = false;
    loading = true; error = '';
    if (!refresh) { data = null; featureIndex = 0; sort = 'featured'; broken = {}; }
    const timer = setTimeout(async () => {
      try {
        const r = await api('store:load', {provider:p, query:q, refresh});
        if (live) {
          if (!r) throw new Error('Empty store response');
          data = r;
          if (refresh) {
            broken = {};
            if (featureIndex >= featured.length) featureIndex = 0;
          }
          if (q) S.storeMatches = [...(r.results || []), ...(r.externalOnly || r.limitedSearch ? [{id:'external',name:'Search full store',url:r.searchUrl}] : [])];
        }
      } catch {
        if (live) {
          error = 'This store could not be reached.';
          S.storeFailed = true;
        }
      }
      finally { if (live) { loading = false; S.storeBusy = false; } }
    }, q && !refresh ? 245 : 0);
    return () => { live = false; clearTimeout(timer); };
  });
  function refresh() { retry++; }
</script>

<div class="store">
  <header class="heading">
    <div><div class="eyebrow">Discover <span>/</span> Stores</div><h1>Store</h1><p>Browse offers across your game stores.</p></div>
    <div class="controls">
      <StorePicker value={S.storeProvider} onchange={change}/>
      <button class="round" title="Refresh store" aria-label="Refresh store" onclick={refresh} disabled={loading}><Icon name="refresh" size={18}/></button>
    </div>
  </header>

  {#if query}
    <div class="querybar"><span>Results for <strong>“{query}”</strong> in {provider.name}</span><button onclick={() => S.storeQuery = ''}>Clear</button></div>
  {/if}
  {#if error && data}
    <div class="notice" role="status">Refresh failed. Showing the previous offers.</div>
  {/if}
  {#if loading && !data}
    <div class="loading" role="status"><span class="spinner"></span> Loading {provider.name}…</div>
  {:else if error && !data}
    <div class="empty"><h2>Store unavailable</h2><p>{error}</p><div class="actions"><button class="primary" onclick={refresh}>Try again</button><button class="secondary" onclick={() => open(provider.home)}>Open {provider.name}</button></div></div>
  {:else if data?.externalOnly}
    <div class="empty external">
      <StoreLogo {provider} large/>
      <h2>{provider.name} Store</h2><p>Continue to the official store to browse its catalogue and offers.</p>
      <div class="actions"><button class="primary" onclick={() => open(query ? data.searchUrl : provider.home)}>Open {query ? 'search results' : 'store'} <Icon name="ext" size={16}/></button></div>
    </div>
  {:else if data}
    {#if hero}
      <section class="feature" aria-label="Featured offer">
        <div class="shade"></div>
        {#each [hero] as slide (slide.id)}
        {#if (slide.heroImage || slide.image) && !broken['hero-' + slide.id]}
          <img transition:fade|global={{duration:motionDuration()}} class="feature-art" src={slide.heroImage || slide.image} alt="" onerror={() => failImage('hero-' + slide.id)} />
        {/if}
        <div class="feature-copy" transition:copyMotion inert={slide.id !== hero.id}>
          <div class="feature-kicker"><StoreLogo {provider}/>{provider.name} <span class="divider">·</span> {free.some(g => g.id === slide.id) ? 'Free promotion' : 'Featured offer'}</div>
          <h2>{slide.name}</h2>
          <div class="feature-actions">
            <button class="primary" onclick={() => open(slide.url)}>View in store <Icon name="ext" size={15}/></button>
            {#if slide.discount > 0}<span class="discount">−{slide.discount}%</span>{/if}
            {#if slide.price}<span class="feature-price">{slide.price}</span>{/if}
          </div>
        </div>
        {/each}
        {#if featured.length > 1}
          <div class="pager">
            <span>{featureIndex + 1} / {featured.length}</span>
            <button aria-label="Previous featured offer" onclick={() => move(-1)}><Icon name="back" size={17}/></button>
            <button class="next" aria-label="Next featured offer" onclick={() => move(1)}><Icon name="back" size={17}/></button>
          </div>
        {/if}
      </section>
    {/if}

    {#if !query && provider.id === 'epic'}
      <section class="collection">
        <div class="section-head"><div><div class="eyebrow">Limited time</div><h2>Free games</h2></div></div>
        {#if free.length}
          <div class="grid">
            {#each free as g, i (g.id)}{@render card(g, true, i)}{/each}
          </div>
        {:else}<p class="notice">{data.freeUnavailable ? 'The free games feed is unavailable.' : 'No active free promotions right now.'}</p>{/if}
      </section>
    {/if}
    <section class="collection">
      <div class="section-head">
        <div><div class="eyebrow">{query ? 'Catalogue' : 'Offers'}</div><h2>{query ? 'Search results' : 'Discounted games'}</h2></div>
        <label class="sort">Sort
          <select bind:value={sort} aria-label="Sort offers">
            <option value="featured">Featured</option><option value="discount">Biggest discount</option><option value="name">Name A–Z</option>
          </select>
        </label>
      </div>
      {#if query && data.limitedSearch}<p class="notice">Showing matching discounts. <button class="text-link" onclick={() => open(data.searchUrl)}>Search the full store <Icon name="ext" size={13}/></button></p>{/if}
      {#if results.length}
        {#key sort + provider.id}<div class="grid">{#each results as g, i (g.id)}{@render card(g, false, i)}{/each}</div>{/key}
      {:else}
        <p class="notice">{data.dealsUnavailable ? 'The discount feed is unavailable.' : 'No matching games found.'}</p>
      {/if}
      {#if data.dealsSource === 'CheapShark'}<p class="attribution">Discount data via CheapShark · US prices</p>{/if}
      {#if data.dealsUnavailable}<button class="secondary" onclick={() => open(provider.home)}>Browse {provider.name}</button>{/if}
    </section>
  {/if}
</div>

{#snippet card(g, isFree, i)}
  <button class="card" style:--order={Math.min(i, 6)} onclick={() => open(g.url)}>
    <span class="art">
      {#if g.image && !broken[g.id]}<img src={g.image} alt="" loading="lazy" decoding="async" onerror={() => failImage(g.id)} />
      {:else}<span class="art-fallback"><Icon name="grid" size={26}/></span>{/if}
      {#if isFree}<span class="badge free">Free</span>
      {:else if g.discount > 0}<span class="badge">−{g.discount}%</span>{/if}
    </span>
    <span class="card-copy"><strong>{g.name}</strong><span>{isFree ? 'Free promotion' : g.price || provider.name}</span></span>
  </button>
{/snippet}

<style>
 .store { padding:88px 4vw 60px; max-width:1600px; margin:0 auto; color:var(--text); }
 .heading, .section-head, .controls, .actions, .feature-actions, .feature-kicker, .pager, .querybar { display:flex; align-items:center; }
 .heading { justify-content:space-between; gap:20px; margin-bottom:26px; }
 .eyebrow { color:var(--muted); font-size:11px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; }
 .eyebrow span { color:var(--faint); margin:0 4px; }
 h1, h2, p { margin:0; }
 h1 { font-size:clamp(34px, 3.4vw, 52px); letter-spacing:-.055em; line-height:1.08; margin:5px 0; }
 .heading p, .empty p { color:var(--muted); font-size:15px; }
 .controls { gap:9px; flex:none; }
 .round, .pager button { display:grid; place-items:center; width:39px; height:39px; border:1px solid var(--line2); border-radius:50%; background:var(--s2); color:var(--text); }
 .feature { position:relative; isolation:isolate; overflow:hidden; min-height:clamp(220px, 27vw, 390px); border-radius:24px; border:1px solid var(--line2); background:linear-gradient(125deg,#29303a,#15171c); }
 .feature-art, .shade { position:absolute; inset:0; width:100%; height:100%; }
 .feature-art { object-fit:cover; object-position:center 40%; z-index:-2; }
 .shade { z-index:-1; background:linear-gradient(90deg,rgba(8,10,14,.94),rgba(8,10,14,.65) 43%,rgba(8,10,14,.05) 85%),linear-gradient(0deg,#090b10a8,transparent 55%); }
 .feature-copy { z-index:2; position:absolute; left:clamp(20px,3vw,44px); bottom:clamp(20px,3vw,44px); max-width:70%; color:#fff; }
 .feature-kicker { gap:8px; font-size:13px; font-weight:650; color:#e1e2e6; }
 .divider { opacity:.65; }
 .feature h2 { font-size:clamp(25px,3.3vw,50px); line-height:1.08; letter-spacing:-.05em; margin:10px 0 16px; }
 .feature h2 { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; overflow-wrap:anywhere; }
 .feature-actions, .actions { gap:10px; flex-wrap:wrap; }
 .primary, .secondary, .querybar button { padding:10px 16px; border-radius:999px; font-weight:700; display:inline-flex; align-items:center; gap:8px; }
 .primary { background:#f2f3f5; color:#111318; }
 .secondary, .querybar button { background:var(--s2); border:1px solid var(--line2); color:var(--text); }
 .discount, .badge { background:#207846; color:#fff; border-radius:7px; font-weight:750; padding:4px 8px; font-size:13px; }
 .feature-price { font-weight:650; }
 .pager { z-index:3; position:absolute; right:17px; bottom:17px; gap:7px; color:#fff; font-size:12px; }
 .pager button { width:32px; height:32px; background:#111a; border-color:#ffffff40; color:white; }
 .next :global(svg) { transform:rotate(180deg); }
 .collection { margin-top:30px; }
 .section-head { justify-content:space-between; gap:12px; margin-bottom:15px; }
 .section-head h2, .empty h2 { font-size:clamp(23px,2vw,30px); letter-spacing:-.045em; margin-top:3px; }
 .sort { display:flex; align-items:center; gap:7px; color:var(--muted); font-size:12px; }
 .sort select { appearance:auto; font-size:13px; border:1px solid var(--line2); background:var(--s2); padding:7px 9px; border-radius:10px; }
 .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(215px,100%),1fr)); gap:14px; }
 .card { display:flex; flex-direction:column; text-align:left; min-width:0; border:1px solid var(--line); border-radius:16px; overflow:hidden; background:var(--s1); color:var(--text); transition:transform .35s cubic-bezier(.2,1.25,.4,1),border-color .2s,background .2s; }
 .card { animation:card-in .34s var(--ease) backwards; animation-delay:calc(var(--order) * 25ms); }
 @keyframes card-in { from { opacity:0; translate:0 9px; } to { opacity:1; translate:0 0; } }
 .card:hover, .card:focus-visible { transform:translateY(-3px); border-color:var(--line2); background:var(--s2); }
 .art { position:relative; display:block; width:100%; aspect-ratio:16/9; overflow:hidden; background:var(--s2); }
 .art img, .art-fallback { width:100%; height:100%; object-fit:cover; }
 .art img { transition:transform .5s cubic-bezier(.2,1,.3,1); }
 .card:hover img { transform:scale(1.04); }
 .art-fallback { display:grid; place-items:center; color:var(--faint); }
 .badge { position:absolute; left:9px; bottom:9px; box-shadow:0 2px 8px #0005; }
 .badge.free { background:#267d72; }
 .card-copy { display:grid; gap:4px; padding:11px 12px 13px; width:100%; }
 .card-copy strong { font-size:15px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
 .card-copy span, .notice, .attribution { color:var(--muted); font-size:13px; }
 .attribution { margin-top:14px; color:var(--faint); font-size:12px; }
 .querybar { justify-content:space-between; gap:12px; margin:0 0 16px; color:var(--muted); }
 .querybar button { padding:6px 12px; }
 .notice { padding:12px 0; }
 .text-link { display:inline-flex; align-items:center; gap:4px; color:var(--text); text-decoration:underline; }
 .empty, .loading { padding:30px; border:1px solid var(--line); border-radius:20px; background:var(--s1); }
 .empty { display:grid; gap:12px; justify-items:start; }
 .loading { animation:sl-enter .21s 95ms var(--ease) backwards; }
 .loading .spinner { width:16px; height:16px; border:2px solid var(--line2); border-top-color:var(--text); border-radius:50%; animation:spin360 .8s linear infinite; }
 .loading { display:flex; gap:12px; align-items:center; color:var(--muted); }
 @media(max-width:650px) {
   .store { padding-top:72px; } .heading { align-items:flex-start; flex-direction:column; }
   .feature { min-height:270px; } .feature-copy { max-width:90%; bottom:53px; left:18px; }
   .pager { right:8px; bottom:8px; } .pager span { display:none; }
   .feature h2 { margin:7px 0 10px; } .section-head { align-items:flex-start; }
 }
</style>
