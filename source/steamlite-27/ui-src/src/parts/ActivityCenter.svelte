<script>
  import { drawer } from '../lib/motion.js';
  import { S, api, openGame, go } from '../lib/state.svelte.js';
  import Icon from './Icon.svelte';
  import WeeklyWrapped from './WeeklyWrapped.svelte';
  import { fade } from 'svelte/transition';
  const gameIds = $derived(new Set(S.games.map(g=>String(g.id))));
  const close = () => { S.activityOpen = false; };
  async function read() {
    const owner = S.steamId;
    if (await api('activity:read', owner).catch(() => false) && owner === S.steamId)
      S.activity = S.activity.map(x => ({ ...x, read:true }));
  }
  function open(item) {
    const g = S.games.find(g => String(g.id) === String(item.gameId));
    if (g) { close(); openGame(g.id); }
    else if (item.kind === 'download') { close(); go('downloads'); }
  }
  const when = t => new Date(t).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
</script>
<svelte:window onkeydown={(e) => { if (e.key === 'Escape') close(); }} />
<div class="shade curtain" role="presentation" onclick={close} transition:fade={{ duration: 380 }}></div>
<aside class="panel drawer alerts" aria-label="Notification center" transition:drawer>
  <header><h2>Notifications</h2>{#if S.activityTab !== 'weekly'}<button class="btn sm" onclick={read}>Mark all read</button>{/if}<button class="btn sm" aria-label="Close notifications" onclick={close}><Icon name="x" size={16} /></button></header>
  <div class="tabs"><button class:active={S.activityTab !== 'weekly'} onclick={() => S.activityTab = 'notifications'}>Activity</button><button class:active={S.activityTab === 'weekly'} onclick={() => { S.weeklyOwner = S.steamId; S.activityTab = 'weekly'; }}>Weekly Wrapped</button></div>
  {#if S.activityTab === 'weekly'}<div class="body"><WeeklyWrapped owner={S.weeklyOwner || S.steamId} onopen={() => close()} /></div>
  {:else}
  {#if S.testMode}<button class="demo btn sm" onclick={async () => { close(); await api('test:recap'); }}>Preview session recap</button>{/if}
  <div class="body">
    {#each S.activity as item (item.id)}
      <div class="entry" class:fresh={!item.read}>
        <div class="meta">{item.kind} · {when(item.at)}</div>
        <b>{item.title}</b>
        {#if item.kind === 'session'}<small>{Math.max(1, Math.round(item.seconds / 60))} min played</small>{/if}
        {#if item.gameId && gameIds.has(String(item.gameId))}<button class="link" onclick={() => open(item)}>View game ›</button>{/if}
      </div>
    {:else}<div class="empty"><Icon name="bell" size={28}/><b>No notifications yet</b><p>Session recaps, completed downloads and updates will appear here.</p></div>{/each}
  </div>
  {/if}
</aside>
<style>
 .shade { position: fixed; inset: 0; background: #0004; z-index: 64; }
 .panel { position: fixed; top: 0; right: 0; bottom: 0; width: min(420px, 100vw); z-index: 65; background: var(--bg-raise); border-left: 1px solid var(--line2); box-shadow: var(--shadow-lg); display: flex; flex-direction: column; padding: 52px 16px 16px; }
 header { display: flex; align-items: center; gap: 8px; padding: 12px 0; } h2 { flex: 1; margin: 0; font-size: 23px; }
 .tabs { display:flex; gap:6px; padding-bottom:12px; } .tabs button { padding:8px 12px; border-radius:10px; color:var(--muted); } .tabs button.active { background:var(--s3); color:var(--text); }
 .demo { margin-bottom: 8px; }
 .body { overflow: auto; } .entry { padding: 14px; border-bottom: 1px solid var(--line); display: grid; gap: 5px; }
 .fresh { background: var(--s2); border-radius: 10px; } .meta, small { color: var(--muted); font-size: 12px; } .meta { text-transform: capitalize; }
 .link { color: var(--accent); text-align: left; padding: 4px 0; }
 .body { animation:sl-enter .26s var(--ease) backwards; overscroll-behavior:contain; }
 .entry { transition:background-color .18s; }
 .tabs button:hover, .entry:has(button):hover { background:var(--s2); }
 .alerts .tabs { gap:4px; padding:4px; background:#0d0e12; border-radius:24px; margin:5px 0 15px; }
 .alerts .tabs button { flex:1; border-radius:24px; font-size:13px; font-weight:650; }
 .alerts .tabs button.active { background:#f3f4f7; color:#15161a; }
 .alerts .entry { border:1px solid #ffffff12; border-radius:18px; margin-bottom:9px; padding:16px; gap:7px; }
 .alerts .fresh { background:#20242b; }
 .fresh .meta::before { content:''; display:inline-block; background:#a9c8ff; width:7px; height:7px; border-radius:50%; margin-right:7px; }
 .empty { display:grid; justify-items:center; text-align:center; gap:10px; padding:16vh 34px 20px; }
 .empty p { line-height:1.55; color:var(--muted); }
</style>
