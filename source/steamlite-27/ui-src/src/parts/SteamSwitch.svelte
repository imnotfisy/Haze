<script>
  import { onDestroy } from 'svelte';
  import { S, A, api, toast, refreshAccounts, switchAccount } from '../lib/state.svelte.js';
  const target = S.steamSwitch;
  let busy = $state(false), waiting = $state(false), error = $state(''), alive = true;
  onDestroy(() => { alive = false; });
  const close = () => { if (!busy) S.steamSwitch = null; };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function start() {
    if (busy) return;
    busy = true; error = '';
    try {
      const r = await api('steam:useAccount', target.id);
      if (!r?.ok) { error = r?.error || 'Could not switch Steam accounts.'; return; }
      waiting = true;
      for (let i = 0; i < 40 && alive; i++) {
        const id = await api('steam:activeAccount').catch(() => null);
        if (!alive) return;
        if (id === target.id) {
          A.steamActiveId = id;
          if (target.linked && A.activeId !== id) await switchAccount(id);
          else toast('Steam switched to ' + target.name + '.');
          await refreshAccounts();
          S.steamSwitch = null; return;
        }
        await sleep(2500);
      }
      if (alive) error = 'Steam has not confirmed the account yet. Finish signing in within Steam, then refresh your accounts in Haze.';
    } catch { error = 'Could not switch Steam accounts. Check Steam and try again.'; }
    finally { busy = false; waiting = false; }
  }
</script>
<div class="shade" role="presentation" onclick={close}>
  <div class="dialog" role="dialog" aria-modal="true" aria-label="Switch Steam account" tabindex="-1" onclick={e => e.stopPropagation()} onkeydown={e => { if (e.key === 'Escape') close(); }}>
    <h2>Switch Steam account</h2>
    <p>Switch Steam to <strong>{target.name}</strong>? Steam will close and restart. Any active downloads may pause. Close your games first.</p>
    <p class="muted">Steam may ask you to sign in or enter a Steam Guard code.</p>
    {#if waiting}<p>Waiting for Steam to confirm the account. If you need to sign in, open Steam from the system tray.</p>{/if}
    {#if error}<p class="error" role="alert">{error}</p>{/if}
    <div class="actions">
      <button class="btn" disabled={busy && !waiting} onclick={() => { if (waiting) { alive = false; S.steamSwitch = null; } else close(); }}>{waiting ? 'Close' : 'Cancel'}</button>
      {#if !waiting}<button class="btn primary" disabled={busy} onclick={start}>{busy ? 'Restarting Steam…' : 'Switch account'}</button>{/if}
    </div>
  </div>
</div>
<style>
  .shade { position: fixed; inset: 0; z-index: 200; display: grid; place-items: center; background: rgba(0, 0, 0, 0.65); padding: 20px; }
  .dialog { width: min(440px, 100%); background: var(--bg-raise, #1b1c20); color: var(--text, #f1f1f3); border: 1px solid var(--line2, #41434a); border-radius: 22px; padding: 26px; box-shadow: var(--shadow-lg); overflow-wrap: anywhere; }
  h2 { margin: 0 0 14px; font-size: 21px; } p { line-height: 1.55; margin: 0 0 10px; } .muted { color: var(--muted); } .error { color: #ff9696; }
  .actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px; }
</style>
