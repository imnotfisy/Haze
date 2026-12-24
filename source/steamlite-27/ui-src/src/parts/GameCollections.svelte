<script>
  import { S, saveCollections, toast } from '../lib/state.svelte.js';
  import Icon from './Icon.svelte';
  let { id, compact = false, labeled = false } = $props();
  let open = $state(false), name = $state(''), root = $state();
  const names = $derived(Object.keys(S.collections));
  const contains = n => (S.collections[n] || []).map(String).includes(String(id));
  async function toggle(n) {
    const ids = (S.collections[n] || []).map(String);
    S.collections[n] = contains(n) ? ids.filter(x=>x!==String(id)) : [...ids,String(id)];
    await saveCollections();
  }
  async function create() {
    const n = name.trim();
    if (!n) return;
    if (!S.collections[n]) S.collections[n] = [String(id)];
    else if (!contains(n)) S.collections[n] = [...S.collections[n],String(id)];
    name = '';
    await saveCollections();
  }
  function outside(e) { if (open && !root?.contains(e.target)) open=false; }
</script>
<svelte:window onpointerdown={outside} onkeydown={e=>{if(e.key==='Escape')open=false}}/>
<div class="wrap" class:compact bind:this={root} role="presentation" onclick={e=>e.stopPropagation()}>
  <button class="trigger" class:labeled aria-label="Collections" aria-expanded={open} onclick={()=>open=!open}><Icon name={labeled ? 'layers' : 'folder'} size={17}/>{#if labeled}Collections{/if}</button>
  {#if open}
    <div class="menu">
      {#each names as n}
        <button class="item" role="checkbox" aria-checked={contains(n)} onclick={()=>toggle(n)}>
          <span class:checked={contains(n)}>{#if contains(n)}<Icon name="check" size={12} stroke={3}/>{/if}</span>{n}
        </button>
      {/each}
      <form onsubmit={e=>{e.preventDefault();create()}}>
        <input placeholder="New collection" aria-label="New collection" bind:value={name}/>
        <button aria-label="Create collection" disabled={!name.trim()}><Icon name="plus" size={15}/></button>
      </form>
    </div>
  {/if}
</div>
<style>
  .wrap{position:relative;display:inline-flex}
  .trigger{display:grid;place-items:center;width:48px;height:48px;border:0;border-radius:50%;color:white;background:#08090bbd;cursor:pointer;transition:background .22s,transform .38s var(--spring)}
  .trigger:hover,.trigger[aria-expanded=true]{background:#ffffff25}
  .trigger.labeled{display:flex;gap:8px;width:auto;padding:0 15px;border:1px solid #ffffff26;background:#17191dcc;font-size:14px;font-weight:600}
  .trigger.labeled:hover,.trigger.labeled[aria-expanded=true]{background:#30333a}
  .compact .trigger{width:30px;height:30px;background:#08090bd9}
  .compact .menu{top:calc(100% + 8px)}
  .menu{position:absolute;top:calc(100% + 6px);right:0;z-index:30;width:224px;padding:7px;background:#1b1c1f;border:1px solid #ffffff24;border-radius:12px;box-shadow:0 12px 32px #0008;animation:appear .25s var(--spring)}
  @keyframes appear{from{opacity:0;transform:translateY(-5px) scale(.97)}to{opacity:1;transform:none}}
  .item{display:flex;align-items:center;gap:9px;width:100%;padding:7px 9px;color:#eee;text-align:left;border-radius:7px;font-size:12px}
  .item:hover,form button:hover{background:#ffffff16}
  .item span{width:16px;height:16px;border:1px solid #ffffff55;border-radius:4px;display:grid;place-items:center}
  .item span.checked{background:white;color:#111}
  form{display:flex;gap:5px;align-items:center;margin-top:7px}
  input{height:28px;min-width:0;flex:1;border:1px solid #ffffff20;border-radius:7px;padding:0 8px;background:#ffffff0d;color:white;font-size:12px}
  form button{width:28px;height:28px;display:grid;place-items:center;border-radius:7px;color:#ddd}
</style>
