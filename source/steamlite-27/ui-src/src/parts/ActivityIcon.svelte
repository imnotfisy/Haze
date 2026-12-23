<script>
  import { S } from '../lib/state.svelte.js';
  import Cover from './Cover.svelte';
  let { game } = $props();
  const item = $derived(S.games.find(g => String(g.id) === game.id) ||
    { ...game, nonSteam: !/^\d+$/.test(game.id) });
  const src = $derived(/^[a-f0-9]{40}$/i.test(item.iconHash || '') && /^\d+$/.test(item.id)
    ? 'https://media.steampowered.com/steamcommunity/public/images/apps/' + item.id + '/' + item.iconHash + '.jpg'
    : '');
  let failed = $state('');
</script>

<span class="badge-art" aria-hidden="true">
  {#if src && failed !== src}
    <img {src} alt="" draggable="false" onerror={() => failed = src} />
  {:else}
    <Cover g={item}/>
  {/if}
</span>

<style>
  .badge-art { position:relative; display:block; width:100%; height:100%; overflow:hidden; border-radius:inherit; background:var(--s2); }
  img { display:block; width:100%; height:100%; object-fit:cover; }
  .badge-art :global(.ph span) { font-size:15px; }
</style>
