<script>
  import './preview-themes.css';
  import { S } from '../lib/state.svelte.js';
  import Cover from './Cover.svelte';
  import Icon from './Icon.svelte';
  let { tokens = {}, base = '', logo = '', background = '', dim = 30, blur = 0, hiddenSidebar = [], hiddenHome = [] } = $props();
  let width = $state(0), page = $state('home');
  const scale = $derived(width / 960);
  const css = $derived(Object.entries(tokens).map(([k,v]) => k + ':' + v).join(';'));
  const games = $derived(S.games.filter(g => !S.hidden.includes(g.id)).slice(0, 8));
  const hero = $derived(games[0]);
  const rail = [['home','Home','home'],['library','Library','library'],['news','News','news'],['downloads','Downloads','download'],['customise','Customise','sliders'],['settings','Settings','cog']];
</script>
<div class="preview">
  <div class="tools"><div><b>Live preview</b><small>Changes update as you edit</small></div>
    <nav aria-label="Preview page">{#each [['home','Home'],['library','Library'],['settings','Settings']] as [id,label]}<button class:active={page === id} aria-pressed={page === id} onclick={() => page = id}>{label}</button>{/each}</nav>
  </div>
  <div class="viewport" bind:clientWidth={width}>
    <div class={'screen preview-theme-' + (base || 'default')} style={css + ';transform:scale(' + scale + ')'} aria-label={'Preview of ' + page}>
      {#if background}<div class="wall" style={'background-image:linear-gradient(rgba(0,0,0,' + dim/100 + '),rgba(0,0,0,' + dim/100 + ')),url("' + background + '");filter:blur(' + blur + 'px)'}></div>{/if}
      <aside><div class="logo">{#if logo}<img src={logo} alt=""/>{:else}<img src="/icon.png" alt=""/>{/if}</div>
        {#each rail.filter(([id]) => !hiddenSidebar.includes(id)) as [id,label,icon]}
          <div class="railitem" class:selected={page === id} title={label}><Icon name={icon} size={17}/><span>{label}</span></div>
        {/each}
      </aside>
      <div class="chrome"><Icon name="search" size={18}/><Icon name="bell" size={18}/><span class="avatar"></span><span class="window">− &nbsp; ×</span></div>
      <div class="content">
        {#if page !== 'home'}<h1>{page === 'library' ? 'Library' : 'Settings'}</h1>{/if}
        {#if page === 'home'}
          {#if !hiddenHome.includes('hero')}
            <div class="hero">
              {#if hero}<div class="heroart"><Cover g={hero} kind="hero"/></div>{/if}
              <div class="veil"></div><div class="herotext"><small>{hero?.lastPlayed ? 'CONTINUE PLAYING' : 'IN YOUR LIBRARY'}</small><strong>{hero?.name || 'Your library'}</strong><div class="heroactions"><span class="play"><Icon name="play" size={17}/> Play</span><span class="details">Details</span></div></div>
              
            </div>
          {/if}
          {#if !hiddenHome.includes('stats')}<div class="tiles">{#each [['Games in library',S.games.length],['Installed',S.games.filter(g => g.installed).length],['Hours played','—'],['Favorites',S.favorites.length]] as [label,n]}<div class="tile"><small>{label}</small><b>{n}</b></div>{/each}</div>{/if}
          {#if !hiddenHome.includes('recent')}<h2>Recently played</h2>{/if}
        {:else if page === 'library'}
          <div class="libtools"><span>Search your library</span><span>All games</span></div>
        {:else}
          {#each [['Appearance','Theme','Interface size','Reduce motion'],['General','Notifications','Startup']] as group}
            <h2>{group[0]}</h2><div class="settings">{#each group.slice(1) as label}<div>{label}<i></i></div>{/each}</div>
          {/each}
        {/if}
        {#if page === 'library' || (page === 'home' && !hiddenHome.includes('recent'))}
          <div class="covers">{#each games.slice(0, page === 'library' ? 8 : 5) as g (g.id)}<div><div class="cover"><Cover {g}/></div><b>{g.name}</b><small>{g.installed ? 'Installed' : 'Not installed'}</small></div>{/each}</div>
        {/if}
      </div>
    </div>
  </div>
</div>
<style>
  .preview { display:grid; gap:12px; min-width:0; }
  .tools { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
  .tools div { display:grid; gap:2px; } .tools small { color:var(--muted); font-size:12px; }
  nav { display:flex; gap:3px; padding:3px; border-radius:10px; background:var(--s1); }
  nav button { padding:6px 9px; border-radius:8px; font-size:12px; color:var(--muted); } nav button.active { background:var(--s3); color:var(--text); }
  .viewport { position:relative; aspect-ratio: 960 / 600; overflow:hidden; border-radius:12px; border:1px solid var(--line2); background:var(--bg); }
  .screen { width:960px; height:600px; position:absolute; left:0; top:0; transform-origin:top left; overflow:hidden; isolation:isolate; background-color:var(--bg); background-image:var(--page, none); color:var(--text); font-family:var(--font, 'Segoe UI', sans-serif); }
  .wall { position:absolute; inset:0; background-size:cover; background-position:center; z-index:-1; }
  aside { position:absolute; top:0; bottom:0; left:0; width:76px; display:flex; flex-direction:column; align-items:center; gap:8px; padding-top:18px; background:var(--rail); border-right:1px solid var(--line); border-radius:0 30px 30px 0; }
  .logo { width:40px; height:40px; margin-bottom:14px; } .logo img { width:100%; height:100%; border-radius:50%; object-fit:cover; }
  .railitem { width:48px; height:48px; display:grid; place-items:center; border-radius:14px; color:var(--muted); }
  .railitem.selected { background:var(--s3); border:1px solid var(--line2); color:var(--text); }
  .chrome { position:absolute; top:7px; right:12px; display:flex; align-items:center; gap:10px; color:var(--muted); }
  .avatar { width:27px; height:27px; background:var(--accent); border-radius:50%; } .window { padding:3px 12px; border:1px solid var(--line); border-radius:10px; background:var(--rail); }
  .content { position:absolute; left:98px; right:24px; top:58px; bottom:0; overflow:hidden; }
  h1 { font-size:32px; margin:0 0 20px; letter-spacing:-.03em; } h2 { font-size:22px; margin:22px 0 12px; }
  .hero { height:260px; position:relative; border-radius:var(--r-xl,20px); overflow:hidden; border:1px solid var(--line2); background:var(--bg-raise); }
  .heroart,.veil { position:absolute; inset:0; } .veil { background:linear-gradient(90deg,#07080cf0,#07080cb0 40%,#07080c20 80%),linear-gradient(0deg,#07080ce0,transparent 60%); }
  .herotext { position:absolute; left:26px; bottom:26px; display:grid; gap:10px; color:white; max-width:62%; }
  .herotext small { font-size:13px; color:#d9d9e3; letter-spacing:.08em; } .herotext strong { font-size:32px; line-height:1.1; }
  .heroactions { display:flex; gap:9px; } .heroactions span { display:flex; align-items:center; gap:6px; padding:7px 14px; border-radius:var(--r,12px); font-size:15px; font-weight:650; }
  .play { background:var(--play); color:var(--play-ink,#111); } .details { background:#ffffff22; border:1px solid #ffffff33; }
  .capsule { position:absolute; right:25px; bottom:24px; width:115px; height:172px; border-radius:var(--r,12px); overflow:hidden; box-shadow:0 8px 20px #0007; }
  .tiles { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-top:15px; } .tile,.settings { background:var(--slab); border:1px solid var(--line); border-radius:var(--r-lg,14px); }
  .tile { display:grid; gap:3px; padding:12px 15px; } .tile b { font-size:26px; } small { color:var(--muted); }
  .covers { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:14px; } .covers > div { min-width:0; display:grid; gap:4px; align-content:start; } .cover { position:relative; aspect-ratio:2/3; border-radius:var(--r,12px); overflow:hidden; background:var(--s2); }
  .covers b { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:15px; }
  .libtools { display:flex; gap:12px; margin-bottom:18px; } .libtools span { padding:10px 18px; border-radius:var(--r,12px); background:var(--s2); color:var(--muted); }
  .settings { padding:8px 18px; } .settings div { display:flex; justify-content:space-between; align-items:center; padding:13px 0; border-bottom:1px solid var(--line); } .settings i { width:36px; height:20px; border-radius:20px; background:var(--accent); }

  aside { top:12px; bottom:auto; left:38px; width:auto; height:44px; flex-direction:row; gap:3px; padding:4px 8px; background:#090a0c; border:1px solid #ffffff20; border-radius:999px; }
  .logo { width:29px; height:29px; margin:0 6px 0 0; }
  .railitem { width:auto; height:32px; display:flex; align-items:center; gap:6px; padding:0 10px; border-radius:999px; font-size:13px; font-weight:650; }
  .railitem.selected { color:#111216; background:#f4f4f5; border:0; }
  .chrome { top:16px; right:38px; }
  .content { left:38px; right:38px; top:76px; }
  .hero { height:260px; border-radius:18px; }
  .herotext strong { font-size:38px; }
</style>
