<script>
  import PlaytimeGraph from './PlaytimeGraph.svelte';
  import { S, A, api, toast, openGame } from '../lib/state.svelte.js';
  import { hours } from '../lib/util.js';
  let { owner = S.steamId, onopen = () => {} } = $props();
  let data = $state(null), error = $state(false), busy = $state(false);
  $effect(() => {
    S.steamId; S.running;
    let current = true;
    api('wrapped:week', owner).then(x => { if (current) { data = x; error = !x; } }).catch(() => { if (current) error = true; });
    return () => { current = false; };
  });
  const day = t => new Date(t).toLocaleDateString(undefined, { weekday: 'short' });
  const date = t => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  function draw(d) {
    const c = document.createElement('canvas'); c.width = 1200; c.height = 720;
    const x = c.getContext('2d'), gradient = x.createLinearGradient(0,0,1200,720);
    gradient.addColorStop(0,'#182039'); gradient.addColorStop(1,'#49316a'); x.fillStyle = gradient; x.fillRect(0,0,1200,720);
    x.fillStyle = '#a7b9ff'; x.font = 'bold 25px Segoe UI, sans-serif'; x.fillText('HAZE  /  WEEKLY WRAPPED', 64, 76);
    x.fillStyle = '#fff'; x.font = 'bold 62px Segoe UI, sans-serif'; x.fillText(hours(d.total), 64, 164);
    x.font = '26px Segoe UI, sans-serif'; x.fillStyle = '#d5d7eb'; x.fillText(date(d.from) + ' – ' + date(d.to) + '  ·  ' + d.sessions + ' sessions', 64, 210);
    d.days.forEach((v,i) => { const h = v.seconds / Math.max(1,...d.days.map(z => z.seconds)) * 180; x.fillStyle = '#a7b9ff'; x.fillRect(65+i*79, 435-h, 50, Math.max(3,h)); x.fillStyle = '#d5d7eb'; x.font = '17px Segoe UI, sans-serif'; x.fillText(day(v.start),65+i*79,462); });
    x.fillStyle = '#fff'; x.font = 'bold 25px Segoe UI, sans-serif'; x.fillText('Top games', 690, 285);
    d.games.slice(0,5).forEach((g,i) => { x.font = '22px Segoe UI, sans-serif'; x.fillStyle = '#d5d7eb'; let name = g.name; while (x.measureText(name).width > 430 && name.length > 1) name = name.slice(0,-1); x.fillText(name,690,330+i*55); x.font = '16px Segoe UI, sans-serif'; x.fillText(hours(g.seconds),690,352+i*55); });
    return c.toDataURL('image/png');
  }
  async function share() {
    if (!data || busy) return; busy = true;
    try { const r = await api('wrapped:save', draw(data)); if (!r.cancelled) toast(r.ok ? 'Weekly card saved.' : r.error || 'Could not save card.', r.ok ? '' : 'bad'); }
    catch { toast('Could not save card.', 'bad'); } finally { busy = false; }
  }
</script>
<section class="wrapped card">
  <header><div><div class="eyebrow">Weekly Wrapped</div><h2>{owner===S.steamId?'Your last 7 days':(A.profiles.find(p=>p.steamId===owner)?.name || 'Saved account')+' · Last 7 days'}</h2></div>
    <button class="btn" disabled={!data?.total || busy} onclick={share}>Save share card</button></header>
  {#if error}<p class="muted">Could not load your recap.</p>
  {:else if !data}<div class="muted">Loading recap…</div>
  {:else if !data.total}<p class="muted">Play a game with Haze open to start your weekly recap.</p>
  {:else}
    <div class="summary"><b>{hours(data.total)}</b><span>{data.sessions} sessions</span><span>{date(data.from)} – {date(data.to)}</span></div>
    <PlaytimeGraph days={data.days}/>
    <div class="topgames">{#each data.games.slice(0,3) as g}<button onclick={() => S.games.some(x => String(x.id) === g.id) && (onopen(), openGame(g.id))} disabled={owner!==S.steamId || !S.games.some(x => String(x.id) === g.id)}><span>{g.name}</span><small>{hours(g.seconds)}</small></button>{/each}</div>
  {/if}
</section>
<style>
 .wrapped { padding: 22px; display: grid; gap: 14px; margin-bottom: 18px; }
 header,.summary { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
 h2,p { margin: 0; } .summary { justify-content: flex-start; color: var(--muted); } .summary b { color: var(--text); font-size: 27px; }
 .topgames { display: grid; } .topgames button { display: flex; justify-content: space-between; padding: 8px 0; color: var(--text); border-top: 1px solid var(--line); } small { color: var(--muted); }
</style>
