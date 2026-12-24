<script>

  import { fly } from '../lib/motion.js';
  import { expoOut } from 'svelte/easing';
  import { S, A, go, refreshAccounts, switchAccount, signOutAll, accountChoices, requestSteamSwitch } from '../lib/state.svelte.js';
  import { escape } from '../lib/actions.js';
  import Icon from './Icon.svelte';
  import Navigation from './Navigation.svelte';
  import GlobalSearch from './GlobalSearch.svelte';
  import { hiddenSidebar, sidebarOrder } from '../lib/modules.svelte.js';
  // show the picture only while the app itself is showing (not on the opening screen or the sign-in page)
  let { showMe = false, searchOpen = false, onsearch = () => {}, oncloseSearch = () => {} } = $props();
  let open = $state(false);
  const navItems = $derived([...sidebarOrder([['home','Home','home'],['library','Library','library'],['activity','Activity','pulse'],['news','News','news'],['downloads','Downloads','download'],['store','Store','ext']].filter(x => !hiddenSidebar(x[0]))), ['settings','Settings','cog']]);
  $effect(() => { if (searchOpen || S.activityOpen || S.friendsOpen) open = false; });
  $effect(() => { S.view; open = false; });
  const me = $derived(A.profiles.find((p) => p.steamId === (A.steamActiveId || A.activeId)) || A.profiles[0]);
  const initial = (n) => ((n || '?').trim()[0] || '?').toUpperCase();
  const toggle = () => { open = !open; if (open) refreshAccounts(); };
  const choices = $derived(accountChoices());
  const pick = (p) => { open = false; if (p.saved) requestSteamSwitch(p); else switchAccount(p.steamId); };
  const goto = (v) => { open = false; go(v); };
  const out = async () => { open = false; await signOutAll(); };
</script>

<div class="bar" class:searching={searchOpen} class:chrome={showMe} class:side={showMe && S.settings.navigationLayout === 'left'} data-tauri-drag-region>
  {#if showMe}
    <Navigation items={navItems} />
    {#if S.running}<button class="running" title={'Playing ' + S.running.name} onclick={() => go('game', S.running.id)}><i></i><span>{S.running.name}</span></button>{/if}
  {/if}
  <div class="grow" data-tauri-drag-region></div>
  {#if showMe}<GlobalSearch open={searchOpen} onopen={onsearch} onclose={oncloseSearch} />{/if}
  {#if showMe}<button class="fb" class:open={S.activityOpen} aria-label="Notification center" title="Notification center" onclick={() => { S.activityTab = 'notifications'; S.activityOpen = !S.activityOpen; }}><Icon name="bell" size={17} />{#if S.activity.some(x => !x.read)}<i class="unread"></i>{/if}</button>{/if}
  {#if showMe && me}
    <button class="fb" class:open={S.friendsOpen} aria-label="Friends" aria-expanded={S.friendsOpen} title="Friends" onclick={() => { open = false; S.activityOpen = false; S.friendsOpen = !S.friendsOpen; }}><Icon name="users" size={17} /></button>
    <button class="me" class:open aria-label="Account menu" aria-expanded={open} onclick={toggle} title={me.name}>
      {#if (S.look && S.look.avatarImage) || me.avatar}<img src={(S.look && S.look.avatarImage) || me.avatar} alt="" draggable="false" />{:else}<span>{initial(me.name)}</span>{/if}
      <i class="dot"></i>
    </button>
  {/if}
  <div class="btns">
    <button aria-label="Minimize" onclick={() => window.sl.minimize()}><svg width="11" height="11" viewBox="0 0 12 12"><path d="M2 6h8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg></button>
    <button class="x" aria-label="Close" onclick={() => (S.running && S.settings.confirmClose !== false && !S.settings.closeToTray ? (S.confirmClose = true) : window.sl.close())}><svg width="11" height="11" viewBox="0 0 12 12"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg></button>
  </div>
</div>

{#if open && showMe}
  <div class="scrim" role="presentation" onclick={() => (open = false)} use:escape={() => (open = false)}></div>
  <div class="menu" role="menu" transition:fly={{ y: -14, duration: 380, easing: expoOut }}>
    <div class="hd">Accounts</div>
    {#each choices as p, i (p.steamId)}
      <button class="acc" class:cur={p.steamId === (A.steamActiveId || A.activeId)} role="menuitem" style="--i:{i}" onclick={() => pick(p)}>
        <span class="av">{#if p.avatar}<img src={p.avatar} alt="" draggable="false" />{:else}<b>{initial(p.name)}</b>{/if}</span>
        <span class="nm ellipsis">{p.name || p.steamId}<small>{p.steamId === A.steamActiveId ? 'Active in Steam' : p.saved ? 'Switch in Steam' : 'Haze profile only'}</small></span>
        {#if p.steamId === (A.steamActiveId || A.activeId)}<span class="ck"><Icon name="check" size={16} stroke={3} /></span>{/if}
      </button>
    {/each}
    <div class="sep"></div>
    <button class="it" role="menuitem" onclick={() => goto('account')}><Icon name="cog" size={18} />Account</button>
    <button class="it" role="menuitem" onclick={() => goto('profile')}><Icon name="user" size={18} />View profile</button>
    <button class="it" role="menuitem" onclick={() => { open = false; S.addAccount = true; }}><Icon name="plus" size={18} />Add another account</button>
    <button class="it bad" role="menuitem" onclick={out}><Icon name="logout" size={18} />Sign out</button>
  </div>
{/if}

<style>
  .bar { position: fixed; top: 0; left: 0; right: 0; height: 40px; display: flex; align-items: flex-start; justify-content: flex-end; gap: 8px; z-index: 60; pointer-events: auto; }
  .bar.chrome { height: 52px; }
  .grow { flex: 1; height: 100%; }
  .btns { display: flex; margin: 6px 10px 0 0; padding: 2px; gap: 2px; border-radius: 12px; background: var(--rail); border: 1px solid var(--line); }
  .btns button { width: 38px; height: 26px; border-radius: 9px; display: grid; place-items: center; color: var(--muted); transition: background .15s, color .15s; }
  .btns button:hover { background: var(--s3); color: var(--text); } .btns .x:hover { background: #e5384f; color: white; }
  .unread { position: absolute; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); top: 3px; right: 3px; }
  .fb { position: relative; margin-top: 4px; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; color: var(--muted); background: var(--rail); border: 1px solid var(--line); transition: background .15s, color .15s, border-color .15s; } .fb:hover, .fb.open { color: var(--text); border-color: var(--accent); background: var(--s3); }
  .me { position: relative; margin-top: 4px; width: 32px; height: 32px; border-radius: 50%; padding: 0; background: linear-gradient(135deg, var(--glow), var(--accent2)); border: 2px solid var(--line2); display: grid; place-items: center; overflow: visible; transition: transform .35s var(--spring), border-color .25s, box-shadow .35s; animation: pop .6s var(--spring) both; }
  .me:hover, .me.open { border-color: var(--accent); }
  .me img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; } .me span { font-weight: 800; font-size: 13px; color: var(--accent-ink); }
  .dot { position: absolute; right: -2px; bottom: -2px; width: 11px; height: 11px; border-radius: 50%; background: var(--good); border: 2px solid #0b0d12; }
  .scrim { position: fixed; inset: 0; z-index: 58; }
  .menu { position: fixed; top: 46px; right: 10px; z-index: 62; width: 310px; padding: 10px; border-radius: 22px; background: rgba(16, 18, 26, 0.92); box-shadow: var(--shadow-lg); display: grid; gap: 2px; transform-origin: top right; }
  .hd { padding: 8px 12px 6px; font-size: 11.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--faint); }
  .acc { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 15px; text-align: left; transition: background .2s, transform .3s var(--spring); animation: pop .5s var(--spring) both; animation-delay: calc(80ms + var(--i) * 50ms); }
  .acc:hover { background: var(--s2); transform: translateX(3px); } .acc.cur { background: color-mix(in srgb, var(--glow) 14%, transparent); }
  .av { width: 42px; height: 42px; border-radius: 50%; overflow: hidden; flex: none; display: grid; place-items: center; background: linear-gradient(135deg, var(--glow), var(--accent2)); } .av img { width: 100%; height: 100%; object-fit: cover; } .av b { color: var(--accent-ink); font-size: 17px; }
  .nm { flex: 1; min-width: 0; font-weight: 650; } .nm small { display: block; font-weight: 500; font-size: 12px; color: var(--faint); }
  .ck { color: var(--good); display: grid; }
  .sep { height: 1px; background: var(--line); margin: 6px 4px; }
  .it { display: flex; align-items: center; gap: 12px; padding: 11px 12px; border-radius: 13px; font-weight: 600; color: var(--muted); text-align: left; transition: background .2s, color .2s, transform .3s var(--spring); } .it:hover { background: var(--s2); color: var(--text); transform: translateX(3px); } .it.bad:hover { color: var(--bad); background: color-mix(in srgb, var(--bad) 12%, transparent); }

  .bar { align-items:center; justify-content:flex-start; gap:10px; padding:0 4vw; height:48px; }
  .bar.chrome { height:70px; background:transparent; }
  .bar.side { padding-left:88px; }
  .fb,.me { margin-top:0; flex:none; width:38px; height:38px; background:#090a0c; border-color:#ffffff1c; color:#ddd; }
  .btns { margin:0; background:#090a0c; border-color:#ffffff1c; border-radius:999px; flex:none; }
  .btns button { border-radius:999px; height:30px; width:30px; }
  .running { display:flex; align-items:center; gap:7px; padding:7px 10px; color:var(--text); border-radius:999px; background:#111; max-width:160px; }
  .running i { width:8px; height:8px; background:var(--good); border-radius:50%; flex:none; } .running span { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; font-size:12px; }
  @media(max-width:850px) { .bar { padding:0 12px; gap:6px; } }
  @media(max-width:850px) { .bar.side { padding-left:84px; } .running { display:none; } }
  @media(max-width:540px) { .bar { gap:4px; } .fb,.me { width:28px; height:28px; } .btns button { width:23px; } }
  .bar .fb:hover, .bar .me:hover, .btns button:hover { background-color:#26282f; border-color:#ffffff40; }
  .btns .x:hover { background-color:#da364b; }
  .running { min-width:0; animation:pop .35s var(--spring) backwards; }
  .unread { animation:pop .3s var(--spring) backwards; }
  @media(max-width:1510px) { .searching .running { display:none; } }
  @media(max-width:1270px) { .running { display:none; } }
  /* The top bar keeps its tabs and controls fixed while the search pill takes the remaining space. */
  @media(min-width:851px) and (max-width:1150px) { .bar.chrome:not(.side) { gap:7px; } }
  .bar:not(.side) :global(.search) { flex-shrink:1; min-width:38px; }
  .bar:not(.side) :global(.search.expanded) { width:clamp(150px, 20vw, 260px); }
  .menu { top:65px; right:4vw; max-height:calc(100vh - 78px); overflow:auto; border:1px solid #ffffff20; background:#15171b; box-shadow:0 18px 60px #0009; }
  .menu .it,.menu .acc { border-radius:17px; }
  .menu .acc.cur { background:#25282f; }
  .menu .hd { font-size:11px; }
</style>
