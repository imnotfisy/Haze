<script>
 import KuroSurface from '../parts/KuroSurface.svelte';
 import LegacyGamePage from './GamePage.svelte';
 import { S } from '../lib/state.svelte.js';
 const games = $derived(S.games.filter(g => g.id === S.gameId));
</script>
{#if !games.length || S.settings.performanceMode}
 <LegacyGamePage />
{:else}
 <KuroSurface mode="details" {games}/>
{/if}
