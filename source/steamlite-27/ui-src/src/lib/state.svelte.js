// Everything the window shows lives here; the core (through sl.call) is the source of truth for data.
import { finishMotion } from './motion.js';
import { tick, untrack } from 'svelte';
import { sfx, configureSound } from './sound.js';
export const S = $state({
  steamSwitch: null, tour: false, ready: false, version: '', signedIn: false, migrate: false, addAccount: false, steamId: '', settings: {},
  librarySession: {}, collectionRequest: 0,
  view: 'home', gameId: null, back: null, backScroll: null,
  storeProvider: 'steam', storeQuery: '', storeMatches: [], storeBusy: false, storeFailed: false,
  epic: null, launchers: null, epicPrompt: false, epicInstall: '', games: [], favorites: [], hidden: [], collections: {}, offline: false, libLoading: false, libError: '', whatsNew: null, focusSearch: false,
  originalProgress: null,
  running: null,            // { id, name, since, starting }
  buildVersion: '', update: null, updateHidden: false,
  updateState: '',          // '', 'downloading', 'ready', 'opening', 'error'
  updatePct: 0, updateError: '',
  toasts: [], confirmClose: false, activityOpen: false, activityTab: 'notifications', weeklyOwner: '', activity: [], sessionRecap: null,
  dlSpeed: [],              // the combined download speed now and then (bytes a second), for the graph on the Downloads page
  calmView: '',              // the page you came back to with Back: it is simply there, with none of the entrance animations a new page gets
  morph: false,             // a cover is flying from a card to the game page (see openGame)
  dlTick: 0,                // goes up when a download finishes (the Downloads page reloads its history)
  progress: {},             // games Steam is downloading or updating: { id: { a: 'downloading', p: 0.4 } }
  sel: [], visible: [],     // games picked in the library with Ctrl or Shift, and the order they are shown in
  mod: null, applying: null, themeNotice: null, discordLink: null, live: { theme: '', snow: true }, friendsOpen: false, editOpen: false, look: null, me: null, player: null, onboard: false,   // friends drawer, profile editor, your look, your Haze account, the player page being viewed, the first-time profile prompt
  ui: {}                    // what was remembered from last time: the page, the library sort and filter
});

const call = (...a) => window.sl.call(...a);
export const api = call;

// The download can outlive the dialog. Keep the same progress and retry action
// when switching between the dialog and the compact bar.
export function showUpdate(offer) {
  const sameInstaller = S.updateState === 'ready' && S.update &&
    (S.update.buildVersion || S.update.version) === (offer.buildVersion || offer.version);
  if (!sameInstaller && S.updateState !== 'downloading' && S.updateState !== 'opening') {
    S.update = offer;
    S.updateError = '';
    S.updateState = '';
    S.updatePct = 0;
  }
  S.updateHidden = false;
}

export async function installUpdate() {
  if (!S.update || S.updateState === 'downloading' || S.updateState === 'opening') return;
  S.updateError = '';
  if (S.updateState !== 'ready') {
    S.updateState = 'downloading';
    S.updatePct = 0;
    try {
      const result = await call('update:install');
      if (!result?.ok) throw new Error(result?.error || 'The download failed. Please try again.');
    } catch (error) {
      S.updateError = error?.message || 'Could not download the update. Check your connection and try again.';
      S.updateState = 'error';
      return;
    }
  }
  S.updateState = 'opening';
  try {
    if (await call('update:restart')) return;
  } catch { /* Keep the downloaded installer available for another attempt. */ }
  S.updateState = 'ready';
  S.updateError = 'The installer couldn’t open. Try opening it again.';
}

let tid = 0;
// a message in the corner. With an action ({ label, fn }) it stays a little longer and shows a button, like Undo.
export function toast(text, kind = '', action = null) {
  if (kind === 'bad') sfx.bad(); else sfx.ok();
  const id = ++tid; S.toasts.push({ id, text, kind, action });
  setTimeout(() => { S.toasts = S.toasts.filter((t) => t.id !== id); }, action ? 7000 : 4200);
}
export const dismissToast = (id) => { S.toasts = S.toasts.filter((t) => t.id !== id); };
// untracked and skipped when nothing changed: it is called from effects, and reading S.ui there made the effect run again after its own write (an endless loop of saves)
export function remember(patch) {
  const cur = untrack(() => S.ui);
  if (Object.keys(patch).every((k) => JSON.stringify(cur[k]) === JSON.stringify(patch[k]))) return;
  S.ui = { ...cur, ...patch }; window.sl.call('ui:set', patch).catch(() => { });
}

export function openWeekly(id = S.steamId) { S.weeklyOwner = id; S.activityTab = 'weekly'; S.activityOpen = true; }
export function go(view, gameId = null) {
  if (view !== 'library' && view !== 'game') S.librarySession = {};
  if (view !== 'store') S.storeQuery = ''; if (view === 'friends') { S.friendsOpen = true; return; } if (view === 'stats') { openWeekly(); return; } S.calmView = ''; if (view === 'game') rememberPage(); else S.back = null; S.view = view; S.gameId = gameId; }
// the look you gave your profile, and your Haze account (the Steam sign-in made it)
export async function loadLook() { try { S.look = await call('online:look'); S.me = await call('online:me'); } catch (e) { } return S.look; }
export async function setLook(patch) { S.look = await call('online:setLook', patch); }
// Detail pages may be nested (game -> friend -> game). Keep the context
// and offset for each step, and discard the stack on main navigation.
function rememberPage() {
  S.back = {
    view:S.view, gameId:S.gameId, player:S.view === 'player' ? S.player : null,
    top:document.querySelector('main')?.scrollTop || 0, previous:S.back
  };
}
export function openPlayer(p) {
  if (S.view !== 'player') rememberPage();
  S.calmView = ''; S.friendsOpen = false; S.player = p; S.view = 'player'; S.gameId = null;
}
// Navigation is immediate. Each cover animation owns its own overlay and cleanup.
export function openGame(id, from) {
  if (S.view !== 'game') rememberPage();
  const r = document.documentElement.dataset;
  const img = from && (from.matches?.('img') ? from : from.querySelector?.('img'));
  const rect = img?.getBoundingClientRect();
  const ghost = img && rect && rect.width && rect.height && r.motion !== 'reduced' && r.performance !== '1' &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches ? img.cloneNode() : null;
  if (ghost) {
    Object.assign(ghost.style, { position:'fixed', left:rect.left+'px', top:rect.top+'px',
      width:rect.width+'px', height:rect.height+'px', objectFit:'cover', margin:'0',
      pointerEvents:'none', zIndex:'200', borderRadius:'14px', transformOrigin:'top left' });
    document.body.appendChild(ghost);
  }
  S.calmView = '';
  S.view = 'game'; S.gameId = String(id);
  if (ghost) tick().then(() => requestAnimationFrame(() => {
    const dest = S.view === 'game' && S.gameId === String(id) && document.querySelector('.native-detail .wordmark img');
    if (!dest) { ghost.remove(); return; }
    const d = dest.getBoundingClientRect();
    const a = ghost.animate([{transform:'none',opacity:1},{transform:'translate('+(d.left-rect.left)+'px,'+(d.top-rect.top)+'px) scale('+d.width/rect.width+','+d.height/rect.height+')',opacity:0}],
      {duration:550,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
    a.finished.then(() => ghost.remove(), () => ghost.remove());
  }));
}
export function goBack() {
  const back = S.back || {view:'library'};
  S.back = back.previous || null;
  S.backScroll = {view:back.view, top:back.top};
  S.calmView = back.view;
  S.view = back.view;
  S.gameId = back.gameId || null;
  if (back.player) S.player = back.player;
  if (back.top) tick().then(() => {
    const m = document.querySelector('main');
    if (m && S.view === back.view) m.scrollTop = back.top;
  });
}

function applyLibrary(d) {
  if (d?.steamId != null && d.steamId !== S.steamId) return;
  if (!Array.isArray(d?.games)) throw new Error('Missing library');
  S.games = d.games;
  S.favorites = (d.favorites || []).map(String);
  S.hidden = (d.hidden || []).map(String);
  S.collections = d.collections || {};
  S.offline = !!d.offline;
}
// Paint the cache first. Superseded refreshes must never replace another account's games.
let libraryRequest = 0;
export async function loadLibrary() {
  if (!S.signedIn) return;
  const id = ++libraryRequest, account = S.steamId;
  const current = () => id === libraryRequest && S.signedIn && S.steamId === account;
  S.libError = ''; S.libLoading = !S.games.length;
  if (S.libLoading) {
    try {
      const cached = await call('library:cached');
      if (current() && !cached?.none && cached?.games?.length) {
        applyLibrary(cached);
        S.libLoading = false;
      }
    } catch { /* The live request can still supply the library. */ }
  }
  if (!current()) return;
  try {
    const fresh = await call('library:get');
    if (current()) applyLibrary(fresh);
  } catch {
    if (current()) S.libError = 'Haze could not load your library from Steam. Check your internet connection, then try again.';
  } finally { if (current()) S.libLoading = false; }
}

// What Steam is downloading, installing or updating. Checked every few seconds while something is in progress, rarely otherwise, and hardly at all during a game.
import { foreground } from './foreground.js';
// the games Steam is downloading, as the core sees them; also keeps a short record of the speed for the graph
let speedAt = 0;
export function setProgress(o) {
  if (!o || typeof o !== 'object') return;
  const was = Object.keys(S.progress); S.progress = o;
  const now = Date.now(), run = Object.values(o).filter((x) => x.a === 'downloading' || x.a === 'updating');
  if (run.length && now - speedAt > 1800) { speedAt = now; S.dlSpeed = [...S.dlSpeed.slice(-89), run.reduce((n, x) => n + (x.speed || 0), 0)]; }
  else if (!run.length && S.dlSpeed.length) S.dlSpeed = [];
  if (was.some((id) => !o[id])) loadLibrary();                 // something finished: refresh what is installed
}
// The core already pushes download changes. Take one fresh snapshot on focus
// instead of scanning the same Steam folders on a second polling interval.
export function pollProgress() {
  return foreground(() => {
    let live = true;
    const timer = setTimeout(async () => {
      if (!S.signedIn || S.migrate) return;
      const owner = S.steamId;
      try {
        const progress = await call('library:progress');
        if (live && owner === S.steamId) setProgress(progress);
      } catch { /* The next push or focus will refresh it. */ }
    }, 350);
    return () => { live = false; clearTimeout(timer); };
  });
}
export const game = (id) => S.games.find((g) => g.id === String(id));

export async function toggleFavorite(id) { S.favorites = (await call('library:favorite', id)).map(String); }
export async function toggleHidden(id, quiet = false) {
  const was = S.hidden.includes(String(id)); S.hidden = (await call('library:hide', id)).map(String);
  if (!quiet) toast(was ? 'Game unhidden.' : 'Game hidden.', '', { label: 'Undo', fn: () => toggleHidden(id, true) });
}
// several games at once (Ctrl or Shift in the library): set favourite or hidden for each that is not already that way
export async function bulk(kind, ids) {
  const key = kind === 'hide' ? 'hidden' : 'favorites', now = new Set(S[key]), todo = ids.filter((id) => !now.has(String(id)));
  for (const id of todo) { const l = (await call(kind === 'hide' ? 'library:hide' : 'library:favorite', id)).map(String); S[key] = l; }
  S.sel = [];
  toast((kind === 'hide' ? 'Hid ' : 'Added to favorites: ') + todo.length + (todo.length === 1 ? ' game.' : ' games.'), '', { label: 'Undo', fn: async () => { for (const id of todo) S[key] = (await call(kind === 'hide' ? 'library:hide' : 'library:favorite', id)).map(String); } });
}
export function pick(id, e) {
  id = String(id); const i = S.sel.indexOf(id);
  if (e && e.shiftKey && S.sel.length && S.visible.length) {
    const last = S.sel[S.sel.length - 1], a = S.visible.indexOf(last), b = S.visible.indexOf(id);
    if (a >= 0 && b >= 0) { const [lo, hi] = a < b ? [a, b] : [b, a]; S.sel = [...new Set([...S.sel, ...S.visible.slice(lo, hi + 1)])]; return; }
  }
  S.sel = i >= 0 ? S.sel.filter((x) => x !== id) : [...S.sel, id];
}
export async function saveCollections() { await call('library:collections', $state.snapshot(S.collections)); }

let launching = false, gameRevision = 0;
export async function play(g) {
  if (launching || !g || S.running?.id === g.id) return;
  const revision = gameRevision;
  launching = true;
  try {
    const r = await call('game:launch', { id: g.id, name: g.name });
    if (!r?.ok) return toast(r?.error || 'Could not start the game.', 'bad');
    sfx.play();
    // A game event can arrive before the launch acknowledgement.
    if (revision === gameRevision) S.running = { id:g.id, name:g.name, starting:true, since:0, steam:!!r.steamStarting };
    if (r.steamStarting) toast('Steam is not running, so Haze is starting it first. The game opens when Steam is ready.');
  } catch { toast('Could not start the game. Please try again.', 'bad'); }
  finally { launching = false; }
}
export async function stop(g) {
  try { await call('game:stop', g.id); sfx.stop(); }
  catch { toast('Could not stop the game. Please try again.', 'bad'); }
}

// the settings that change how the whole app looks are put on the page as attributes the style sheet reads
let lastScale = '';
export function applySettings() {
  const r = document.documentElement.dataset, s = S.settings || {};
  configureSound(s, () => !!(S.running && S.settings.gameLite !== false));
  const enteringStill = (s.performanceMode || s.reduceMotion) && r.motion !== 'reduced';
  r.performance = s.performanceMode ? '1' : '';
  if (enteringStill) finishMotion();
  r.nav = s.navigationLayout === 'left' ? 'left' : 'top';
  r.lite = s.lightGfx ? '1' : ''; r.motion = (s.reduceMotion || s.performanceMode) ? 'reduced' : ''; r.bg = (s.animBg === false || s.performanceMode) ? 'still' : ''; r.accent = s.artColour === false ? 'fixed' : ''; r.theme = '';
  S.live = { theme: r.theme, snow: s.snow !== false };
  if ((s.uiScale || 'normal') !== lastScale) { lastScale = s.uiScale || 'normal'; window.sl.call('app:zoom').catch(() => { }); }      // the window zoom is set by the core
  if (s.artColour === false) document.documentElement.style.removeProperty('--glow');      // the theme's own colour
}
export async function init() {
  window.sl.on('activity:new', (item) => { if (item.steamId && item.steamId !== S.steamId) return; S.activity = [item, ...S.activity.filter(x => x.id !== item.id)].slice(0, 100); });
  window.sl.on('session:recap', (item) => { if (item.steamId && item.steamId !== S.steamId) return; S.sessionRecap = item; });

  const b = await call('app:boot');
  S.buildVersion = b.buildVersion || b.version;
  S.testMode = !!b.testMode; S.version = b.version; S.whatsNew = b.justUpdated || null; S.signedIn = b.signedIn; S.migrate = !!b.needsSteamLogin; S.steamId = b.steamId; S.settings = b.settings; S.running = b.running; S.ui = b.ui || {}; S.tour = /^27\.1(?:\.|$)/.test(S.version) && S.ui.welcome !== '27.1' && S.settings.whatsNew !== false;
  if (S.tour) S.whatsNew = null;
  S.ready = true; applySettings();
  if (b.signedIn && !b.needsSteamLogin) { const sp = b.settings.startPage, last = S.ui.page; if (sp === 'library') S.view = 'library'; else if (sp === 'last' && ['library', 'activity', 'news', 'settings'].includes(last)) S.view = last; }
  // 27.1 uses the default appearance; saved themes remain untouched.                // the module you chose, applied before anything else is drawn
  window.sl.on('game:state', (d) => {
    gameRevision++;
    if (d.status === 'running') S.running = { id: d.id, name: (game(d.id) || {}).name || '', since: d.since, starting: false };
    else if (d.status === 'starting') S.running = { ...(S.running || {}), id: d.id, name: (game(d.id) || {}).name || '', since: 0, starting: true, steam: !!d.steam };
    else if (d.status === 'stopped') {
      S.running = null;
      const g = game(d.id); if (g && d.telemetry && (!d.steamId || d.steamId === S.steamId)) { g.seconds = d.telemetry.playtime; g.launches = d.telemetry.launches; g.lastPlayed = d.telemetry.lastPlayed; }
    }
  });
  // Haze can be paused while a game runs in front of it; when it wakes up, this brings it up to date
  window.sl.on('game:sync', (r) => { gameRevision++; const was = S.running; S.running = r ? { id: r.id, name: r.name, since: r.since, starting: !!r.starting } : null; if (was && !r) loadLibrary(); });
  window.sl.on('originals:progress', (p) => {
    S.originalProgress = p;
    if (p.phase === 'error') toast(p.error, 'bad');
    if (p.phase === 'complete') toast('Haze Original is ready to play.');
  });
  window.sl.on('originals:catalogChanged', () => loadLibrary());
  call('originals:status').then((p) => { S.originalProgress = p; }).catch(() => {});
  window.sl.on('library:types', () => { if (S.settings.smartLibrary) loadLibrary(); });         // Steam's store has said what some apps are: the Smart library list is updated
  window.sl.on('app:showUpdate', () => { S.updateHidden = false; });
  window.sl.on('update:available', showUpdate);
  window.sl.on('update:progress', (p) => { S.updatePct = Math.min(100, Math.max(0, Math.round(p.percent) || 0)); });
  // Epic Games: its state, and the one-time question about adding it
  window.sl.call('epic:status').then((e) => { S.epic = e; if (e && e.supported && !e.asked && b.signedIn && !b.needsSteamLogin) setTimeout(() => { if (S.epic && !S.epic.asked) S.epicPrompt = true; }, 2500); }).catch(() => { });
  window.sl.on('epic:update', (e) => { const sig = (x) => x ? [x.enabled, x.installed, x.owned, x.signedIn].join() : ''; const was = sig(S.epic); S.epic = e; if (was !== sig(e)) loadLibrary(); });
  window.sl.call('launchers:status').then((l) => { S.launchers = l; }).catch(() => { });       // Riot Games, Battle.net and Xbox
  window.sl.on('epic:failed', (e) => toast('Could not install ' + e.name + ': ' + e.error, 'bad'));
  window.sl.on('update:ready', () => { if (S.updateState === 'downloading') S.updatePct = 100; });
  // The main view catches up on focus if a change arrived in the background.
  window.sl.on('downloads:update', (l) => {
    if (document.hidden || !document.hasFocus()) return;
    const o = {}; for (const x of l || []) o[x.id] = x;
    setProgress(o);
  });
  window.sl.on('downloads:done', (e) => { S.dlTick++; toast((e.kind === 'update' ? 'Updated: ' : 'Ready to play: ') + e.name); });
  pollProgress();
  call('discord:link').then((l) => { S.discordLink = l; }).catch(() => { });
  if (S.signedIn) { loadLibrary(); refreshAccounts(); if (!b.needsSteamLogin) loadLook().then(() => { if (S.me && S.me.linked && !S.me.prompted) S.onboard = true; }); }
}

// ---- accounts (the picture in the title bar opens a menu with these) ----
export const A = $state({ profiles: [], activeId: null, local: [], steamActiveId: null });
export function accountChoices() {
  const linked = A.profiles.map(p => ({ ...p, saved: A.local.some(s => s.steamId === p.steamId), linked: true }));
  return [...linked, ...A.local.filter(s => !linked.some(p => p.steamId === s.steamId)).map(s => ({ ...s, saved: true, linked: false }))];
}
let accountRefresh = null;
export function refreshAccounts() {
  if (accountRefresh) return accountRefresh;
  accountRefresh = (async () => {
    try { const [r, local] = await Promise.all([call('account:list'), call('steam:savedAccounts').catch(() => null)]); if (r?.profiles) { A.profiles = r.profiles; A.activeId = r.activeId; } if (local) { A.local = local.accounts || []; A.steamActiveId = local.activeId; } }
    catch (e) { }
  })().finally(() => { accountRefresh = null; });
  return accountRefresh;
}
export async function switchAccount(id) {
  if (!(await call('account:switch', id))) return false;
  S.steamId = id; S.back = S.backScroll = null; S.librarySession = {}; S.games = []; S.favorites = []; S.hidden = []; S.collections = {}; S.view = 'home'; S.gameId = null;
  await refreshAccounts(); loadLibrary(); loadLook(); toast('Switched account.'); return true;
}
export function requestSteamSwitch(p) { S.steamSwitch = { id: p.steamId, name: p.name || p.steamId, linked: p.linked !== false }; }
export async function signOutAll() { await call('account:signOut'); libraryRequest++; S.signedIn = false; S.steamId = ''; S.migrate = false; S.librarySession = {}; S.games = []; S.hidden = []; S.collections = {}; S.favorites = []; S.progress = {}; A.profiles = []; A.activeId = null; }
