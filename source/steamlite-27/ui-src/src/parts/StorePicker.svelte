<script>
  import { tick } from 'svelte';
  import { providers } from '../lib/stores.js';
  import StoreLogo from './StoreLogo.svelte';
  let { value, onchange = () => {} } = $props();
  let expanded = $state(false), root = $state(null), trigger = $state(null), focused = $state(0);
  const current = $derived(providers.find(p => p.id === value) || providers[0]);
  const others = $derived(providers.filter(p => p.id !== current.id));
  async function show(last = false) {
    expanded = true;
    focused = last ? others.length - 1 : 0;
    await tick();
    root?.querySelectorAll('[role="option"]')[focused]?.focus();
  }
  function close(restore = false) { expanded = false; if (restore) trigger?.focus(); }
  function choose(p) { onchange(p.id); close(true); }
  function keys(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (['ArrowDown','ArrowUp','Home','End'].includes(e.key)) {
      e.preventDefault();
      focused = e.key === 'Home' ? 0 : e.key === 'End' ? others.length - 1 : (focused + (e.key === 'ArrowDown' ? 1 : -1) + others.length) % others.length;
      root?.querySelectorAll('[role="option"]')[focused]?.focus();
    }
  }
  $effect(() => {
    if (!expanded) return;
    const outside = e => { if (!root?.contains(e.target)) close(); };
    window.addEventListener('pointerdown', outside, true);
    return () => window.removeEventListener('pointerdown', outside, true);
  });
</script>

<div class="picker" bind:this={root} onfocusout={(e) => { if (e.relatedTarget && !root?.contains(e.relatedTarget)) close(); }}>
  <div class="shell" class:expanded>
  <button class="trigger" bind:this={trigger} aria-label={'Choose store, current ' + current.name} aria-haspopup="listbox" aria-expanded={expanded}
    onclick={() => expanded ? close(true) : show()} onkeydown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(e.key === 'ArrowUp'); } }}>
    <StoreLogo provider={current}/><span>{current.name}</span><svg class="chevron" aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="m5 8 5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>
  </button>
  <div class="reveal" inert={!expanded}>
    <div class="clip">
      <div class="menu" role="listbox" aria-label="Stores">
        {#each others as p, i (p.id)}
          <button role="option" aria-selected="false" tabindex={focused === i ? 0 : -1}
            onfocus={() => focused = i} onkeydown={keys} onclick={() => choose(p)}>
            <StoreLogo provider={p}/><span>{p.name}</span>
          </button>
        {/each}
      </div>
    </div>
  </div>
  </div>
</div>

<style>
  .picker { position:relative; z-index:20; width:164px; height:44px; }
  .shell { position:absolute; inset:0 0 auto; border-radius:22px; overflow:hidden; border:1px solid var(--line2); background:#212226; transition:background .24s,border-color .24s,box-shadow .35s; }
  .shell:hover,.expanded { border-color:#ffffff50; background:#27282c; }
  .expanded { box-shadow:var(--shadow-lg); }
  .trigger,.menu button { display:flex; align-items:center; gap:11px; width:100%; padding:0 14px; height:42px; color:var(--text); font-size:13px; font-weight:650; border-radius:21px; }
  .chevron { margin-left:auto; width:18px; height:18px; color:#cacbd1; transform-origin:50% 50%; transition:transform .43s var(--spring); }
  .expanded .chevron { transform:rotate(180deg); }
  .reveal { display:grid; grid-template-rows:0fr; transition:grid-template-rows .38s var(--ease); }
  .expanded .reveal { grid-template-rows:1fr; }
  .clip { min-height:0; overflow:hidden; }
  .menu { margin:0 6px; padding:5px 0 6px; border-top:1px solid #ffffff1f; max-height:min(290px,calc(100vh - 220px)); overflow:auto; overscroll-behavior:contain; opacity:0; transform:translateY(-9px); transition:transform .36s var(--ease),opacity .22s; }
  .expanded .menu { opacity:1; transform:none; animation:sl-focus .36s var(--ease); }
  .menu button { height:39px; padding:0 8px; border-radius:15px; transition:background .2s; }
  .menu button:hover,.menu button:focus-visible { background:#ffffff15; }
  button:focus-visible { outline-offset:-3px; }
</style>
