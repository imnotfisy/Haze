<script>
  import ActivityIcon from './ActivityIcon.svelte';
  import { duration, slot } from '../lib/playtime.js';
  let { days, compact = false, oninspect } = $props();
  let hovered = $state(null), focused = $state(null);
  const selected = $derived(hovered ?? focused);
  $effect(() => { oninspect?.(selected); });
  const max = $derived(Math.max(1, ...days.map(d => d.seconds)));
  const points = $derived(days.map((d, i) => ({...d, x:(i + .5)*100/7, y:90 - 80*d.seconds/max})));
  const line = $derived(points.map(p => p.x + ',' + p.y).join(' '));
  const p = $derived(points[selected]);
  const weekday = t => new Date(t).toLocaleDateString(undefined, { weekday:'short' });
  const label = d => weekday(d.start) + ' · ' + duration(d.seconds) +
    (d.peak ? ', peak ' + slot(d.peak.start) + ', ' + d.peak.game.name + ' for ' + duration(d.peak.game.seconds) : '');
  const uid = $props.id();
  let plot;
  function position(node, point) {
    function place() {
      const box = plot.getBoundingClientRect();
      const x = box.left + box.width * point.x / 100;
      const y = box.top + box.height * point.y / 100;
      const width = node.offsetWidth;
      const left = compact ? 12 : box.left - 12;
      const right = compact ? innerWidth - 12 : box.right + 12;
      node.style.left = Math.min(right - width - x, Math.max(left - x, -width / 2)) + 'px';
      const above = (point.peak ? 49 : 12) + node.offsetHeight;
      // Anchor compact details below the entire plot so they clear the page header
      // and stay level while the peak icon follows the line.
      const gap = compact ? box.bottom - y + 10 : 14;
      const below = (compact || y - above < 150) && y + node.offsetHeight + gap < innerHeight;
      node.style.bottom = below ? 'auto' : (point.peak ? '49px' : '12px');
      node.style.top = below ? gap+'px' : 'auto';
    }
    const observer = new ResizeObserver(place);
    observer.observe(node);
    observer.observe(plot);
    window.addEventListener('scroll', place, true);
    place();
    return {
      update(next) { point = next; place(); },
      destroy() { observer.disconnect(); window.removeEventListener('scroll', place, true); }
    };
  }
</script>

<div class="timeline" class:compact>
  <div class="plot" role="group" aria-label="Playtime over the last seven days" bind:this={plot} onpointerleave={() => hovered=null}>
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs><linearGradient id={uid} x2="0" y2="1">
        <stop stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
      </linearGradient></defs>
      <polygon points={points[0].x + ',100 ' + line + ' ' + points[6].x + ',100'} fill={'url(#'+uid+')'}/>
      <polyline points={line} fill="none" stroke="currentColor" stroke-width={compact ? 1.8 : 2.3} stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    </svg>
    {#each points as d, i}
      <button style:left={i*100/7+'%'} aria-label={label(d)}
        onpointerenter={() => hovered=i}
        onfocus={e => { if (e.currentTarget.matches(':focus-visible')) focused=i; }} onblur={() => focused=null}
        onclick={e => { if (!e.detail || e.pointerType==='touch') focused=i; }}
        onkeydown={e => { if (e.key==='Escape') { hovered=null; focused=null; } }}>
        {#if !compact}<span class="weekday">{weekday(d.start)}</span>{/if}
      </button>
    {/each}
    {#if p}<span class="guide" style:left={p.x+'%'}></span>{/if}
    <i class="point" style:left={(p || points[6]).x+'%'} style:top={(p || points[6]).y+'%'}></i>
    {#if p}
      <div class="anchor" style:left={p.x+'%'} style:top={p.y+'%'} aria-hidden="true">
        {#if p.peak}
          {#key p.peak.game.id}<span class="art"><ActivityIcon game={p.peak.game}/></span>{/key}
        {/if}
        <div class="details" use:position={p}>
          <small>{weekday(p.start)} · {duration(p.seconds)} total</small>
          {#if p.peak}
            <strong>{p.peak.game.name}</strong>
            <span>{slot(p.peak.start)} · {duration(p.peak.game.seconds)}</span>
          {/if}
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  .timeline { color:var(--text); padding-top:74px; padding-bottom:24px; }
  .plot { position:relative; height:94px; }
  .compact { width:100%; padding:0; }
  .compact .plot { height:36px; }
  svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
  button { position:absolute; width:calc(100% / 7); top:-6px; bottom:-20px; border:0; padding:0; border-radius:6px; cursor:crosshair; background:none; }
  .compact button { bottom:-6px; }
  button:hover,button:active { transform:none; background:transparent; }
  button:focus-visible { outline:1px solid var(--muted); }
  .weekday { position:absolute; bottom:0; left:0; right:0; font-size:11px; color:var(--muted); }
  .guide { position:absolute; top:0; bottom:0; border-left:1px dashed #ffffff7a; pointer-events:none; transition:left .16s var(--ease); }
  .point,.anchor { position:absolute; pointer-events:none; transition:top .16s var(--ease),left .16s var(--ease); }
  .point { width:8px; height:8px; border-radius:50%; background:#18191c; border:2px solid currentColor; transform:translate(-50%,-50%); }
  .anchor { z-index:5; }
  .art { display:block; position:absolute; bottom:8px; left:-17px; width:34px; height:34px; border-radius:10px; border:2px solid #fff; box-shadow:0 4px 14px #0009; animation:pop .24s var(--spring); transform-origin:bottom; }
  .details { transition:top .16s var(--ease); position:absolute; display:grid; gap:3px; width:max-content; max-width:195px; padding:9px 12px; background:#24252b; border:1px solid #ffffff20; border-radius:12px; color:white; box-shadow:0 8px 24px #0006; text-align:left; font-size:11px; font-variant-numeric:tabular-nums; }
  .details strong { font-size:13px; overflow-wrap:anywhere; }
  .details small,.details span { font-size:11px; color:#c8c9d0; }
  @keyframes pop { from { opacity:0; transform:scale(.72) translateY(5px); } }
  @media (prefers-reduced-motion:reduce) { .art { animation:none; } .anchor,.point { transition:none; } }
</style>
