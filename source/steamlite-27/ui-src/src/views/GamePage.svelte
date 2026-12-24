<script>
  import GameHero from '../parts/GameHero.svelte';
  import GameExtras from '../parts/GameExtras.svelte';
  import { magnet } from '../lib/magnet.js';
  import { onMount } from 'svelte';
  import { fly } from '../lib/motion.js';
  import { expoOut } from 'svelte/easing';
  import { S, api, toast, game, go, goBack, play, stop, toggleFavorite, toggleHidden, saveCollections, loadLibrary } from '../lib/state.svelte.js';
  import { hours, played, bytes, date } from '../lib/util.js';
  import { glowFor } from '../lib/color.js';
  import Icon from '../parts/Icon.svelte';
  import Count from '../parts/Count.svelte';
  import Toggle from '../parts/Toggle.svelte';

  const g = $derived(game(S.gameId));
  const live = $derived(S.running && g && S.running.id === g.id);
  const fav = $derived(g && S.favorites.includes(g.id));
  let details = $state(null);
  let tab = $state('overview'), ach = $state(null), news = $state(null), notes = $state(''), cfg = $state({ args: '', exePath: '', admin: false });
  let newCol = $state(''), saveT;

  onMount(async () => {
    if (!g) return;
    glowFor(g);
    notes = await api('game:notes', g.id); cfg = await api('game:config', g.id);
    if (!g.nonSteam && !g.original && !g.epic && !g.launcher) { api('game:storeDetails',g.id).then(d=>details=d).catch(()=>{}); api('game:achievements', g.id).then((a) => (ach = a)); api('game:news', g.id).then((n) => (news = n)); }
  });
  const saveNotes = () => { clearTimeout(saveT); saveT = setTimeout(() => api('game:saveNotes', { id: g.id, text: notes }), 600); };
  async function saveCfg() { await api('game:saveConfig', { id: g.id, ...cfg }); toast("Launch options saved."); }
  async function pickExe() { const p = await api('dialog:exe'); if (p) cfg.exePath = p; }
  const inCol = (c) => (S.collections[c] || []).map(String).includes(g.id);
  async function toggleCol(c) { const l = (S.collections[c] || []).map(String); S.collections[c] = l.includes(g.id) ? l.filter((x) => x !== g.id) : [...l, g.id]; await saveCollections(); }
  async function addCol() { const n = newCol.trim(); if (!n || S.collections[n]) return; S.collections[n] = [g.id]; newCol = ''; await saveCollections(); }
  async function removeCol(c) { const before = S.collections[c]; delete S.collections[c]; await saveCollections(); toast('Deleted the collection ' + c + '.', '', { label: 'Undo', fn: async () => { S.collections[c] = before; await saveCollections(); } }); }
  const prog = $derived(g && S.progress[g.id]), PL = { downloading: 'Downloading', installing: 'Installing', updating: 'Updating', verifying: 'Verifying files', paused: 'Download paused', waiting: 'Waiting in the Steam queue' };
  const run = $derived(prog && (prog.a === 'downloading' || prog.a === 'updating'));
  const rate = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB/s' : b >= 1024 ? Math.round(b / 1024) + ' KB/s' : '');
  const dur = (s) => (s < 60 ? 'under a minute' : s < 3600 ? Math.round(s / 60) + ' min' : Math.floor(s / 3600) + ' h' + (Math.round((s % 3600) / 60) ? ' ' + Math.round((s % 3600) / 60) + ' min' : ''));
  const dl = $derived(prog ? [prog.total ? bytes(prog.done || 0) + ' of ' + bytes(prog.total) : '', run && prog.speed ? rate(prog.speed) : '', run && prog.eta != null ? dur(prog.eta) + ' left' : ''].filter(Boolean).join('  ·  ') : '');
  async function removeNonSteam() { await api('nonsteam:remove', g.id); await loadLibrary(); goBack(); }
  const done = $derived(ach ? ach.filter((a) => a.achieved).length : 0);
  const pct = $derived(ach && ach.length ? Math.round((done / ach.length) * 100) : 0);
  const steamAct = (action) => api('game:steamAction', { id: g.id, action });
  const originalBusy = $derived(g && S.originalProgress && S.originalProgress.id === g.id && ['checking', 'downloading', 'extracting'].includes(S.originalProgress.phase));
  async function installOriginal() {
    const r = await api('originals:install', g.id);
    if (!r || !r.ok) toast((r && r.error) || 'Could not start the installation.', 'bad');
  }
  let checkingOriginal = $state(false);
  async function checkOriginal() {
    checkingOriginal = true;
    try {
      const r = await api('originals:check');
      await loadLibrary();
      toast(r && r.online ? 'Latest release: v' + r.games[0].latestVersion : 'Could not check GitHub. Showing the last known version.', r && r.online ? '' : 'bad');
    } catch { toast('Could not check GitHub.', 'bad'); }
    finally { checkingOriginal = false; }
  }
  const TABS = $derived([['overview', 'Overview'], ...(g && !g.nonSteam && !g.original && !g.epic && !g.launcher ? [['ach', 'Achievements' + (ach && ach.length ? ' ' + done + '/' + ach.length : '')], ['news', 'News']] : []), ['col', 'Collections'], ['opt', 'Options']]);
  const ti = $derived(Math.max(0, TABS.findIndex((t) => t[0] === tab)));
  let tabEls = $state([]);
  const ind = $derived(tabEls[ti] ? { x: tabEls[ti].offsetLeft, w: tabEls[ti].offsetWidth } : { x: 0, w: 0 });
</script>

{#if !g}
  <div class="page">{#if S.settings.navigationLayout !== 'left'}<button class="btn" onclick={goBack}><Icon name="back" size={17} />Back</button>{/if}<p class="muted" style="margin-top:16px">That game is no longer in your library.</p></div>
{:else}
  <div class="page body native-detail">
    <GameHero {g} onInstall={()=>g.original ? installOriginal() : g.epic ? (S.epicInstall=g.id) : steamAct('install')}/>
    <div class="tabs" use:magnet aria-label="Game sections">
      <div class="ind" style="transform: translateX({ind.x}px); width:{ind.w}px"></div>
      {#each TABS as [id, label], i}<button bind:this={tabEls[i]} class:on={tab === id} onclick={() => (tab = id)}>{label}</button>{/each}
    </div>

    {#key tab}
      <div in:fly={{ y: 16, duration: 500, easing: expoOut }}>
        {#if tab === 'overview'}

          {#if g.original}
            <div class="prog">
              <div class="muted">Haze Original · {g.version ? 'Installed v' + g.version : 'Not installed'} · Latest v{g.latestVersion}</div>
              <div class="row">
                <button class="btn" disabled={checkingOriginal} onclick={checkOriginal}>{checkingOriginal ? 'Checking…' : 'Check for updates'}</button>
                <button class="btn" onclick={() => api('app:openUrl', g.repository)}>Repository</button>
              </div>
            </div>
          {/if}
          <div class="overview">
            <div class="overview-main">
              {#if details?.short_description}
                <section class="about-game"><h2>About this game</h2><p>{details.short_description}</p></section>
              {/if}
              <div class="stats">
                <div class="st"><span>Time played</span><b><Count value={played(g) / 3600} format={(n) => (n < 10 ? n.toFixed(1) : Math.round(n)) + ' h'} /></b></div>
                <div class="st"><span>Tracked here</span><b>{hours(g.seconds)}</b></div>
                <div class="st"><span>Launches</span><b><Count value={g.launches || 0} /></b></div>
                {#if ach && ach.length}<div class="st"><span>Achievements</span><b><Count value={pct} format={(n) => Math.round(n) + '%'} /></b></div>{/if}
              </div>
              <GameExtras id={g.id} name={g.name} installed={g.installed} launchOptions={false}/>
              {#if details?.screenshots?.length}<GameExtras id={g.id} name={g.name} previews={details.screenshots} installed={false} launchOptions={false}/>{/if}
              <section class="notes-card"><h2>Personal notes</h2><p>Keep reminders and tips for this game.</p>
                <textarea rows="4" aria-label="Personal notes" placeholder="Add a note…" bind:value={notes} oninput={saveNotes}></textarea>
              </section>
            </div>
            <aside class="game-info">
              <h2>Game details</h2>
              <dl>
                <div><dt>Platform</dt><dd>{g.original ? 'Haze Original' : g.epic ? 'Epic Games' : g.launcherName || (g.nonSteam ? 'Local game' : 'Steam')}</dd></div>
                <div><dt>Installation</dt><dd>{g.installed ? 'Installed' : 'Not installed'}</dd></div>
                {#if details?.developers?.length}<div><dt>Developer</dt><dd>{details.developers.join(', ')}</dd></div>{/if}
                {#if details?.release_date}<div><dt>Release date</dt><dd>{details.release_date}</dd></div>{/if}
              </dl>
              {#if details?.genres?.length}<div class="genres">{#each details.genres as genre}<span>{genre}</span>{/each}</div>{/if}
              <div class="detail-links">
                {#if !g.nonSteam && !g.original && !g.epic && !g.launcher}<button onclick={()=>api('app:openUrl','https://store.steampowered.com/app/'+g.id)}><Icon name="ext" size={15}/>Steam page</button>{/if}
                {#if g.original && g.repository}<button onclick={()=>api('app:openUrl',g.repository)}><Icon name="ext" size={15}/>Repository</button>{/if}
              </div>
            </aside>
          </div>
        {:else if tab === 'ach'}
          {#if ach === null}<div class="achs">{#each Array(6) as _}<div class="skel" style="height:72px"></div>{/each}</div>
          {:else if !ach.length}<div class="muted">No achievements to show. The game may have none, or its stats are private.</div>
          {:else}
            <div class="prog"><div class="row"><b class="grow">{done} of {ach.length} unlocked</b><span class="muted">{pct}%</span></div><div class="track"><i style="width:{pct}%"></i></div></div>
            <div class="achs">{#each [...ach].sort((a, b) => b.achieved - a.achieved) as a, i}
              <div class="ach rise" class:off={!a.achieved} style="--i:{Math.min(i, 12)}">{#if a.icon}<img src={a.icon} alt="" />{/if}<div><b>{a.name}</b><div class="muted">{a.description}</div></div></div>{/each}</div>
          {/if}
        {:else if tab === 'news'}
          {#if news === null}<div class="skel" style="height:110px"></div>
          {:else if !news.length}<div class="muted">No news for this game.</div>
          {:else}{#each news as n, i}<button class="nw rise" style="--i:{i}" onclick={() => n.url && api('app:openUrl', n.url)}><div class="eyebrow">{date(n.date)}</div><b>{n.title}</b><p class="muted">{n.text}</p></button>{/each}{/if}
        {:else if tab === 'col'}
          <div class="opts">
            <div class="card og">
              {#each Object.keys(S.collections) as c (c)}
                <div class="or cr"><button class="ck" onclick={() => toggleCol(c)}><span class="box" class:on={inCol(c)}><Icon name="check" size={13} stroke={3} /></span><span class="ot"><b>{c}</b><span>{(S.collections[c] || []).length} {(S.collections[c] || []).length === 1 ? 'game' : 'games'}{inCol(c) ? ' · this game is in it' : ''}</span></span></button><button class="x" aria-label={'Delete ' + c} title="Delete collection" onclick={() => removeCol(c)}><Icon name="x" size={15} /></button></div>
              {:else}
                <div class="or"><div class="ot"><b>No collections yet</b><span>Collections group games your own way, like Co-op or Finished. Make one below.</span></div></div>
              {/each}
              <div class="or mk"><input class="oi" placeholder="New collection name" bind:value={newCol} onkeydown={(e) => e.key === 'Enter' && addCol()} /><button class="btn" disabled={!newCol.trim()} onclick={addCol}>Create and add this game</button></div>
            </div>
          </div>
        {:else if tab === 'opt'}
          <div class="opts">
            <div class="card og">
              <div class="or"><div class="ot"><b>Launch options</b><span>Extra arguments passed to the game when it starts.</span></div><input class="oi" bind:value={cfg.args} placeholder="-windowed -novid" spellcheck="false" /></div>
              <div class="or"><div class="ot"><b>Game file</b><span>Run a different file than the one Steam uses. Leave empty for the default.</span></div><div class="ob"><input class="oi" bind:value={cfg.exePath} placeholder="Default" spellcheck="false" /><button class="btn" onclick={pickExe}><Icon name="folder" size={16} />Browse</button></div></div>
              <div class="or"><div class="ot"><b>Run as administrator</b><span>Needed by a few older games and mods.</span></div><Toggle checked={cfg.admin} onchange={(v) => (cfg.admin = v)} /></div>
              <div class="or sv"><span class="faint">Saved for this game only.</span><button class="btn primary" onclick={saveCfg}>Save</button></div>
            </div>
            <div class="card og">
              {#if (!g.nonSteam || g.epic || g.launcher) && g.installed}
              <div class="or"><div class="ot"><b>Game folder</b><span>Open the install folder in Explorer.</span></div><button class="btn" onclick={() => api('game:openFolder', g.id)}><Icon name="folder" size={16} />Open</button></div>
              {#if !g.epic && !g.launcher && !g.original}<div class="or"><div class="ot"><b>Verify files</b><span>Have Steam check the game for damaged or missing files.</span></div><button class="btn" onclick={() => steamAct('verify')}>Verify</button></div>{/if}
              {/if}
              <div class="or"><div class="ot"><b>{S.hidden.includes(g.id) ? 'Hidden from your library' : 'Hide from library'}</b><span>Hidden games stay installed and can be shown again.</span></div><button class="btn" onclick={() => toggleHidden(g.id)}><Icon name="eye" size={16} />{S.hidden.includes(g.id) ? 'Unhide' : 'Hide'}</button></div>
              {#if !g.nonSteam && !g.original && g.installed}<div class="or"><div class="ot"><b>Uninstall</b><span>Remove the game files from this PC.</span></div><button class="btn danger" onclick={() => steamAct('uninstall')}>Uninstall</button></div>{/if}
              {#if g.epic && g.installed && g.epicVia === 'legendary'}<div class="or"><div class="ot"><b>Uninstall</b><span>Remove the game files installed by Haze from this PC.</span></div><button class="btn danger" onclick={async () => { const r = await api('epic:uninstall', g.id); if (r && r.ok) { toast(g.name + ' was uninstalled.'); loadLibrary(); } else toast((r && r.error) || 'Could not uninstall it.', 'bad'); }}>Uninstall</button></div>{/if}
              {#if g.nonSteam && !g.epic && !g.launcher}<div class="or"><div class="ot"><b>Remove</b><span>Take this game out of Haze. Its files are not deleted.</span></div><button class="btn danger" onclick={removeNonSteam}>Remove</button></div>{/if}
            </div>
          </div>
        {/if}
      </div>
    {/key}
  </div>
{/if}

<style>
  .page.native-detail { padding-top:0; max-width:none; background:#101216; }
  .tabs { position:relative; display:flex; gap:24px; margin:0 0 24px; border-bottom:1px solid var(--line2); overflow-x:auto; scrollbar-width:none; }
  .tabs button { position:relative; z-index:1; height:48px; padding:0 2px; white-space:nowrap; color:var(--muted); font-weight:600; font-size:14px; transition:color .2s; }
  .tabs button.on,.tabs button:hover { color:var(--text); }
  .ind { position:absolute; bottom:0; left:0; height:3px; border-radius:3px; background:var(--accent); transition:transform .45s var(--spring),width .35s var(--ease); }
  .overview { display:grid; grid-template-columns:minmax(0,1fr) minmax(220px,26%); align-items:start; gap:24px; }
  .overview-main { display:grid; gap:24px; min-width:0; }
  .about-game,.notes-card,.game-info { padding:22px; background:linear-gradient(155deg,#202228,#191b20); border:1px solid var(--line2); border-radius:18px; }
  h2 { font-size:19px; font-weight:650; letter-spacing:-.025em; }
  .about-game p,.notes-card p { color:var(--muted); line-height:1.65; margin-top:8px; }
  .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(115px,1fr)); gap:10px; }
  .st { display:grid; gap:6px; padding:15px 17px; border:1px solid var(--line2); border-radius:14px; background:#ffffff08; }
  .st span,dt { color:var(--muted); font-size:12px; }
  .st b { font-size:24px; line-height:1.2; font-weight:700; letter-spacing:-.035em; font-variant-numeric:tabular-nums; }
  .game-info dl { margin:14px 0; }
  .game-info dl div { display:grid; gap:3px; padding:10px 0; border-bottom:1px solid var(--line); }
  dd { margin:0; font-size:14px; font-weight:600; overflow-wrap:anywhere; }
  .genres,.detail-links { display:flex; flex-wrap:wrap; gap:7px; }
  .genres span { padding:4px 9px; border:1px solid var(--line2); border-radius:99px; color:var(--muted); font-size:12px; }
  .detail-links { margin-top:17px; }
  .detail-links button { display:flex; align-items:center; gap:7px; padding:8px 12px; border:1px solid var(--line2); background:var(--s2); color:var(--text); border-radius:99px; font-size:13px; }
  .detail-links button:hover { background:var(--s3); }
  textarea { display:block; width:100%; height:auto; min-height:100px; margin-top:14px; padding:12px; resize:vertical; border-radius:12px; }
  .opts { display:grid; gap:16px; max-width:800px; }
  .og { padding:2px 22px; display:block; border-radius:14px; }
  .or { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 0; }
  .or + .or { border-top:1px solid var(--line); }
  .ot { display:grid; gap:3px; min-width:0; }
  .ot b { font-weight:600; }
  .ot span,.or.sv span { font-size:13px; color:var(--muted); }
  .oi { width:260px; max-width:100%; }
  .ob { display:flex; gap:8px; align-items:center; }
  .cr { padding:8px 0; }
  .or.mk { justify-content:flex-start; }
  .or.mk .oi { flex:1; width:auto; }
  .ck { flex:1; min-width:0; display:flex; align-items:center; gap:12px; padding:8px 10px; border-radius:8px; text-align:left; font-weight:600; }
  .ck:hover,.x:hover { background:var(--s2); }
  .box { width:20px; height:20px; border:1.5px solid var(--line2); border-radius:6px; display:grid; place-items:center; color:transparent; }
  .box.on { background:var(--accent); color:var(--accent-ink); }
  .x { width:32px; height:32px; display:grid; place-items:center; border-radius:8px; color:var(--muted); }
  .achs { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr)); gap:0 24px; }
  .ach { display:flex; gap:14px; padding:14px 0; align-items:center; border-top:1px solid var(--line); }
  .ach img { width:48px; height:48px; border-radius:8px; }
  .ach.off { opacity:.55; }
  .nw { display:block; width:100%; max-width:800px; text-align:left; padding:18px 12px; border-top:1px solid var(--line); border-radius:8px; }
  .nw:hover { background:var(--s1); }
  .nw b { display:block; font-size:17px; margin:4px 0; }
  .nw p { line-height:1.55; }
  .prog { margin-bottom:18px; display:grid; gap:10px; max-width:760px; }
  .track { height:5px; border-radius:4px; background:var(--s3); overflow:hidden; }
  .track i { display:block; height:100%; background:var(--accent); }
  @media(max-width:850px) { .overview { grid-template-columns:1fr; } .game-info { grid-row:1; } .game-info dl { display:flex; flex-wrap:wrap; gap:10px 24px; } }
  @media(max-width:540px) { .tabs { gap:18px; } .about-game,.notes-card,.game-info { padding:16px; } .or { flex-wrap:wrap; } }
</style>
