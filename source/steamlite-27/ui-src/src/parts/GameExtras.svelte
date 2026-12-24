<script>
  import { smoothHorizontal } from '../lib/actions.js';
  import { onMount, tick } from 'svelte';
  import { api, toast } from '../lib/state.svelte.js';
  import { still, light } from '../lib/motion.js';
  import Icon from './Icon.svelte';
  import ZoomImage from './ZoomImage.svelte';
  let { id, name, installed, launchOptions = true, previews = null, onlaunch = () => {} } = $props();
  let opened = $state(false), loaded = $state(false);
  const label = previews ? 'Store previews' : 'Screenshots';
  let folder = $state(''), changing = $state(false), generation = $state(0);
  let shots = $state.raw([]), config = $state.raw(null), saving = $state(false);
  let strip = $state(), dialog = $state(), selected = $state(-1);
  let closing = false, entrance;
  let offset = $state(0), limit = $state(0), fraction = $state(1);
  const date = new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'});
  const recent = $derived(shots.slice(0,10));
  const queue = new Set();
  let observer, busy = 0;
  // Keep only nearby thumbnails in the DOM. Limit concurrent IPC reads and
  // drop queued requests immediately when a tile scrolls out of view.
  function pump() {
    while (busy < 2 && queue.size) {
      const img = queue.values().next().value;
      queue.delete(img);
      const request = img.request = {};
      busy++;
      api('game:screenshotImage',{id,file:img.dataset.file,extra:img.dataset.extra === 'true',full:img.dataset.full === 'true'})
        .then(src => {
          if (img.request !== request) return;
          if (src) img.src = src;
          else img.alt = 'Capture unavailable';
        }).catch(() => { img.alt = 'Capture unavailable'; })
        .finally(() => { busy--; pump(); });
    }
  }
  function unload(img) {
    queue.delete(img);
    img.request = null;
    img.removeAttribute('src');
  }
  function load(img) {
    if (previews) {
      img.loading = 'lazy';
      img.src = img.dataset.file;
      return;
    }
    observer.observe(img);
    return {destroy() { observer.unobserve(img); unload(img); }};
  }
  onMount(() => {
    if (previews) {
      shots = previews.map(file => ({file}));
      loaded = true;
      return;
    }
    observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!target.isConnected) continue;
        if (isIntersecting) queue.add(target);
        else unload(target);
      }
      pump();
    },{rootMargin:'120px'});
    refresh();
    if (installed && launchOptions) api('game:config',id).then(c => config = c).catch(() => {});
    return () => { observer.disconnect(); queue.clear(); };
  });
  async function refresh() {
    try {
      const data = await api('game:screenshots',id);
      shots = data?.entries || [];
      folder = data?.folder || '';
      offset = limit = 0;
      generation++;
    } catch { toast('Could not read screenshots.', 'bad'); }
    finally { loaded = true; }
  }
  async function chooseFolder(remove = false) {
    changing = true;
    try {
      if (await api('game:screenshotFolder',{id, remove})) await refresh();
    } catch { toast('Could not update the screenshot folder.', 'bad'); }
    finally { changing = false; }
  }
  async function configure(direct) {
    if (saving) return;
    saving = true;
    try {
      const exePath = direct ? await api('dialog:exe') : '';
      if (direct && !exePath) return;
      const next = {...config, exePath};
      if (!await api('game:saveConfig',{...next, id})) throw Error();
      config = next;
      toast(direct ? 'Play will start the selected file.' : 'Play will launch through Steam.');
    } catch { toast('Could not save launch options.', 'bad'); }
    finally { saving = false; }
  }
  function measure(node) {
    const resize = new ResizeObserver(() => {
      limit = node.scrollWidth - node.clientWidth;
      fraction = node.clientWidth / (node.scrollWidth || 1);
    });
    resize.observe(node);
    const motion = smoothHorizontal(node);
    return {destroy() { resize.disconnect(); motion.destroy(); }};
  }
  async function show(index = -1) {
    const anchor = document.activeElement?.getBoundingClientRect();
    opened = true;
    selected = index;
    await tick();
    if (dialog && !dialog.open) {
      dialog.showModal();
      if (!still()) {
        const rect = dialog.getBoundingClientRect();
        const dx = anchor ? Math.max(-28,Math.min(28,anchor.left+anchor.width/2-rect.left-rect.width/2)) : 0;
        const dy = anchor ? Math.max(-24,Math.min(24,anchor.top+anchor.height/2-rect.top-rect.height/2)) : 12;
        entrance = dialog.animate([
          {opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.97)',filter:light()?'none':'blur(3px)'},
          {opacity:1,transform:'none',filter:'none'}
        ], {duration:light()?190:380,easing:'cubic-bezier(.22,.85,.28,1.03)'});
      }
    }
  }
  function closeGallery() {
    if (!dialog?.open || closing) return;
    closing = true;
    entrance?.cancel();
    if (still()) { dialog.close(); return; }
    dialog.classList.add('closing');
    entrance = dialog.animate([
      {opacity:1,transform:'none',filter:'none'},
      {opacity:0,transform:'translateY(10px) scale(.98)',filter:light()?'none':'blur(2px)'}
    ], {duration:light()?140:230,easing:'cubic-bezier(.4,0,.7,1)',fill:'forwards'});
    entrance.finished.catch(() => {}).then(() => { if (dialog?.open) dialog.close(); });
  }
  function keys(e) {
    if (!dialog?.open || selected < 0) return;
    if (e.key === 'ArrowRight') selected = Math.min(shots.length-1, selected+1);
    if (e.key === 'ArrowLeft') selected = Math.max(0, selected-1);
  }
</script>

<svelte:window onkeydown={keys}/>
{#if loaded}
  <section class="captures">
    <h2><button class="all-shots" onclick={() => show()}>{label} <Icon name="right" size={18}/></button></h2>
    {#if !shots.length}
      <p>No local screenshots for this game yet.</p>
    {:else}
    {#key generation}
    <div class="strip" bind:this={strip} use:measure onscroll={() => offset = strip.scrollLeft}>
      {#each recent as shot,i (generation + ':' + !!shot.extra + ':' + shot.file)}
        <button class="tile" onclick={() => show(i)} title={shot.time ? date.format(shot.time) : undefined}>
          <img use:load data-extra={!!shot.extra} data-file={shot.file} alt={'Screenshot ' + (i+1)} decoding="async" />
        </button>
      {/each}
    </div>
    {/key}
    {#if limit > 0}
      <input class="scrollbar" type="range" min="0" max={limit} step="1" value={offset} aria-label="Scroll screenshots"
        style:--thumb={Math.max(8, fraction*100)+'%'} oninput={e => strip?.__seekHorizontal(e.currentTarget.valueAsNumber)}/>
    {/if}
    {/if}
    {#if opened}
    <dialog bind:this={dialog} aria-label={label + ' for ' + name}
      oncancel={e => { e.preventDefault(); closeGallery(); }}
      onclose={() => { entrance?.cancel(); closing = false; selected = -1; opened = false; }}>
      <header>
        {#if selected >= 0}<button class="circle" aria-label="All screenshots" onclick={() => show()}><Icon name="back" size={18}/></button>{/if}
        <div><strong>{name}</strong><p>{selected < 0 ? shots.length + (previews ? ' previews' : ' screenshots') : (previews ? '' : date.format(shots[selected].time) + '  /  ') + (selected+1) + ' of ' + shots.length}</p></div>
        <button class="circle close" aria-label="Close screenshots" onclick={closeGallery}><Icon name="x" size={18}/></button>
      </header>
      {#if !previews && selected < 0}
        <div class="sources">
          <button class="btn sm" disabled={changing} onclick={() => chooseFolder()}><Icon name="folder" size={16}/>{folder ? 'Change folder' : 'Add folder'}</button>
          {#if folder}
            <p>{folder}</p>
            <button class="btn sm" disabled={changing} onclick={() => chooseFolder(true)}>Unlink folder</button>
          {/if}
        </div>
      {/if}
      {#if !shots.length}
        <p>Choose a folder containing this game’s screenshots. Images stay on this computer.</p>
      {:else if selected < 0}
        <div class="gallery">
          {#each shots as shot,i (generation + ':' + !!shot.extra + ':' + shot.file)}
            <button class="tile" onclick={() => show(i)} title={shot.time ? date.format(shot.time) : undefined}>
              <img use:load data-extra={!!shot.extra} data-file={shot.file} alt={'Screenshot ' + (i+1)} decoding="async"/>
            </button>
          {/each}
        </div>
      {:else}
        <div class="viewer">
          <button class="circle" disabled={!selected} aria-label="Previous screenshot" onclick={() => selected--}><Icon name="back" size={20}/></button>
          {#key selected}<ZoomImage file={shots[selected].file} extra={!!shots[selected].extra}
            label={(previews ? 'Preview ' : 'Screenshot ') + (selected+1)} loadImage={load}/>{/key}
          <button class="circle" disabled={selected === shots.length-1} aria-label="Next screenshot" onclick={() => selected++}><Icon name="right" size={20}/></button>
        </div>
      {/if}
    </dialog>
    {/if}
  </section>
{/if}
{#if config}
  <details class="launch" ontoggle={e=>onlaunch(e.currentTarget.open)}>
    <summary>Launch options <span>{config.exePath ? 'Direct' : 'Steam'}</span></summary>
    <p>Choose the game’s .exe to start it directly with Play. Some games still require Steam or open it automatically.</p>
    {#if config.exePath}<p class="path">{config.exePath}</p>{/if}
    <button class="btn sm" disabled={saving} onclick={() => configure(true)}>{config.exePath ? 'Change executable' : 'Choose executable'}</button>
    {#if config.exePath}<button class="btn sm" disabled={saving} onclick={() => configure(false)}>Use Steam</button>{/if}
  </details>
{/if}

<style>
  .captures { min-width:0; margin-block:8px; }
  .all-shots, header { display:flex; gap:8px; align-items:center; color:var(--text); }
  .all-shots, summary { font-size:18px; font-weight:650; cursor:pointer; }
  .all-shots { margin-bottom:12px; transition:gap .35s var(--spring); }
  .all-shots:hover { gap:14px; }
  .strip { display:flex; gap:12px; overflow-x:auto; scrollbar-width:none; overscroll-behavior-inline:contain; }
  .strip .tile { flex:0 0 min(75%,288px); }
  .tile { display:block; background:#232529; border-radius:13px; aspect-ratio:16/9; overflow:hidden; }
  .tile img { display:block; object-fit:cover; width:100%; height:100%; transition:transform .5s var(--ease); }
  .tile:hover img { transform:scale(1.045); }
  .scrollbar { display:block; width:100%; appearance:none; padding:0; height:22px; margin:3px 0; border:0; background:transparent; cursor:grab; }
  .scrollbar::-webkit-slider-runnable-track { height:6px; border-radius:8px; background:#ffffff18; }
  .scrollbar::-webkit-slider-thumb { appearance:none; width:var(--thumb); height:6px; background:#989ba3; border-radius:8px; transition:background .25s; }
  .scrollbar:hover::-webkit-slider-thumb { background:white; }
  dialog { width:min(92vw,1350px); height:86vh; margin:auto; padding:22px; border-radius:24px; color:#fff; background:#151619; border:1px solid #ffffff20; overflow:hidden; }
  dialog[open] { display:flex; flex-direction:column; }
  dialog::backdrop { background:#000b; animation:backdrop-in .3s var(--ease) both; }
  dialog.closing::backdrop { animation:backdrop-out .23s var(--ease) both; }
  @keyframes backdrop-in { from { opacity:0; } to { opacity:1; } }
  @keyframes backdrop-out { from { opacity:1; } to { opacity:0; } }
  header { padding-bottom:18px; gap:14px; }
  strong { font-size:20px; }
  p, summary span { font-size:13px; color:#b0b4be; }
  .circle { flex:none; display:grid; place-items:center; width:38px; height:38px; border-radius:50%; background:#ffffff12; }
  .circle:hover { background:#ffffff26; }
  .close { margin-left:auto; }
  .sources { display:flex; flex-wrap:wrap; gap:12px; align-items:center; margin:0 0 18px; }
  .sources p { max-width:45%; text-overflow:ellipsis; white-space:nowrap; overflow:hidden; }
  .gallery { display:grid; min-height:0; align-content:start; grid-auto-rows:max-content; grid-template-columns:repeat(auto-fill,minmax(205px,1fr)); overflow:auto; gap:12px; padding:3px; overscroll-behavior:contain; }
  .viewer { min-height:0; flex:1; display:flex; align-items:center; gap:12px; }
  .viewer, .gallery { animation:sl-focus .26s var(--ease); }
  .launch { margin:18px 0; }
  summary span { margin-left:10px; }
  .launch p { margin:10px 0 14px; line-height:1.55; }
  .path { overflow-wrap:anywhere; }
  .launch button { margin:0 6px 6px 0; }
</style>
