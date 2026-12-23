<script>
 import KuroSurface from '../parts/KuroSurface.svelte';
 import LegacyLibrary from './Library.svelte';
 import AddGame from '../parts/AddGame.svelte';
 import { S } from '../lib/state.svelte.js';
 let adding = $state(false);
 const hidden = $derived(new Set(S.hidden));
 const games = $derived(S.games.filter(g => !hidden.has(g.id)));
</script>
{#key S.collectionRequest}
{#if S.settings.performanceMode}
 <LegacyLibrary />
{:else}
 <KuroSurface mode="library" {games} onAdd={() => adding = true}/>
{/if}
{/key}
{#if adding}<AddGame onclose={() => adding = false}/>{/if}
