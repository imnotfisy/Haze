<script>
  import { S, go, goBack, api } from '../lib/state.svelte.js';
  import { tick } from 'svelte';
  import { still, light } from '../lib/motion.js';
  import Icon from './Icon.svelte';
  let { items = [] } = $props();
  const left = $derived(S.settings.navigationLayout === 'left');
  const current = $derived(S.view === 'game' ? 'library' : S.view);
  const selected = $derived(items.findIndex(([id]) => id === current));
  let nav = $state();
  let outline = $state();
  let logo = $state(), socials = $state();
  let dragging = $state(false), dragIndex = $state(-1);
  // Capture the outgoing dock before Svelte changes its orientation. Only the
  // live controls receive input, even when the user reverses mid-animation.
  $effect.pre(() => {
    const side = left, dock = nav;
    if (!dock || dock.classList.contains('left') === side || still()) return;
    const compact = light();
    const duration = compact ? 230 : 460;
    const ease = 'cubic-bezier(.22,1,.32,1)';
    const animations = [];
    const copies = [];
    let cancelled = false;
    function play(node, frames, ms, delay = 0, easing = ease) {
      const animation = node.animate(frames, {duration:ms, delay, easing, fill:'backwards'});
      animations.push(animation);
      return animation;
    }
    const oldLogo = logo.getBoundingClientRect();
    for (const node of [dock, socials]) {
      const rect = node.getBoundingClientRect();
      if (!rect.width) continue;
      const copy = node.cloneNode(true);
      copy.inert = true;
      copy.querySelectorAll('[aria-label]').forEach(b => b.removeAttribute('aria-label'));
      copy.removeAttribute('aria-label');
      copy.setAttribute('aria-hidden','true');
      Object.assign(copy.style, {
        position:'fixed', zIndex:'59', inset:'auto', top:rect.top+'px', left:rect.left+'px',
        width:rect.width+'px', height:rect.height+'px', transform:'none',
        pointerEvents:'none', transformOrigin:side ? 'left center' : 'center top'
      });
      document.body.append(copy);
      copies.push(copy);
      play(copy, [
        {opacity:getComputedStyle(node).opacity, transform:'none'},
        {opacity:0, transform:side ? 'translateX(-18px) scale(.86)' : 'translateY(-24px) scale(.86)'}
      ], duration*.46).onfinish = () => copy.remove();
    }
    tick().then(() => {
      if (cancelled || still()) { copies.forEach(c => c.remove()); return; }
      const dest = logo.getBoundingClientRect();
      play(logo, [{translate:(oldLogo.left-dest.left)+'px 0'}, {translate:'0px 0'}], duration);
      const start = side ? 'inset(0 0 85% 0 round 26px)' : 'inset(0 85% 0 0 round 26px)';
      play(dock, [{opacity:0,clipPath:start}, {opacity:1,clipPath:'inset(0 round 26px)'}], duration*.83, duration*.1);
      const offset = side ? '0 -11px' : '-11px 0';
      if (!compact) dock.querySelectorAll('button').forEach((button,i) => {
        play(button, [{opacity:0,translate:offset},{opacity:1,translate:'0 0'}],
          285, 65+i*24, 'cubic-bezier(.2,1.18,.38,1)');
      });
      play(socials, [{opacity:0,translate:offset},{opacity:1,translate:'0 0'}], duration*.65,duration*.35);
      const page = document.querySelector('main > .view');
      if (page && !compact) play(page, [
        {translate:side ? '-36px 0' : '36px 0',opacity:.68},
        {translate:'0 0',opacity:1}
      ], duration);
    });
    return () => {
      cancelled = true;
      animations.forEach(a => a.cancel());
      copies.forEach(c => c.remove());
    };
  });
  // Keep a single contour alive across the gaps between buttons.
  $effect(() => {
    const path = outline, el = nav;
    if (!left || !path || !el) return;
    let target, frame = 0, last = 0, y = 26, width = 0, height = el.offsetHeight;
    let toY = y, toWidth = 0;

    function draw() {
      const bottom = height - .5;
      // At the ends the shoulder has no room for the usual arc. Keep a
      // full-radius cap and curve its return into the straight rail.
      const atTop = y <= 26.01, atBottom = y >= height-26.01;
      if (width >= .03 && (atTop || atBottom)) {
        const x = 51.5+width;
        // The outer tip stays round on retraction. The lower shoulder
        // shrinks with the available width so it never folds back on itself.
        const r = Math.min(25.5, width*.7);
        const shoulder = Math.min(9, (width-r)/2);
        const join = 26+r+shoulder;
        const cap = 'M26 .5 H'+(26+width)+' A25.5 25.5 0 0 1 '+x+' 26'+
          ' A'+r+' '+r+' 0 0 1 '+(x-r)+' '+(26+r)+
          ' H'+(51.5+shoulder)+' q'+(-shoulder)+' 0 '+(-shoulder)+' '+shoulder+
          ' V'+(bottom-25.5)+' A25.5 25.5 0 0 1 26 '+bottom+
          ' A25.5 25.5 0 0 1 .5 '+(bottom-25.5)+
          ' V26 A25.5 25.5 0 0 1 26 .5 Z';        path.setAttribute('transform', atBottom ? 'translate(0 '+height+') scale(1 -1)' : '');
        path.setAttribute('d', cap);
        return;
      }
      path.removeAttribute('transform');
      if (width < .03) {
        path.setAttribute('d', 'M26 .5 A25.5 25.5 0 0 1 51.5 26 V'+(bottom-25.5)+' A25.5 25.5 0 0 1 26 '+bottom+' H26 A25.5 25.5 0 0 1 .5 '+(bottom-25.5)+' V26 A25.5 25.5 0 0 1 26 .5 Z');
        return;
      }
      const x = 51.5 + width;
      const top = Math.max(0, y-26), base = Math.max(0, height-y-26);
      const a = Math.min(25.5, top*.72), b = Math.min(25.5, base*.72);
      const u = Math.min(9, top-a, width/3), v = Math.min(9, base-b, width/3);
      const upper = 26+a+u, lower = 26+b+v;
      const r = Math.max(0, Math.min(22, (x-upper)/2, (x-lower)/2));
      const d = 'M26 .5 a'+a+' '+a+' 0 0 1 '+a+' '+a+
        ' V'+(.5+top-u)+' q0 '+u+' '+u+' '+u+
        ' H'+(x-r)+' A'+r+' '+r+' 0 0 1 '+x+' '+(y-25.5+r)+
        ' V'+(y+25.5-r)+' A'+r+' '+r+' 0 0 1 '+(x-r)+' '+(y+25.5)+
        ' H'+lower+' q'+(-v)+' 0 '+(-v)+' '+v+
        ' V'+(bottom-b)+' A'+b+' '+b+' 0 0 1 26 '+bottom+
        ' H26 A25.5 25.5 0 0 1 .5 '+(bottom-25.5)+' V26 A25.5 25.5 0 0 1 26 .5 Z';
      path.setAttribute('d', d);
    }

    // A damped spring keeps its velocity when the pointer changes direction.
    let vy = 0, vw = 0;
    function tick(now) {
      let dt = last ? Math.min(.04, Math.max(.001, (now-last)/1000)) : 1/60;
      last = now;
      if (still()) { y = toY; width = toWidth; vy = vw = 0; }
      else {
        const steps = Math.ceil(dt / .008);
        dt /= steps;
        for (let i=0; i<steps; i++) {
          vy += ((toY-y)*190 - vy*25)*dt;
          vw += ((toWidth-width)*150 - vw*23)*dt;
          y += vy*dt;
          width += vw*dt;
          y = Math.max(26, Math.min(height-26, y));
          width = Math.max(0, width);
        }
      }
      if (Math.abs(y-toY) + Math.abs(width-toWidth) < .12 && Math.abs(vy)+Math.abs(vw) < 1) {
        y = toY; width = toWidth; vy = vw = 0;
        frame = last = 0;
      } else frame = requestAnimationFrame(tick);
      draw();
    }

    function move(button) {
      target = button;
      height = el.offsetHeight;
      toWidth = button ? button.querySelector('.label-text').offsetWidth : 0;
      if (button) toY = button.offsetTop + 1 + button.offsetHeight / 2;
      toY = Math.max(26, Math.min(height-26, toY));
      if (!width) y = toY;
      if (!frame) tick(performance.now());
    }
    function enter(event) {
      const button = event.target.closest('button');
      if (button && button !== target && (event.type !== 'focusin' || button.matches(':focus-visible,:hover'))) move(button);
    }
    const leave = () => move(el.querySelector('button:focus-visible'));
    const blur = () => move(el.querySelector('button:hover'));
    const observer = new ResizeObserver(() => move(target));
    observer.observe(el);
    el.querySelectorAll('.label-text').forEach(label => observer.observe(label));
    el.addEventListener('pointerover', enter);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('focusin', enter);
    el.addEventListener('focusout', blur);
    move(el.querySelector('button:hover,button:focus-visible'));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener('pointerover', enter);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('focusin', enter);
      el.removeEventListener('focusout', blur);
    };
  });

  // Drag the selection in either layout. Keep ordinary clicks and keyboard
  // navigation intact until the pointer has moved beyond the drag threshold.
  $effect(() => {
    const el = nav, side = left;
    if (!el) return;
    let press = null, suppressClick = false, clickTimer = 0;
    let frame = 0, last = 0, visual = null, goal = null, velocity = null, targetIndex = -1, metrics = [];
    const buttons = () => [...el.querySelectorAll('button')];
    function paint() {
      el.style.setProperty('--drag-x', visual.x+'px');
      el.style.setProperty('--drag-y', visual.y+'px');
      el.style.setProperty('--drag-w', visual.w+'px');
      const center = side ? visual.y + (metrics[0]?.h || 0)/2 : visual.x + visual.w/2;
      let distance = Infinity;
      metrics.forEach((b,i) => {
        const c = side ? b.y+b.h/2 : b.x+b.w/2;
        if (Math.abs(c-center) < distance) { distance = Math.abs(c-center); dragIndex = i; }
      });
    }
    function follow(now) {
      frame = 0;
      if (!visual || !goal) return;
      let dt = last ? Math.min(.04, Math.max(.001,(now-last)/1000)) : 1/60;
      last = now;
      if (still()) { visual = {...goal}; velocity = {x:0,y:0,w:0}; }
      else {
        const steps = Math.ceil(dt/.008);
        dt /= steps;
        for (let i=0; i<steps; i++) for (const k of ['x','y','w']) {
          velocity[k] += ((goal[k]-visual[k])*165 - velocity[k]*24)*dt;
          visual[k] += velocity[k]*dt;
        }
      }
      paint();
      const moving = ['x','y','w'].some(k => Math.abs(goal[k]-visual[k]) > .1 || Math.abs(velocity[k]) > 1);
      if (moving) frame = requestAnimationFrame(follow);
      else { visual = {...goal}; paint(); last = 0; }
    }
    function startFollow() {
      metrics = buttons().map(b => {
        const r = b.getBoundingClientRect();
        return {x:b.offsetLeft,y:b.offsetTop,w:b.offsetWidth,h:b.offsetHeight,
          center:side ? r.top+r.height/2 : r.left+r.width/2};
      });
      const selection = el.querySelector('.selection');
      const style = selection && getComputedStyle(selection);
      const matrix = new DOMMatrixReadOnly(style?.transform === 'none' ? undefined : style?.transform);
      visual = {x:matrix.m41, y:matrix.m42, w:parseFloat(style?.width) || 44};
      velocity = {x:0,y:0,w:0};
      goal = {...visual};
      paint();
    }
    function down(e) {
      if (e.button !== 0 || !e.isPrimary) return;
      const button = e.target.closest('button');
      if (!button || !el.contains(button)) return;
      press = { id:e.pointerId, x:e.clientX, y:e.clientY, moving:false };
    }
    function position(e) {
      const list = metrics;
      if (!list.length) return;
      const centers = list.map(b => b.center);
      const p = side ? e.clientY : e.clientX;
      let lo = 0;
      while (lo < centers.length-2 && p > centers[lo+1]) lo++;
      const hi = Math.min(lo+1, centers.length-1);
      const t = hi === lo ? 0 : Math.max(0, Math.min(1, (p-centers[lo])/(centers[hi]-centers[lo])));
      const mix = (a,b) => a+(b-a)*t;
      targetIndex = t < .5 ? lo : hi;
      goal = {
        x:mix(list[lo].x,list[hi].x),
        y:mix(list[lo].y,list[hi].y),
        w:mix(list[lo].w,list[hi].w)
      };
      if (still()) { visual = {...goal}; paint(); }
      else if (!frame) frame = requestAnimationFrame(follow);
    }
    function move(e) {
      if (!press || press.id !== e.pointerId) return;
      if (!press.moving) {
        if (Math.hypot(e.clientX-press.x,e.clientY-press.y) < 5) return;
        press.moving = true;
        startFollow();
        dragging = true;
        el.setPointerCapture(e.pointerId);
      }
      e.preventDefault();
      position(e);
    }
    function finish(e, commit) {
      if (!press || (e.pointerId !== undefined && e.pointerId !== press.id)) return;
      const p = press;
      press = null;
      if (!p.moving) return;
      if (commit) position(e);
      const index = targetIndex;
      cancelAnimationFrame(frame);
      frame = last = 0;
      if (commit && items[index]) {
        const button = buttons()[index];
        el.style.setProperty('--x', button.offsetLeft+'px');
        el.style.setProperty('--y', button.offsetTop+'px');
        el.style.setProperty('--w', (side ? button.offsetHeight : button.offsetWidth)+'px');
        go(items[index][0]);
      }
      suppressClick = true;
      clearTimeout(clickTimer);
      clickTimer = setTimeout(() => suppressClick = false, 300);
      dragging = false;
      dragIndex = -1;
      if (el.hasPointerCapture(p.id)) el.releasePointerCapture(p.id);
    }
    const up = e => finish(e, true);
    const cancel = e => finish(e, false);
    const key = e => { if (e.key === 'Escape') cancel(e); };
    const click = e => {
      if (suppressClick && e.detail) {
        suppressClick = false;
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('click', click, true);
    window.addEventListener('pointermove', move, {passive:false});
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
    el.addEventListener('lostpointercapture', cancel);
    window.addEventListener('keydown', key);
    return () => {
      clearTimeout(clickTimer);
      cancelAnimationFrame(frame);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('click', click, true);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
      el.removeEventListener('lostpointercapture', cancel);
      window.removeEventListener('keydown', key);
      dragging = false;
      dragIndex = -1;
    };
  });

  // Measure only when content, navigation layout or label metrics change.
  $effect(() => {
    const el = nav, index = selected, side = left;
    if (!el) return;
    const buttons = [...el.querySelectorAll('button')];
    const layout = () => {
      const active = buttons[index];
      const widths = side ? buttons.map(b => b.querySelector('.label-text').offsetWidth) : [];
      const size = side ? buttons[0]?.offsetHeight : 0;
      const x = active?.offsetLeft, y = active?.offsetTop;
      const width = side ? size : active?.offsetWidth;
      widths.forEach((w, i) => buttons[i].style.setProperty('--label-width', w + 'px'));
      if (!active) return;
      el.style.setProperty('--x', x + 'px');
      el.style.setProperty('--y', y + 'px');
      el.style.setProperty('--w', width + 'px');
      el.style.setProperty('--expanded', side ? (width + widths[index]) + 'px' : width + 'px');
    };
    layout();
    const resize = new ResizeObserver(layout);
    resize.observe(el);
    for (const button of buttons) resize.observe(side ? button.querySelector('.label-text') : button);
    return () => resize.disconnect();
  });
</script>

<div class="rail" class:shown={left} aria-hidden="true"></div>
<button bind:this={logo} class="logo" class:side={left} aria-label="Haze home" title="Haze home" onclick={() => go('home')}>
  <img src="/icon.png" alt="" draggable="false" />
</button>
{#if left && (S.view === 'game' || S.view === 'player')}
  <button class="rail-back" aria-label="Back" title="Back" onclick={goBack}><Icon name="back" size={19}/></button>
{/if}
<nav class:left class:dragging aria-label="Main navigation" bind:this={nav}>
  {#if left}<svg class="outline" aria-hidden="true"><path bind:this={outline} /></svg>{/if}
  {#key left}{#if selected >= 0}<span class="selection" aria-hidden="true"></span>{/if}{/key}
  {#each items as [id, label, icon], i (id)}
    <button class:active={dragging ? dragIndex === i : current === id} aria-label={label} aria-current={current === id ? 'page' : undefined} onclick={() => go(id)}>
      <span class="glyph"><Icon name={icon} size={20} /></span>
      <span class="label"><span class="label-text">{label}</span></span>
    </button>
  {/each}
</nav>
  <div bind:this={socials} class="socials" class:inline={!left} role="group" aria-label="Haze community">
    <button class="discord" aria-label="Discord server" title="Discord server" onclick={() => api('app:openUrl', 'https://discord.com/invite/kBzXWQevw5')}><Icon name="discord" size={20} /></button>
    <button class="tiktok" aria-label="TikTok" title="TikTok" onclick={() => api('app:openUrl', 'https://www.tiktok.com/@imnotfisy')}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2c.3 2.8 1.8 4.5 4.4 4.7v3.2a8 8 0 0 1-4.4-1.3v7.1a6.4 6.4 0 1 1-6.4-6.4c.4 0 .8 0 1.2.1v3.3a3.2 3.2 0 1 0 2 3V2z"/></svg>
    </button>
  </div>


<style>
  .logo { width:38px; height:38px; flex:none; display:grid; place-items:center; border-radius:50%; transition:transform .38s cubic-bezier(.2,1.4,.4,1); }
  .logo img { width:34px; height:34px; border-radius:50%; }
  .logo:hover { transform:scale(1.08); }
  nav { position:relative; flex:none; display:flex; align-items:center; gap:2px; padding:4px; border-radius:999px; background:#08090b; border:1px solid #ffffff18; }
  nav button { position:relative; display:flex; align-items:center; height:35px; padding:0 12px; border-radius:999px; color:#bbbcc3; font-size:13px; font-weight:650; white-space:nowrap; transition:background .22s, color .2s, transform .35s cubic-bezier(.2,1.25,.4,1); }
  nav button:hover { background:#ffffff18; color:white; }

  nav button.active { background:transparent; color:#111216; }
  .glyph { display:grid; place-items:center; flex:none; }
  nav:not(.left) .glyph { display:none; }
  .rail { position:fixed; inset:0 auto 0 0; width:76px; background:linear-gradient(#15171b,#0e1013); border-right:1px solid #ffffff14; pointer-events:none; }
  .rail { transform:translateX(-100%); transition:transform .4s cubic-bezier(.22,1,.32,1); }
  .rail.shown { transform:translateX(0); }
  @media(prefers-reduced-motion:reduce) { .rail { transition:none; } }
  .rail-back { position:fixed; top:61px; left:19px; width:38px; height:38px; display:grid; place-items:center; border:1px solid var(--line2); border-radius:50%; background:#ffffff09; z-index:72; transition:background .24s,transform .38s var(--spring); animation:sl-focus .3s; }
  .rail-back:hover { background:#ffffff1c; transform:translateX(-2px); }
  @media(max-height:620px) { .rail-back { top:48px; height:30px; width:30px; left:23px; } }
  .logo.side { position:fixed; top:16px; left:19px; z-index:72; }
  nav.left { --size:44px; --gap:9px; position:fixed; top:50%; transform:translateY(-50%); left:12px; z-index:71; width:52px; flex-direction:column; align-items:flex-start; gap:var(--gap); padding:3px calc((50px - var(--size)) / 2); background:#101215; border:1px solid #ffffff45; border-radius:30px; overflow:visible; }
  nav.left { background:transparent; border-color:transparent; }
  .outline { position:absolute; top:-1px; left:-1px; width:52px; height:100%; overflow:visible; pointer-events:none; fill:#101215; stroke:#ffffff48; }
  .socials { position:fixed; z-index:72; bottom:20px; left:12px; width:52px; display:flex; flex-direction:column; align-items:center; gap:6px; }
  .socials button { display:grid; place-items:center; width:36px; height:36px; border-radius:50%; color:#aeb2bc; background:#181b20; border:1px solid #ffffff20; transition:color .2s, background .2s, transform .3s var(--spring); }
  .socials button:hover, .socials button:focus-visible { color:white; background:#343841; transform:scale(1.08); }
  .socials .discord:hover { background:#5865f2; }
  .socials .tiktok:hover { background:#343841; }
  .socials:not(.inline)::before { content:""; width:24px; height:1px; margin-bottom:7px; background:#ffffff21; }
  .selection {
    position:absolute; inset:0 auto auto 0; height:35px; width:var(--w); border-radius:999px;
    background:#f4f4f5; pointer-events:none; transform:translate(var(--x),var(--y));
    transition:transform .62s cubic-bezier(.22,.85,.28,1.05), width .52s cubic-bezier(.24,.8,.3,1);
  }
  nav.left .selection { height:var(--size); }
  nav.left:not(.dragging):has(button.active:is(:hover,:focus-visible)) .selection { width:var(--expanded); }
  nav button { touch-action:none; user-select:none; }
  nav.dragging .selection {
    transform:translate(var(--drag-x),var(--drag-y));
    width:var(--drag-w);
    transition:none;
  }
  nav.left.dragging { background:#101215; border-color:#ffffff48; }
  nav.left.dragging .outline { opacity:0; }
  nav.left.dragging .selection { width:var(--size); }
  nav.left.dragging button { width:var(--size); background:transparent; }
  nav.left.dragging .label { opacity:0; }
  nav:not(.left) button.active { transition:color .15s .06s; }
  nav.left button.active { transition-delay:0s,0s,.07s; }
  nav.left button { position:relative; z-index:1; display:flex; flex:none; align-items:center; width:var(--size); height:var(--size); padding:0; gap:0; background:transparent; color:#aeb2bc; border-radius:999px; overflow:hidden; transition:width .52s cubic-bezier(.22,.85,.28,1), background-color .25s, color .25s; }
  nav.left .glyph { width:var(--size); height:var(--size); }
  nav.left button.active { background:transparent; color:#15171b; }
  nav.left button:hover, nav.left button:focus-visible { width:calc(var(--size) + var(--label-width, 100px)); background:#292d34; color:#f4f4f5; z-index:3; }
  nav.left button.active:hover, nav.left button.active:focus-visible { background:transparent; color:#15171b; }
  nav.left .label { display:block; flex:none; opacity:0; transform:translateX(-6px); filter:blur(var(--soft-in)); transition:opacity .32s var(--ease), filter .4s var(--ease), transform .55s cubic-bezier(.22,.85,.28,1); }
  nav.left .label-text { display:block; width:max-content; padding-right:16px; }
  nav.left button:hover .label, nav.left button:focus-visible .label { opacity:1; transform:translateX(0); filter:none; }
  @media(max-height:620px) { nav.left { --size:36px; --gap:3px; } .logo.side { top:10px; } .socials { bottom:10px; gap:4px; } .socials button { width:30px; height:30px; } }
  @media(max-height:460px) { .socials:not(.inline)::before { display:none; } .socials { flex-direction:row; justify-content:center; bottom:6px; gap:2px; } .socials button { width:26px; height:26px; } }
  .socials.inline { position:static; flex:none; width:auto; flex-direction:row; gap:6px; }
  .inline button { width:36px; height:36px; background:#090a0c; }
  @media(max-width:850px) { .inline button { width:30px; height:30px; } }
  @media(max-width:720px) { .inline { gap:2px; } .inline button { width:26px; height:26px; } }
  @media(max-width:1110px) { nav:not(.left) button { padding:0 8px; } nav:not(.left) .glyph { display:grid; } nav:not(.left) .label { display:none; } }
  @media(max-width:740px) {
    nav:not(.left) button { padding:0 4px; }
  }
</style>



