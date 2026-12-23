<script>
  import { S, api, toast } from '../lib/state.svelte.js';
  import { useModule, applying } from '../lib/modules.svelte.js';
  import { THEMES } from '../lib/themes.js';
  import { themeOpen } from '../lib/util.js';
  import Seg from '../parts/Seg.svelte';
  import Icon from '../parts/Icon.svelte';
  import ThemePicker from '../parts/ThemePicker.svelte';
  import ModuleEditor from '../parts/ModuleEditor.svelte';
  let tab = $state(S.ui.modTab === 'studio' ? 'studio' : 'themes'), editing = $state(null);
  const tabs = [['themes','Themes'],['studio','Theme Studio']];
  const locked = $derived(!!S.mod);
  const curTheme = $derived(themeOpen(S.settings.theme) ? S.settings.theme || 'default' : 'default');
  async function setTheme(k,v) {
    if (locked) return;
    const label = (THEMES.find(t => t.id === v) || {}).name || 'your theme';
    await applying(k === 'theme' ? 'Applying ' + label : 'Updating your theme', async () => {
      await api('settings:set',{[k]:v}); S.settings = {...S.settings,[k]:v};
      const { applySettings } = await import('../lib/state.svelte.js'); applySettings();
    });
  }
  async function restoreTheme() { await applying('Switching back to your theme', () => useModule(null)); }
  async function done(id) {
    editing = null;
    if (id) await applying('Applying your theme', async () => { if (await useModule(id)) toast('Theme applied.'); });
  }
  function pick(v) { tab = v; }
</script>
{#if editing !== null}
  <div class="page"><ModuleEditor id={editing} onclose={done}/></div>
{:else}
  <div class="page">
    <div class="phead">
      <div class="top rise"><div class="eyebrow">Customise</div><h1 class="title">Make Haze yours</h1><div class="muted">Choose a theme or create your own look.</div></div>
      <div class="bar rise" style="--i:1"><Seg options={tabs} value={tab} label="Customise" onchange={pick}/></div>
    </div>
    {#if tab === 'themes'}
      {#if locked}<div class="lock card"><div class="grow"><b>{S.mod.name || 'Custom theme'} is active</b><p class="muted">Restore your selected theme to choose a preset.</p></div><button class="btn primary" onclick={restoreTheme}>Restore preset</button></div>{/if}
      <ThemePicker cur={curTheme} snow={S.settings.snow !== false} {locked} onpick={id => setTheme('theme',id)} onsnow={v => setTheme('snow',v)}/>
    {:else}
      <section class="card studio rise"><div class="eyebrow">Theme Studio</div><h2>Create your own look</h2>
        <p class="muted">Choose colours, corners, fonts and backgrounds. See your changes in a live app preview.</p>
        <div class="actions"><button class="btn primary" onclick={() => editing = ''}><Icon name="pencil" size={16}/>Open Studio</button>
          {#if S.mod?.id}<button class="btn" onclick={() => editing = S.mod.id}>Edit active theme</button>{/if}
        </div>
      </section>
    {/if}
  </div>
{/if}
<style>
  .top { display:grid; gap:5px; margin-bottom:16px; } .bar { display:flex; margin-bottom:20px; }
  .studio { padding:24px; display:grid; gap:12px; } .actions,.lock { display:flex; align-items:center; gap:12px; flex-wrap:wrap; }
  .lock { padding:16px 20px; margin-bottom:18px; } .lock p { margin:4px 0 0; }
</style>
