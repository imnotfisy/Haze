<script>
  import { foregroundInterval } from './lib/foreground.js';
  import { pageTitle } from './lib/pageTitle.js';
  import { onMount } from 'svelte';
  import { light, still, systemMotion } from './lib/motion.js';
  import { fade } from 'svelte/transition';
  import { expoOut } from 'svelte/easing';
  import { S, init, go, remember, api, refreshAccounts } from './lib/state.svelte.js';
  import NewsDetail from './parts/NewsDetail.svelte';
  import { resetGlow } from './lib/color.js';
  import { installClickFx, smooth } from './lib/actions.js';
  import ApplyOverlay from './parts/ApplyOverlay.svelte';
  import Titlebar from './parts/Titlebar.svelte';
  import ActivityCenter from './parts/ActivityCenter.svelte';
  import SessionRecap from './parts/SessionRecap.svelte';
  import Tour from './parts/Tour.svelte';
  import Splash from './parts/Splash.svelte';
  import Toasts from './parts/Toasts.svelte';
  import AddAccount from './parts/AddAccount.svelte';
  import SteamSwitch from './parts/SteamSwitch.svelte';
  import ConfirmClose from './parts/ConfirmClose.svelte';
  import EpicPrompt from './parts/EpicPrompt.svelte';
  import EpicInstall from './parts/EpicInstall.svelte';
  import UpdateDialog from './parts/UpdateDialog.svelte';
  import UpdateBar from './parts/UpdateBar.svelte';
  import Setup from './views/Setup.svelte';
  import Activity from './views/Activity.svelte';
  import Home from './views/Home.svelte';
  import Library from './views/Library.svelte';
  import PerformanceLibrary from './views/PerformanceLibrary.svelte';
  import PerformanceGamePage from './views/PerformanceGamePage.svelte';
  import GamePage from './views/GamePage.svelte';
  import News from './views/News.svelte';
  import Profile from './views/Profile.svelte';
  
  import Store from './views/Store.svelte';
  import Downloads from './views/Downloads.svelte';
  import Player from './views/Player.svelte';
  import FriendsPanel from './parts/FriendsPanel.svelte';
  import ProfileEditor from './parts/ProfileEditor.svelte';
  import ProfileSetup from './parts/ProfileSetup.svelte';
  import Settings from './views/Settings.svelte';
  import Account from './views/Account.svelte';

  // While a game runs, animations that loop are stopped and blur is switched off (and everything pauses while Haze is behind the game)
  $effect(() => { document.documentElement.dataset.gaming = S.running && S.settings.gameLite !== false ? '1' : ''; });
  function idle() { document.documentElement.dataset.idle = (document.hidden || !document.hasFocus()) ? '1' : ''; }
  let searchOpen = $state(false);
  let reduced = $state(systemMotion.matches);
  $effect(() => {
    const changed = () => reduced = systemMotion.matches;
    systemMotion.addEventListener('change', changed);
    return () => systemMotion.removeEventListener('change', changed);
  });
  $effect(() => { S.view; searchOpen = false; });
  let splash = $state(true);
  // / or Ctrl+F jumps to the library search, from any page (unless you are typing, or a pop-up is open)
  function shortcut(e) {
    const t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    if (!S.ready || !S.signedIn || S.migrate || S.addAccount || S.confirmClose || document.querySelector('dialog[open], [role="dialog"]')) return;
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
      e.preventDefault(); searchOpen = !searchOpen; return;
    }
    const find = (e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'f', slash = e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey;
    if (find || slash) { e.preventDefault(); if (S.view === 'store' || searchOpen) { searchOpen = true; document.querySelector('[role=search] input')?.select(); return; } S.focusSearch = true; if (S.view !== 'library') go('library'); }
  }
  // Clear the previous account immediately, including on sign-out and Add account.
  $effect(() => {
    const owner = S.signedIn && S.steamId;
    S.activity = [];
    S.sessionRecap = null;
    S.activityOpen = false;
    S.activityTab = 'notifications';
    if (!owner) return;
    let current = true;
    api('activity:list').then(items => {
      if (!current || S.steamId !== owner || !Array.isArray(items)) return;
      const seen = new Set(S.activity.map(item => item.id));
      S.activity = [...S.activity, ...items.filter(item => !seen.has(item.id))].slice(0,100);
    }).catch(() => {});
    return () => { current = false; };
  });
  function syncSteamPicture() { if (S.signedIn && !document.hidden && document.hasFocus()) refreshAccounts(); }
  onMount(() => {
    idle(); const removeClickFx = installClickFx(); init().catch((e) => console.error(e));
    const stopRefresh = foregroundInterval(syncSteamPicture, 5 * 60000);
    addEventListener('keydown', shortcut); addEventListener('focus', idle); addEventListener('focus', syncSteamPicture);
    addEventListener('blur', idle); document.addEventListener('visibilitychange', idle); document.addEventListener('visibilitychange', syncSteamPicture);
    return () => {
      stopRefresh(); removeClickFx(); removeEventListener('keydown', shortcut); removeEventListener('focus', idle);
      removeEventListener('focus', syncSteamPicture); removeEventListener('blur', idle);
      document.removeEventListener('visibilitychange', idle); document.removeEventListener('visibilitychange', syncSteamPicture);
    };
  });
  // Keep fixed menus and sticky headers in viewport coordinates during navigation.
  function fluid() {
    const duration = still() || S.calmView === S.view ? 0 : light() ? 150 : 355;
    const soft = !light();
    return { duration, easing:t => 1 - Math.pow(1-t,3), css:(t,u) => 'opacity:' + t + (soft && u > .025 ? ';filter:blur(' + u*3 + 'px)' : '') };
  }
  const centre = () => ({ left: innerWidth / 2 - 160, top: innerHeight / 2 - 50, width: 320, height: 100 });
  const views = { home: Home, library: Library, activity: Activity, game: GamePage, news: News, profile: Profile, downloads: Downloads, store: Store, player: Player, settings: Settings, account: Account };
  const View = $derived(S.settings.performanceMode && S.view==='library' ? PerformanceLibrary : S.settings.performanceMode && S.view==='game' ? PerformanceGamePage : views[S.view] || Home);
  $effect(() => { if (S.ready && (S.settings.splash === false || S.settings.performanceMode) && splash) splash = false; });
  $effect(() => { if (S.view !== 'home' && S.view !== 'game') resetGlow(); });
  // the page you were on is remembered, for "Open on: Last page"
  $effect(() => { if (S.ready && !S.tour && ['home', 'library', 'activity', 'news', 'settings'].includes(S.view) && S.ui.page !== S.view) remember({ page: S.view }); });
  // Discord presence: the core is told which page is open (it only uses it when presence is switched on)
  $effect(() => { const v = S.view, id = S.gameId; if (S.ready && S.settings.discord) api('presence:page', { view: v, gameId: id }).catch(() => { }); });
  // the friends drawer goes away when you click off it or change page
  $effect(() => { S.view; S.gameId; S.friendsOpen = false; });
  let scroller = $state(null);
  $effect(() => { S.view; S.gameId; S.player; if (scroller) { scroller.dispatchEvent(new Event('sl-reset')); scroller.scrollTop = 0; } });
</script>

{#if S.friendsOpen && S.signedIn && !S.migrate}<FriendsPanel />{/if}
<Titlebar {searchOpen} oncloseSearch={() => (searchOpen = false)} onsearch={() => (searchOpen = true)} showMe={!splash && S.ready && S.signedIn && !S.migrate} />
{#if splash}
  <Splash ready={S.ready} ondone={() => (splash = false)} />
{:else if !S.ready}
  <div class="boot" out:fade={{ duration: 300 }}><img src="/icon.png" alt="" /></div>
{:else if !S.signedIn || S.migrate}
  <main class="solo" in:fade={{ duration: 500 }}><Setup /></main>
{:else}
  <main bind:this={scroller} use:smooth>
    <UpdateBar />
    {#key S.view + (S.gameId || '')}<div class="view" use:pageTitle={S.view} class:calm={S.calmView === S.view} in:fluid><View /></div>{/key}
  </main>
{/if}
{#if S.editOpen && S.signedIn && S.view === 'profile'}<ProfileEditor />{/if}
{#if S.activityOpen && S.signedIn}{#key S.steamId}<ActivityCenter />{/key}{/if}
{#if S.sessionRecap && S.signedIn}<SessionRecap />{/if}
{#if S.addAccount && S.signedIn}<AddAccount />{/if}
{#if S.steamSwitch}<SteamSwitch />{/if}
{#if S.update && !S.updateHidden && S.signedIn && !S.migrate}<UpdateDialog />{/if}
{#if S.confirmClose}<ConfirmClose />{/if}
{#if S.epicInstall}<EpicInstall />{/if}
{#if S.epicPrompt && S.signedIn && !S.migrate && !S.confirmClose}<EpicPrompt />{/if}
{#if S.onboard && S.signedIn && !S.migrate && !splash}<ProfileSetup />{/if}
{#if S.whatsNew && !splash && S.ready && S.signedIn && !S.migrate}<NewsDetail item={{ title: 'Haze ' + S.whatsNew.to + ' is installed', tag: "What's new", content: 'You updated from ' + S.whatsNew.from + '. Here is what changed.', release: S.whatsNew.tag, date: '' }} rect={centre()} onclose={() => (S.whatsNew = null)} />{/if}
{#if S.applying}<ApplyOverlay />{/if}
{#if S.tour && !splash && S.ready && S.signedIn && !S.migrate && !S.onboard && !S.epicPrompt && !S.epicInstall && !S.running && !S.addAccount && (!S.update || S.updateHidden)}
  <Tour />
{/if}
<Toasts />

<style>
  main { position: fixed; inset: 0; overflow-y: auto; overflow-x: hidden; }
  :global(html[data-nav="left"]) main:not(.solo) { left:76px; }
  main.solo { inset: 0; display: grid; place-items: center; overflow: hidden; }
  .view { min-height: 100%; }
  .boot { position: fixed; inset: 0; display: grid; place-items: center; } .boot img { width: 64px; height: 64px; border-radius: 50%; animation: bp 1.4s ease-in-out infinite; }
  @keyframes bp { 50% { transform: scale(1.18) rotate(8deg); box-shadow: 0 0 60px var(--glow); } }
</style>
