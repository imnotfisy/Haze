<script>
  import { systemMotion } from '../lib/motion.js';
  import { onMount, untrack } from 'svelte';
  import { S, go, openGame, play, stop, goBack, toggleFavorite, saveCollections, loadLibrary, api, toast } from '../lib/state.svelte.js';
  import { art, played } from '../lib/util.js';
  let { mode = 'home', items = [], games = [], selectedId = null, onSelect = () => {}, onAdd = () => {}, showShelf = true } = $props();
  let host = $state(null), reduced = $state(systemMotion.matches), refreshing = $state(false);
  let root = $state.raw(null), surface = $state.raw(null);
  const favorites = $derived(new Set(S.favorites));
  const libraryState = untrack(() => S.librarySession);
  async function refresh() {
    if (refreshing) return;
    refreshing = true;
    try { await loadLibrary(); if (S.libError) toast(S.libError, 'bad'); }
    finally { refreshing = false; }
  }
  function convert(g) {
    const source = g.original ? 'original' : g.epic ? 'epic' : g.launcher || (g.nonSteam ? 'local' : 'steam');
    return { id:g.id, appid:source === 'steam' ? String(g.id) : null, name:g.name, source, owner:g.original ? g.owner : undefined,
      size_on_disk:g.size || 0, last_played:g.lastPlayed || 0, playtime_minutes:Math.round(played(g)/60),
      playtime_2weeks_minutes:0, exe_path:g.exePath || null, installed:!!g.installed, version:g.version,
      install_dir:g.installed ? (g.folder || (g.installdir && g.commonPath ? g.commonPath + '\\' + g.installdir : null)) : null,
      hero_url:(g.nonSteam ? g.wide || g.banner || g.cover : art.hero(g)) || '', cover_url:art.capsule(g) || '',
      icon_url:'', logo_url:'', is_favorite:favorites.has(g.id), tag:'' };
  }
  const mapped = $derived(games.map(convert));
  const lookup = (g) => S.games.find(x => x.id === g.id);
  const details = (g) => openGame(g.id);
  const launch = async (g) => {
    const real = lookup(g); if (!real) return;
    if (S.running || S.progress[g.id]) {
      toast(S.running ? 'A game is already running.' : 'This game is being installed.');
      return;
    }
    if (real.installed) return play(real);
    if (real.original) { const r = await api('originals:install', real.id); if (!r?.ok) toast(r?.error || 'Install failed.', 'bad'); }
    else if (real.epic) S.epicInstall = real.id;
    else if (g.source === 'steam') await api('game:steamAction', { id:real.id, action:'install' });
    else details(g);
  };
  const collections = $derived(Object.entries(S.collections).map(([name, ids]) => ({ id:name, name, game_ids:[...ids].map(String) })));
  const updateCollections = async next => {
    const names = next.map(c => c.name.trim().toLowerCase());
    if (new Set(names).size !== names.length) return toast('A collection with that name already exists.', 'bad');
    const previous = S.collections;
    S.collections = Object.fromEntries(next.map(c => [c.name, c.game_ids]));
    const submitted = S.collections;
    try { await saveCollections(); }
    catch {
      if (S.collections === submitted) S.collections = previous;
      toast('Could not save your collections.', 'bad');
    }
  };
  $effect(() => {
    if (!host || !root) return;
    const focus = mode === 'library' && S.focusSearch;
    const scroll = S.calmView === S.view && S.backScroll?.view === S.view && S.backScroll.top;
    if (!focus && !scroll) return;
    const el = host;
    const apply = () => {
      const input = focus && el.querySelector('[data-kuro-search]');
      if (focus && !input || !el.firstElementChild) return false;
      if (input) { input.focus(); input.select(); S.focusSearch = false; }
      else if (scroll) el.closest('main').scrollTop = scroll;
      return true;
    };
    if (apply()) return;
    const observer = new MutationObserver(() => { if (apply()) observer.disconnect(); });
    observer.observe(el, { childList:true, subtree:true });
    return () => observer.disconnect();
  });
  onMount(() => {
    let disposed = false;
    const changed = () => reduced = systemMotion.matches;
    systemMotion.addEventListener('change', changed);
    import('../kuro/Surface.tsx').then(m => {
      if (disposed) return;
      surface = m.Surface; root = m.createSurface(host);
    }).catch(e => console.error('Could not load game views', e));
    return () => { disposed = true; systemMotion.removeEventListener('change', changed); root?.unmount(); };
  });
  $effect(() => {
    if (!root || !surface) return;
    const props = { mode, items:items.map(([id,label]) => ({id,label})), games:mapped, selectedId, view:S.view === 'game' ? 'library' : S.view,
      staticMode:reduced || S.settings.reduceMotion || S.settings.lightGfx || S.settings.animBg === false || !!(S.running && S.settings.gameLite !== false),
      libraryState, onSession:value => S.librarySession = value, refreshing, runningId:S.running?.id, starting:S.running?.starting, collections, showShelf,
      onNavigate:go, onSelect, onAdd, onBack:goBack,
      onFolder:async (g) => {
        if (!await api('game:openFolder', g.id).catch(() => false)) toast('Could not open the game folder.', 'bad');
      }, onDetails:details, onPlay:launch,
      onStop:(g) => { const real = lookup(g); if (real) stop(real); },
      onFavorite:(g) => toggleFavorite(g.id), onLibrary:() => go('library'),
      onCollections:updateCollections, onRefresh:refresh };
    root.render(surface(props));
  });

</script>
<div class="kuro-ui" class:nav-host={mode === 'nav'} bind:this={host}></div>
<style>
 .nav-host { display:contents; }
 :global(.kuro-hero) { position:relative; height:clamp(395px,62vh,690px); margin:0 -4vw; overflow:hidden; isolation:isolate; }
 :global(.kuro-hero-copy) { position:absolute; left:4vw; bottom:9%; z-index:2; }
 :global(.kuro-shelf) { margin:12px 0 24px; }
</style>
