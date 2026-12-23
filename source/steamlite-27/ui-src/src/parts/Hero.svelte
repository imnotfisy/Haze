<script>
  import Cover from './Cover.svelte';
  // The top of a profile page: banner (the art of a game, two colours, or your own picture), picture with a level ring, name and a line of text.
  let { name = '', avatar = '', level = 0, tagline = '', eyebrow = '', banner = { mode: 'default' }, bannerImage = '', fav = null, meta, acts } = $props();
  const R = 62, C = 2 * Math.PI * R;
  const ring = $derived(((level % 10) / 10) * C || (level > 0 ? C : 0));            // each level is a tenth of the way round
  const tier = $derived(level >= 100 ? 'gold' : level >= 50 ? 'purple' : level >= 20 ? 'blue' : 'plain');
  const mode = $derived(banner && banner.mode === 'image' && bannerImage ? 'image' : banner && banner.mode === 'gradient' ? 'gradient' : 'default');
  const blur = $derived(Number((banner && banner.blur) || 0)), dim = $derived(Number((banner && banner.dim) || 0));
</script>

<div class="hero rise" style="--i:0">
  <div class="panorama">
  {#if mode === 'image'}<div class="bgi" style="background-image:url({bannerImage}); filter: blur({blur}px); transform: scale({1 + blur / 120})"></div>
  {:else if mode === 'gradient'}<div class="bgi" style="background: linear-gradient({banner.angle ?? 135}deg, {banner.c1}, {banner.c2}); filter: blur({blur}px)"></div>
  {:else if fav}<div class="bg" aria-hidden="true"><Cover g={fav} kind="hero" /></div>{/if}
  <div class="shade" class:flat={mode !== 'default'}></div><div class="dimmer" style="opacity:{dim / 100}"></div>
  </div>
  <div class="hin">
    <div class="avwrap {tier}">
      <svg class="ringsvg" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r={R} class="rt" /><circle cx="70" cy="70" r={R} class="rp" stroke-dasharray="{ring} {C}" transform="rotate(-90 70 70)" /></svg>
      <div class="av">{#if avatar}<img src={avatar} alt="" />{:else}<span>{(name || '?').trim()[0]?.toUpperCase()}</span>{/if}</div>
      {#if level}<span class="lv" title="Steam level">Lv. {level}</span>{/if}
    </div>
    <div class="who">
      {#if eyebrow}<div class="eyebrow">{eyebrow}</div>{/if}
      <h1>{name}</h1>
      {#if tagline}<div class="tag">{tagline}</div>{/if}
      {@render meta?.()}
    </div>
    <div class="acts">{@render acts?.()}</div>
  </div>
</div>

<style>
  .hero { margin-bottom:26px; }
  .panorama { position:relative; isolation:isolate; height:clamp(150px,23vh,290px); border-radius:26px; overflow:hidden; background:radial-gradient(ellipse at 75% 120%,#485573,transparent 65%),linear-gradient(120deg,#171a22,#292e3b); }
  .bg,.bgi,.shade,.dimmer { position:absolute; inset:0; }
  .bg :global(img) { width:100%; height:100%; object-fit:cover; }
  .bgi { background-size:cover; background-position:center; }
  .shade { background:linear-gradient(0deg,#090a0eb0,transparent 68%); }
  .shade.flat { opacity:.5; }
  .dimmer { background:black; }
  .hin { position:relative; margin:-48px 3% 0; display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:start; gap:0 20px; }
  .avwrap { position:relative; width:128px; aspect-ratio:1; border-radius:50%; background:var(--bg); }
  .ringsvg { position:absolute; inset:0; width:100%; height:100%; fill:none; stroke-width:3; stroke-linecap:round; }
  .rt { stroke:#ffffff20; } .rp { stroke:var(--glow); transition:stroke-dasharray .6s var(--ease); }
  .blue .rp { stroke:#77baff; } .purple .rp { stroke:#c2a3ff; } .gold .rp { stroke:#ffd06b; }
  .av { position:absolute; inset:12px; border-radius:50%; overflow:hidden; display:grid; place-items:center; font-size:42px; font-weight:800; background:#303747; }
  .av img { width:100%; height:100%; object-fit:cover; }
  .lv { position:absolute; bottom:-3px; left:50%; translate:-50% 0; white-space:nowrap; padding:4px 10px; background:#f5f5f6; color:#141519; border-radius:20px; font-size:12px; font-weight:750; border:3px solid var(--bg); }
  .who { padding-top:62px; overflow-wrap:anywhere; }
  .eyebrow { color:var(--muted); font-size:11px; text-transform:uppercase; letter-spacing:.13em; font-weight:700; }
  h1 { font-size:clamp(28px,3vw,44px); letter-spacing:-.045em; line-height:1.1; margin:4px 0 9px; }
  .tag { margin-bottom:9px; font-size:15px; }
  .acts { display:flex; gap:8px; flex-wrap:wrap; margin-top:74px; justify-content:end; }
  .acts :global(.btn) { border-radius:99px; height:38px; padding:0 15px; font-size:13px; }
  @media(max-width:1140px) { .acts { grid-column:2/-1; margin-top:14px; justify-content:start; } }
  @media(max-width:700px) { .avwrap { width:90px; } .hin { gap:0 10px; margin-inline:0; } .acts { grid-column:1/-1; } }
</style>
