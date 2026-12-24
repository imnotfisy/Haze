<script>
  import { onMount } from 'svelte';
  import { fade, scale, slide } from 'svelte/transition';
  import { expoOut, cubicOut } from 'svelte/easing';
  import { S, api, installUpdate } from '../lib/state.svelte.js';
  import { bytes, releaseSections, updateVersion } from '../lib/util.js';
  import { still, light } from '../lib/motion.js';
  import Icon from './Icon.svelte';

  let dialog, title;
  const offer = $derived(S.update);
  const release = $derived(updateVersion(offer.buildVersion || offer.version));
  const installed = $derived(updateVersion(S.buildVersion || S.version));
  const size = $derived(Number.isFinite(offer.size) && offer.size > 0 ? bytes(offer.size) : '');
  const notes = $derived(releaseSections(offer.notes));
  const downloading = $derived(S.updateState === 'downloading');
  const opening = $derived(S.updateState === 'opening');
  const downloaded = $derived(S.updateState === 'ready' || opening);
  const status = $derived(downloaded ? 'Update downloaded' : downloading ? 'Downloading update' : 'Update available');
  let expanded = $derived(notes.sections.map(() => false));
  const allOpen = $derived(expanded.every(Boolean));

  function hide() { S.updateHidden = true; }
  function revealGroup(event) {
    const group = event.currentTarget.parentElement;
    // Leave the reader in place when expanding every section at once.
    if (!group.contains(document.activeElement)) return;
    const tall = group.offsetHeight > group.closest('section').clientHeight;
    group.scrollIntoView({ block: tall ? 'start' : 'nearest', behavior: still() ? 'instant' : 'smooth' });
  }
  function followLink(event) {
    const link = event.target.closest('a[data-u]');
    if (!link) return;
    event.preventDefault();
    api('app:openUrl', link.dataset.u);
  }

  onMount(() => {
    dialog.showModal();
    title.focus({ preventScroll: true });
    dialog.addEventListener('click', followLink);
    return () => {
      dialog.removeEventListener('click', followLink);
      dialog.close();
    };
  });
</script>

{#snippet body(blocks)}
  <div class="copy">
    {#each blocks as block}
      {#if block.t === 'li'}
        <p class="bullet">{@html block.html}</p>
      {:else if block.t === 'h'}
        <h4>{@html block.html}</h4>
      {:else if block.t === 'img'}
        <a href={block.src} data-u={block.src}>{block.alt || 'View image'} <Icon name="ext" size={13} /></a>
      {:else}
        <p>{@html block.html}</p>
      {/if}
    {/each}
  </div>
{/snippet}

<dialog bind:this={dialog} aria-labelledby="release-title" class:light={light()} class:long={notes.sections.length >= 7}
  oncancel={e => { e.preventDefault(); hide(); }}
  onoutroend={() => dialog.close()}
  onpointerdown={e => { if (e.target === dialog) hide(); }}
  in:scale={{ start: .965, duration: still() ? 0 : 340, easing: expoOut }}
  out:fade={{ duration: still() ? 0 : 140 }}>
  <header>
    <svg class="ribbons" viewBox="0 0 580 150" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".65">
      {#each Array(22) as _, i}
        <path d={'M175 ' + (180 + i*2) + ' C330 ' + (181 - i*6) + ' 390 ' + (-12 + i*9) + ' 595 ' + (-12 + i*5)} />
      {/each}
    </svg>
    <img class="mark" src="/icon.png" alt="" />
    <button class="close" aria-label="Close update" onclick={hide}><Icon name="x" size={16} /></button>
    <div class="status" role="status">{status}</div>
    <h2 id="release-title" bind:this={title} tabindex="-1">
      Haze {release.number}
      {#if release.channel}<span>{release.channel}</span>{/if}
    </h2>
    <div class="meta">
      {#if installed.label}<span>Installed {installed.label}</span>{/if}
      {#if size}<span>{size} download</span>{/if}
    </div>
  </header>

  <!-- svelte-ignore a11y_no_noninteractive_tabindex (allows keyboard scrolling of long plain-text notes) -->
  <section aria-label="Release notes" tabindex="0">
    <div class="heading">
      <h3>What’s new</h3>
      {#if notes.sections.length}
        <button class="expand" onclick={() => expanded = expanded.map(() => !allOpen)}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      {/if}
    </div>
    {#if notes.intro.length}
      {@render body(notes.intro)}
    {:else if !notes.sections.length}
      <p class="muted">No release notes were provided for this update.</p>
    {/if}
    {#if notes.sections.length}
      <div class="sections">
        {#each notes.sections as group, i}
          <div class="group">
            <button class="disclosure" aria-expanded={expanded[i]} onclick={() => expanded = expanded.map((open, j) => j === i ? !open : open)}>
              <span>{@html group.title}</span>
              <Icon name="down" size={17} />
            </button>
            {#if expanded[i]}
              <div class="details" onintroend={revealGroup} transition:slide={{ duration: still() ? 0 : 220, easing: cubicOut }}>
                {@render body(group.body)}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    {/if}
  </section>

  <footer>
    {#if downloading || opening}
      <div class="progress">
        <div class="label" role="status">{opening ? 'Opening installer…' : S.updatePct === 100 ? 'Checking download…' : 'Downloading…'} <b>{opening ? 100 : S.updatePct}%</b></div>
        <div class="track" role="progressbar" aria-label="Download progress" aria-valuenow={opening ? 100 : S.updatePct}>
          <i style:transform={'scaleX(' + (opening ? 1 : S.updatePct / 100) + ')'}></i>
        </div>
      </div>
      <button class="btn" onclick={hide}>Hide</button>
    {:else}
      {#if S.updateError}
        <div class="error" role="alert">{S.updateError}</div>
      {:else}
        <p>Haze will close to install the update.<br /> You’ll keep your games and settings.</p>
      {/if}
      <div class="actions">
        <button class="btn" onclick={hide}>Later</button>
        <button class="btn primary" onclick={installUpdate}>
          <Icon name={downloaded ? 'ext' : S.updateError ? 'sync' : 'download'} size={17} stroke={2} />
          {downloaded ? 'Open installer' : S.updateError ? 'Try again' : 'Update now'}
        </button>
      </div>
    {/if}
  </footer>
</dialog>

<style>
  dialog {
    --gutter: 28px;
    margin: auto;
    width: min(586px, calc(100vw - 36px));
    max-width: none;
    max-height: min(680px, calc(100dvh - 48px));
    grid-template-rows: auto minmax(0, 1fr) auto;
    border-radius: 25px;
    border: 1px solid var(--line2);
    color: var(--text);
    background: #18191d;
    box-shadow: var(--shadow-lg);
    overflow: hidden;
  }
  dialog[open] { display: grid; }
  dialog::backdrop { background: #06070bbd; }
  dialog:not(.light)::backdrop { backdrop-filter: blur(7px); animation: dim .25s var(--ease); }
  @keyframes dim { from { opacity: 0; } }
  header {
    isolation: isolate; position: relative; overflow: hidden;
    padding: 25px var(--gutter); border-bottom: 1px solid var(--line);
    background: radial-gradient(ellipse 52% 170% at 79% 15%, #475262 0%, #2c323d 40%, transparent 85%), linear-gradient(115deg, #1d1f25, #18191e);
  }
  .ribbons, .mark { position: absolute; z-index: -1; pointer-events: none; }
  .ribbons { inset: 0; width: 100%; height: 100%; color: #d4e5ff3b; mask-image: linear-gradient(100deg, transparent 41%, black 77%); }
  .mark { width: 135px; right: 57px; top: 50%; transform: translateY(-50%); filter: drop-shadow(0 8px 12px #090c1266); }
  .close { position: absolute; top: 15px; right: 15px; display: grid; place-items: center; width: 31px; height: 31px; border-radius: 50%; background: #10111466; color: #d8dce4; border: 1px solid var(--line); transition: background .2s, color .2s; }
  .close:hover { color: white; background: #101114cc; }
  .status, .meta, h2 { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .status { gap: 9px; font-weight: 600; font-size: 13px; color: #d2d5dc; }
  .status::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: var(--good); box-shadow: 0 0 0 4px #3ddc9714; }
  h2 { margin: 8px 0 9px; font-size: 34px; line-height: 1.14; letter-spacing: -.045em; font-weight: 750; outline: none; }
  h2 span { border-radius: 99px; background: #c0d3f012; color: #dbe5f4; border: 1px solid #c0d3f034; font-size: 12px; font-weight: 650; letter-spacing: 0; padding: 5px 10px; }
  .meta { color: var(--muted); font-size: 13px; gap: 4px 9px; }
  .meta span + span::before { content: '·'; margin-right: 9px; }
  section { overflow-y: auto; min-height: 0; overscroll-behavior: contain; padding: 20px var(--gutter) 24px; outline-offset: -3px; }
  .heading, .disclosure, .label { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .heading { margin-bottom: 8px; }
  h3 { font-size: 18px; letter-spacing: -.025em; }
  .expand { font-size: 12px; font-weight: 600; color: var(--muted); padding: 5px 9px; border-radius: 20px; margin-right: -9px; transition: color .18s, background .18s; }
  .expand:hover, .disclosure:hover { color: white; background: var(--s2); }
  .copy { display: grid; gap: 10px; color: var(--muted); font-size: 13.5px; line-height: 1.55; user-select: text; overflow-wrap: anywhere; }
  .copy h4, .copy :global(b) { color: var(--text); font-weight: 650; }
  .copy h4:not(:first-child) { margin-top: 7px; }
  .copy :global(code) { background: var(--s2); padding: 1px 4px; border-radius: 4px; font-size: 12px; }
  .copy :global(a) { color: var(--text); text-decoration: underline; text-underline-offset: 3px; }
  .bullet { position: relative; padding-left: 15px; }
  .bullet::before { content: ''; position: absolute; width: 4px; height: 4px; top: .63em; left: 1px; border-radius: 50%; background: var(--faint); }
  .sections { margin-top: 15px; border-radius: 15px; overflow: hidden; border: 1px solid var(--line); background: var(--s1); }
  .group { scroll-margin-block: 12px; }
  .group + .group { border-top: 1px solid var(--line); }
  .disclosure { width: 100%; text-align: left; padding: 11px 15px; font-weight: 600; font-size: 13.5px; transition: background .2s; overflow-wrap: anywhere; outline-offset: -3px; }
  .disclosure :global(svg) { color: var(--muted); flex: none; transition: transform .26s var(--ease); }
  .disclosure[aria-expanded=true] :global(svg) { transform: rotate(180deg); }
  .details { padding: 2px 15px 18px; }
  footer { display: flex; align-items: center; gap: 16px; padding: 18px var(--gutter); background: #1c1d22; border-top: 1px solid var(--line); }
  footer p, .error { flex: 1; font-size: 12.5px; color: var(--muted); }
  .error { color: var(--bad); overflow-wrap: anywhere; max-height: 76px; overflow-y: auto; user-select: text; }
  .actions { display: flex; gap: 9px; margin-left: auto; }
  footer .btn { border-radius: 99px; font-size: 13.5px; padding-inline: 18px; }
  footer .btn:not(.primary) { background: var(--s1); border-color: var(--line2); }
  footer .btn:not(.primary):hover { background: var(--s3); }
  footer .btn.primary:hover { background: white; }
  .progress { flex: 1; }
  .label { font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .track { height: 6px; margin-top: 9px; border-radius: 8px; background: var(--s3); overflow: hidden; }
  .track i { display: block; height: 100%; background: var(--accent); transform-origin: left; transition: transform .22s var(--ease); }
  .long header { padding-block: 20px; }
  .long section, .long footer { padding-block: 16px; }
  .long .heading { margin-bottom: 6px; }
  .long .sections { margin-top: 12px; }
  .long .disclosure { padding-block: 9px; }
  .long .mark { width: 121px; }
  @media (max-width: 560px), (max-height: 520px) {
    dialog { --gutter: 18px; max-height: calc(100dvh - 24px); }
    dialog header, dialog section, dialog footer { padding-block: 14px; }
    h2 { font-size: 28px; margin: 4px 0 6px; }
    dialog .mark, .long .mark { width: 98px; right: 50px; }
  }
  @media (max-width: 540px) {
    footer { flex-wrap: wrap; gap: 10px; }
    footer p, .error { flex-basis: 100%; }
    footer br { display: none; }
    .mark { display: none; }
    .actions { width: 100%; }
    .actions .primary { flex: 1; }
    footer .btn { padding-inline: 14px; }
  }
</style>
