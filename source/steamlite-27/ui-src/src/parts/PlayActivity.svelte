<script>
  import { S, api, openGame } from '../lib/state.svelte.js';
  import { played, bytes } from '../lib/util.js';
  import { duration, slot } from '../lib/playtime.js';
  import PlaytimeGraph from './PlaytimeGraph.svelte';
  import ActivityIcon from './ActivityIcon.svelte';
  import Count from './Count.svelte';
  import ActivityPanel from './ActivityPanel.svelte';
  import Icon from './Icon.svelte';

  let { owner, games, favorites, installed } = $props();
  let data = $state(null), month = $state(0), failed = $state(false);
  let retry = $state(0);
  $effect(() => {
    if (owner === S.steamId) S.running;
    retry;
    let current = true;
    failed = false;
    api('activity:overview', owner).then(r => {
      if (current) { data = r; failed = !r; }
    }).catch(() => { if (current) failed = true; });
    return () => { current = false; };
  });
  const week = $derived(data?.week);
  const rolling = $derived(data?.month);
  const recap = $derived(data?.recaps[month]);
  const top = $derived(recap?.games[0]);
  const total = $derived(data?.saved?.total ?? games.reduce((s,g) => s + played(g), 0));
  const disk = $derived(games.reduce((s,g) => s + (g.size || 0), 0));
  const ranked = $derived(data?.saved?.ranked ?? games.map(g=>({ id:String(g.id), name:g.name, seconds:played(g) }))
    .filter(g=>g.seconds>0).sort((a,b)=>b.seconds-a.seconds).slice(0,8));
  let dayIndex = $state(null), point = $state(null), gameIndex = $state(null);

  const sample = $derived(week?.days[point]);
  const game = $derived(ranked[gameIndex]);
  const dayLabel = new Intl.DateTimeFormat(undefined,{weekday:'short',day:'numeric',month:'short'});
  const date = t => dayLabel.format(t);
  const hours = s => s && s<3600 ? duration(s) : (s/3600).toLocaleString(undefined,{maximumFractionDigits:s<360000 ? 1 : 0})+' h';
  const recent = $derived(week?.days.slice(-3) || []);
  const day = $derived(recent[dayIndex]);
  const max = $derived(Math.max(1,...recent.map(d=>d.seconds)));
  const pct = $derived(Math.round((rolling?.active || 0) * 100 / 30));
  const gameIds = $derived(new Set(games.map(g=>String(g.id))));
  function compare(current, previous) {
    if (!previous) return current ? 'New' : '—';
    const change = Math.round(100*(current-previous)/previous);
    return (change > 0 ? '↑ ' : change < 0 ? '↓ ' : '') + Math.abs(change) + '%';
  }
</script>

{#snippet delta(value,baseline,period)}
  <div class="note"><span class="change" class:down={value<baseline} class:up={value>baseline}>{compare(value,baseline)}</span> {period}</div>
{/snippet}
<section class="activity" aria-label="Activity">
  {#if failed}
    <button class="btn" onclick={()=>retry++}>Retry loading activity</button>
  {:else if !week}
    <div class="skel" style="height:114px;border-radius:16px"></div>
  {:else}
    <div class="metrics">
      <div class="metric">
        <div class="caption">Today <small>3 days</small></div>
        <div class="number"><Count value={day?.seconds ?? recent[2].seconds} format={duration} duration={630}/></div>
        {#if day}<div class="note">{dayIndex===2 ? 'Today' : date(day.start)} · {duration(day.seconds)}</div>
        {:else}{@render delta(recent[2].seconds,week.total/7,'vs 7d avg')}{/if}
        <div class="bars" role="group" aria-label="Recent days" onpointerleave={()=>dayIndex=null}>
          {#each recent as d,i}
            <button class:lit={(dayIndex ?? 2)===i} aria-label={date(d.start)+' · '+duration(d.seconds)}
              onpointerenter={()=>dayIndex=i} onfocus={()=>dayIndex=i} onblur={()=>dayIndex=null} onclick={()=>dayIndex=i}>
              <i><span style:height={100*d.seconds/max+'%'}></span></i>
            </button>
          {/each}
        </div>
      </div>
      <div class="metric weekly">
        <div class="caption">Last 7 days {#if !sample}<small>{week.sessions} {week.sessions===1 ? 'session' : 'sessions'}</small>{/if}</div>
        <div class="number"><Count value={sample?.seconds ?? week.total} format={duration} duration={640}/></div>
        {#if sample}<div class="note">{point===6 ? 'Today' : date(sample.start)} · {duration(sample.seconds)}</div>
        {:else}{@render delta(week.total,week.previous,'vs prev 7d')}{/if}
        <div class="week-plot"><PlaytimeGraph days={week.days} compact oninspect={i=>point=i}/></div>
      </div>
      <div class="metric monthstat">
        <div class="caption">Last 30 days <small>{rolling.active}/30 d</small></div>
        <div class="number"><Count value={rolling.total} format={duration} duration={680}/></div>
        <div class="note average">Avg <b>{duration(rolling.total/(rolling.sessions || 1))}</b> / session</div>
        <div class="note active-days">{rolling.active} active {rolling.active===1?'day':'days'} · {duration(rolling.total/(rolling.active || 1))}/day</div>
        <button class="ring" aria-label="Active on {rolling.active} of 30 days" onclick={e=>e.currentTarget.focus()}>
          <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="20" pathLength="100" stroke-dasharray="100" stroke-dashoffset={100-pct}/></svg>
          <b>{pct}%</b>
        </button>
      </div>
      <div class="metric">
        <div class="caption">Total playtime <small>{data.saved ? (data.saved.cached ? 'Saved library' : 'Local only') : bytes(disk)}</small></div>
        <div class="number"><Count value={game?.seconds ?? total} format={hours} duration={660}/></div>
        {#if game}<div class="note"><b class="name">#{gameIndex+1} · {game.name}</b></div>
        {:else if data.saved}<div class="note">{data.saved.count} {data.saved.count===1?'game':'games'} · {data.saved.cached?'Last synced':'Tracked on this PC'}</div>
        {:else}<div class="note">{games.length} games · {installed} installed · {favorites} {favorites===1?'favorite':'favorites'}</div>{/if}
        <div class="bars totals" role="group" aria-label="Top games" onpointerleave={()=>gameIndex=null}>
          {#each ranked as g,i}
            <button class:lit={(gameIndex ?? 0)===i} aria-label={g.name+' · '+duration(g.seconds)} onpointerenter={()=>gameIndex=i}
              onfocus={()=>gameIndex=i} onblur={()=>gameIndex=null} onclick={()=>gameIndex=i}>
              <i><span style:height={100*g.seconds/ranked[0].seconds+'%'}></span></i>
            </button>
          {/each}
        </div>
      </div>
    </div>
    <section class="recap" aria-label="Monthly recap">
      <header>
        <Icon name="chart" size={19} />
        <div class="titleblock">
          <h3>Monthly recap · {new Date(recap.from).toLocaleDateString(undefined,{month:'long',year:'numeric'})}</h3>
          <p>Your highlights and personal bests {month ? 'last' : 'this'} month</p>
        </div>
        <div class="picker" style:--month={month}>
          {#each ['This month','Last month'] as text, i}
            <button aria-pressed={month===i} onclick={()=>month=i}>{text}</button>
          {/each}
        </div>
      </header>
      <ActivityPanel>
      {#key month}
        {#if top}
          <div class="columns">
            <div class="overview">
              <p>Monthly playtime</p>
              <div class="number"><Count value={recap.total} format={duration} duration={650}/></div>
              <div class="winner">
                <span class="picture"><ActivityIcon game={top}/></span>
                <div>
                  <div class="gold"><Icon name="trophy" size={14}/> #1 GAME OF THE MONTH</div>
                  <strong>{top.name}</strong>
                  <p>{duration(top.seconds)} · {Math.round(top.seconds*100/recap.total)}% of month</p>
                </div>
              </div>
              <div class="meter"><i style:width={top.seconds*100/recap.total+'%'}></i></div>
              <footer>
                <div><p>Active days</p>{recap.active} d</div>
                <div><p>Best streak</p>{recap.best} d</div>
                <div><p>Peak hour</p>{new Date(recap.peak.start).toLocaleDateString(undefined,{weekday:'short'})} · {slot(recap.peak.start)}</div>
              </footer>
            </div>
            <div class="podium">
              <p>Monthly podium</p>
              {#each recap.games.slice(0,3) as g,i}
                <button class="rank" disabled={owner!==S.steamId || !gameIds.has(g.id)} onclick={()=>openGame(g.id)}>
                  <small>#{i+1}</small>
                  <span class="picture"><ActivityIcon game={g}/></span>
                  <span class="result">
                    <span class="line"><strong>{g.name}</strong>{duration(g.seconds)}</span>
                    <span class="meter"><i style:width={g.seconds*100/top.seconds+'%'}></i></span>
                  </span>
                </button>
              {/each}
              <footer><p><Icon name="clock" size={14}/>Longest session</p><span>{duration(recap.longest.seconds)} · {recap.longest.name}</span></footer>
            </div>
          </div>
        {:else}
          <p class="empty">No sessions recorded {month ? 'last' : 'this'} month.</p>
        {/if}
      {/key}
      </ActivityPanel>
    </section>
  {/if}
</section>

<style>
  .activity { font-variant-numeric:tabular-nums; }
  header,.caption,.winner,footer,.line,.gold,footer p,.note { display:flex; align-items:center; }
  .line,.caption,footer { justify-content:space-between; }
  h3,p { margin:0; }
  .metrics { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:14px; }
  .metric { transition:background-color .24s; position:relative; padding:16px; background:#1a1b1f; border-radius:16px; min-width:0; }
  .weekly:hover,.weekly:focus-within { z-index:3; }
  .caption,p,.note,small { font-size:12px; color:var(--muted); }
  small,.note { font-size:10.5px; }
  .caption { font-weight:600; }
  small { font-weight:450; color:#a2a5ae; }
  .number { font-size:clamp(21px,2vw,26px); font-weight:720; line-height:1.18; letter-spacing:-.04em; margin:17px 0 5px; }
  .note { gap:5px; min-height:18px; overflow:hidden; white-space:nowrap; }
  .note b { color:var(--text); }
  .change { font-size:10px; font-weight:650; padding:3px 6px; border-radius:20px; background:var(--s2); }
  .up { color:#6cedc2; background:#13352e; }
  .down { color:#ffa3a9; background:#3d202a; }
  .bars,.week-plot,.ring { position:absolute; bottom:19px; right:16px; }
  .week-plot { width:39%; right:10px; bottom:23px; }
  .metric:has(:is(.bars,.ring):hover),.metric:focus-within { background-color:#242529; }
  .weekly:has(.week-plot:hover) { background-color:#242529; }
  .bars { height:42px; display:flex; }
  .bars button { display:grid; place-items:center; width:17px; height:100%; padding:0; border-radius:6px; }
  .bars i { display:flex; align-items:end; width:10px; height:100%; border-radius:8px; background:#ffffff13; }
  .bars span { width:100%; min-height:4px; border-radius:inherit; background:#ffffff4a; transition:background .24s,transform .3s var(--spring); transform-origin:bottom; animation:grow .62s var(--ease); }
  .bars .lit span { background:white; }
  .bars button:hover span { transform:scaleX(1.15); }
  .totals { bottom:39px; height:31px; }
  .totals button { width:10px; }
  .totals i { width:6px; }
  .name { overflow:hidden; text-overflow:ellipsis; }
  .ring { width:46px; height:46px; border-radius:50%; display:grid; place-items:center; cursor:help; transition:transform .36s var(--spring); }
  .ring svg,.ring b { grid-area:1/1; }
  .ring svg { width:100%; height:100%; transform:rotate(-90deg); }
  .ring circle { fill:none; stroke:#ffffff19; stroke-width:5px; }
  .ring circle+circle { stroke:white; stroke-linecap:round; animation:arc .75s var(--ease); }
  .ring b { font-size:10px; }
  .ring:is(:hover,:focus-visible) { transform:scale(1.09); }
  .active-days,.monthstat:has(.ring:is(:hover,:focus-visible)) .average { display:none; }
  .monthstat:has(.ring:is(:hover,:focus-visible)) .active-days { display:flex; animation:enter .22s var(--ease); }
  .empty { text-align:center; padding:30px 0; animation:enter .3s var(--ease); }
  @keyframes grow { from { transform:scaleY(.05); } }
  @keyframes arc { from { stroke-dashoffset:100; } }
  .recap { margin-top:18px; padding:24px; background:linear-gradient(110deg,#17171a,#141518); border-radius:18px; }
  header { gap:10px; margin-bottom:25px; }
  h3 { font-size:15px; font-weight:650; }
  .titleblock p { margin-top:3px; }
  .picker { position:relative; display:grid; grid-template-columns:repeat(2,1fr); margin-left:auto; background:#ffffff0d; border-radius:30px; padding:3px; }
  .picker::before { content:''; position:absolute; inset:3px auto 3px 3px; width:calc(50% - 3px); border-radius:30px; background:white; transform:translateX(calc(var(--month)*100%)); transition:transform .42s var(--spring); }
  .picker button { position:relative; font-size:11.5px; font-weight:600; color:var(--muted); padding:8px 14px; border-radius:30px; transition:background .25s,color .25s; }
  .picker button[aria-pressed=true] { color:#141518; }
  .columns { display:grid; grid-template-columns:minmax(0,45fr) minmax(0,55fr); animation:enter .3s var(--ease); }
  @keyframes enter { from { opacity:.2; transform:translateY(4px); } }
  .overview { padding-right:clamp(20px,3vw,44px); border-right:1px solid var(--line); }
  .overview .number { font-size:30px; margin:6px 0 24px; }
  .winner { gap:12px; margin-bottom:12px; }
  .picture { display:block; flex:none; width:48px; height:48px; border-radius:11px; }
  .winner strong,.winner p { display:block; margin-top:4px; }
  .winner strong { font-size:14px; overflow-wrap:anywhere; }
  .gold { gap:5px; color:#f6cb60; font-weight:700; font-size:10px; letter-spacing:.045em; }
  .meter { display:block; height:5px; border-radius:8px; background:#ffffff14; overflow:hidden; }
  .meter i { display:block; height:100%; border-radius:inherit; background:#fafafa; }
  footer { gap:8px; border-top:1px solid var(--line); padding-top:14px; margin-top:21px; font-size:13px; font-weight:650; }
  footer p { gap:6px; font-size:11px; font-weight:450; margin-bottom:5px; }
  .podium { display:flex; flex-direction:column; gap:12px; padding-left:clamp(20px,3vw,44px); }
  .rank { display:grid; grid-template-columns:22px 34px minmax(0,1fr); gap:10px; align-items:center; text-align:left; padding:3px 0; }
  .rank:disabled { opacity:1; cursor:default; }
  .rank { border-radius:10px; transition:background .25s,box-shadow .25s; }
  .rank:is(:hover,:focus-visible) { background:#ffffff0a; box-shadow:0 0 0 3px #ffffff0a; }
  .rank .picture { transition:transform .42s var(--spring); }
  .rank:hover .picture { transform:scale(1.06); }
  .meter i { transform-origin:left; animation:fill .62s var(--ease); }
  @keyframes fill { from { transform:scaleX(0); } }
  .rank .picture { width:34px; height:34px; border-radius:8px; }
  .line { margin-bottom:7px; gap:10px; font-size:12px; white-space:nowrap; }
  .line strong { font-size:13px; overflow:hidden; text-overflow:ellipsis; }
  .rank:nth-of-type(2) i { background:#ceced3; }
  .rank:nth-of-type(3) i { background:#a5a6ad; }
  .podium footer { margin-top:auto; text-align:right; font-size:12px; overflow-wrap:anywhere; }
  .podium footer p { flex:none; margin:0; }
  @media(max-width:1120px) { .metrics { grid-template-columns:repeat(2,minmax(0,1fr)); } }
  @media(max-width:870px) { .columns { grid-template-columns:1fr; gap:24px; } .overview { border:0; padding:0; } .podium { padding:0; } header { flex-wrap:wrap; } }
  @media(max-width:620px) { .metrics { grid-template-columns:1fr; } }
</style>
