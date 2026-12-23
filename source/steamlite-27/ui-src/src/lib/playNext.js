import { played } from './util.js';

// Rank installed games so a forgotten or unplayed title gets a chance to surface.
export function playNextPool(games, hidden = [], now = Date.now()) {
  const excluded = new Set(hidden.map(String));
  return games.filter(g => g.installed && !excluded.has(String(g.id)) && g.id)
    .map(g => {
      const seconds = Math.max(0, Number(played(g)) || 0);
      const last = Number(g.lastPlayed) || 0;
      const age = last ? Math.max(0, (now - (last < 1e12 ? last * 1000 : last)) / 86400000) : Infinity;
      const score = (seconds === 0 ? 100 : seconds < 3600 ? 55 : 0) + Math.min(age, 90) / 3;
      const reason = seconds === 0 ? 'Never played' : age >= 30 ? 'Not played recently' : seconds < 3600 ? 'Less than an hour played' : 'From your installed library';
      return { game: g, score, reason };
    })
    .sort((a,b) => b.score - a.score || String(a.game.name).localeCompare(String(b.game.name)));
}
