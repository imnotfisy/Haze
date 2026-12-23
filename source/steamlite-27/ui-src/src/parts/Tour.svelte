<script>
  import { onMount, tick, untrack } from 'svelte';
  import { S, api, applySettings, remember } from '../lib/state.svelte.js';
  import Icon from './Icon.svelte';

  const stops = [
    ['home', 'Home', 'Make it yours', 'Try the top bar or the left sidebar. Your games and shortcuts stay in place whichever you choose.'],
    ['library', 'Library', 'Find your next game', 'Open a cover to play or install a game. Press Ctrl + K from anywhere to search your library.'],
    ['store', 'Store', 'Compare storefronts', 'Choose a store to browse its deals. Search here to find games in that store instead of your library.'],
    ['news', 'News', 'Catch up on releases', 'Open a story to read the full announcement. The bell also keeps your notifications and weekly recap together.'],
    ['downloads', 'Downloads', 'Keep track of downloads', 'Check download progress here. You can change your layout or replay this tour in Settings under Appearance.']
  ];
  const original = untrack(() => ({layout:S.settings.navigationLayout || 'top', view:S.view}));
  let dialog, primary;
  let step = $state(-1), saving = $state(false), error = $state(''), finished = false;
  let spot = $state('');
  const stop = $derived(stops[step]);
  const layout = $derived(S.settings.navigationLayout || 'top');

  function locate() {
    const button = document.querySelector('nav[aria-label="Main navigation"] [aria-current="page"]');
    if (!button) { spot = ''; return; }
    const r = button.getBoundingClientRect();
    spot = 'left:'+(r.left-4)+'px;top:'+(r.top-4)+'px;width:'+(r.width+8)+'px;height:'+(r.height+8)+'px';
  }
  async function preview(value) {
    S.settings.navigationLayout = value;
    applySettings();
    await tick();
    locate();
  }
  async function visit(index) {
    if (saving) return;
    error = '';
    step = index;
    S.view = stops[index]?.[0] || original.view;
    await tick();
    locate();
    primary?.focus({preventScroll:true});
  }
  async function close(save) {
    if (saving) return;
    saving = true;
    if (save && layout !== original.layout) {
      try { await api('settings:set', {navigationLayout:layout}); }
      catch { saving = false; error = 'Could not save the layout. Try again or skip to keep your previous layout.'; return; }
    }
    if (!save) preview(original.layout);
    finished = true;
    S.view = original.view;
    remember({ welcome:'27.1' });
    dialog.close();
    S.tour = false;
  }
  function keys(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(false); }
    if (e.key === 'ArrowLeft' && step >= 0) visit(step-1);
    if (e.key === 'ArrowRight' && step < stops.length-1) visit(step+1);
  }
  onMount(() => {
    dialog.showModal();
    primary.focus();
    const resize = new ResizeObserver(locate);
    const nav = document.querySelector('nav[aria-label="Main navigation"]');
    if (nav) resize.observe(nav);
    window.addEventListener('resize', locate);
    return () => {
      resize.disconnect();
      window.removeEventListener('resize', locate);
      if (!finished) { S.view = original.view; preview(original.layout); }
    };
  });
</script>

<dialog bind:this={dialog} role="dialog" aria-labelledby="tour-title" onkeydown={keys} oncancel={e=>{e.preventDefault();close(false)}} class:intro={!stop}>
  {#if !stop}
    <div class="opening">
      <div class="orbit"><i></i><i></i><i></i><img src="/icon.png" alt="" /></div>
      <div class="edition">Haze &nbsp; / &nbsp; 27.1</div>
      <h1 id="tour-title"><span>New year?</span> <span>New me</span></h1>
      <div class="actions">
        <button class="primary" bind:this={primary} onclick={()=>visit(0)}>Show me around <Icon name="back" size={16}/></button>
        <button onclick={()=>close(false)}>Skip tour</button>
      </div>
    </div>
  {:else}
    {#if spot}<div class="spot" style={spot}></div>{/if}
    <section>
      <header>
        <div class="steps">
          {#each stops as item,i}
            <button aria-label={'Tour step ' + (i+1) + ', ' + item[1]} aria-current={i===step?'step':undefined} onclick={()=>visit(i)}></button>
          {/each}
        </div>
        <button class="skip" onclick={()=>close(false)}>Skip tour</button>
      </header>
      {#key step}
        <div class="copy" aria-live="polite">
          <small>0{step+1} &nbsp; / &nbsp; {stop[1]}</small>
          <h2 id="tour-title">{stop[2]}</h2>
          <p>{stop[3]}</p>
        </div>
      {/key}
      {#if step===0}
        <div class="choice">
          {#each ['top','left'] as value}
            <button aria-pressed={layout===value} onclick={()=>preview(value)}>
              <span class="mini" class:side={value==='left'}></span>{value==='top'?'Top bar':'Left sidebar'}
              {#if layout===value}<Icon name="check" size={16}/>{/if}
            </button>
          {/each}
        </div>
      {/if}
      {#if error}<p role="alert">{error}</p>{/if}
      <footer>
        <button onclick={()=>visit(step-1)}><Icon name="back" size={15}/> Back</button>
        <button class="primary" bind:this={primary} disabled={saving} onclick={()=>step===stops.length-1?close(true):visit(step+1)}>
          {step===stops.length-1?'Finish setup':'Next'} <Icon name="back" size={16}/>
        </button>
      </footer>
    </section>
  {/if}
</dialog>

<style>
  dialog { position:fixed; inset:0; margin:0; width:100%; height:100%; max-width:none; max-height:none; border:none; padding:0; background:transparent; color:#fafafa; font:inherit; }
  dialog[open] { display:grid; place-items:end center; padding:12px 14px clamp(12px,5vh,55px); }
  dialog::backdrop { background:#03050a59; }
  dialog.intro { place-items:center; background:radial-gradient(ellipse at 50% 30%,#243250 0%,#101421 38%,#08090d 76%); }
  .opening { text-align:center; isolation:isolate; }
  .orbit { position:relative; width:clamp(52px,11vh,92px); aspect-ratio:1; margin:0 auto 30px; }
  .orbit img { width:100%; border-radius:50%; animation:arrive .85s cubic-bezier(.17,1.35,.35,1) both; box-shadow:0 12px 44px #07091d80; }
  i { position:absolute; inset:-45%; border:1px solid #a5c6ff38; border-radius:50%; z-index:-1; animation:ripple 2s ease-out both; }
  i:nth-child(2) { animation-delay:.15s; inset:-115%; }
  i:nth-child(3) { animation-delay:.3s; inset:-210%; }
  .edition,small { font-weight:700; text-transform:uppercase; font-size:11px; letter-spacing:.16em; color:#a9c5ff; }
  .edition { animation:up .6s .16s both; }
  h1 { font-size:clamp(38px,min(8vw,11vh),92px); margin:14px 0 32px; line-height:1.1; letter-spacing:-.065em; font-weight:780; }
  h1 span { display:inline-block; animation:up .75s .28s both; }
  h1 span+span { animation-delay:.66s; background:linear-gradient(110deg,#fff,#9ec7ff 50%,#bfadff); background-clip:text; color:transparent; padding-right:.08em; }
  .actions,footer,header,.steps,.choice,button { display:flex; align-items:center; gap:10px; }
  .actions { justify-content:center; animation:up .6s .92s both; }
  button { border-radius:999px; padding:10px 15px; font-size:13px; font-weight:650; color:#c3c6cf; transition:background .22s,transform .24s var(--spring); }
  button:hover { background:#ffffff15; color:white; transform:translateY(-1px); }
  button:active { transform:scale(.97); }
  button:focus-visible { outline:2px solid #abcaff; outline-offset:3px; }
  .primary { background:#fafafa; color:#11141a; padding:12px 19px; }
  .primary:hover { background:#dbe8ff; color:#090b12; }
  .primary :global(svg) { transform:rotate(180deg); }
  .spot { position:fixed; border-radius:50px; border:2px solid #bfd5ff; box-shadow:0 0 22px #89baff66; pointer-events:none; transition:left .38s var(--ease),top .38s var(--ease),width .35s var(--ease),height .35s var(--ease); }
  section { width:min(480px,calc(100vw - 112px)); padding:18px 25px 22px; border-radius:26px; border:1px solid #ffffff26; background:linear-gradient(145deg,#202430,#101116 80%); box-shadow:0 18px 64px #0009; animation:up .46s both; max-height:calc(100vh - 90px); overflow:auto; }
  header,footer { justify-content:space-between; }
  .steps { gap:5px; }
  .steps button { width:20px; height:26px; padding:0; background:transparent; transition:width .3s var(--ease); }
  .steps button::before { content:''; width:100%; height:4px; border-radius:4px; background:#ffffff38; }
  .steps button[aria-current] { width:39px; }
  .steps button[aria-current]::before,.steps button:hover::before { background:#f5f7ff; }
  .skip { padding:6px 8px; font-size:12px; }
  .copy { margin:15px 0; animation:up .38s both; }
  h2 { margin:5px 0 7px; font-size:26px; letter-spacing:-.04em; }
  p { color:#c1c6d1; line-height:1.5; margin:0; font-size:14px; }
  .choice button { flex:1; border:1px solid #ffffff20; border-radius:14px; padding:12px; }
  .choice button[aria-pressed=true] { background:#a2bfff18; border-color:#a2bfff; color:white; }
  .mini { width:24px; height:18px; border:1px solid currentColor; border-top-width:5px; border-radius:4px; }
  .mini.side { border-width:1px 1px 1px 5px; }
  footer { margin-top:18px; }
  @keyframes up { from { opacity:0; transform:translateY(15px); } to { opacity:1; transform:none; } }
  @keyframes arrive { from { opacity:0; transform:scale(.55) rotate(-35deg); } to { opacity:1; transform:none; } }
  @keyframes ripple { from { opacity:0; transform:scale(.5); } 30% { opacity:.85; } to { opacity:.12; transform:scale(1.3); } }
  @media(prefers-reduced-motion:reduce) { dialog *,dialog *::before { animation:none!important; transition:none!important; } }
</style>
