export const resolveImageSrc = (s: string | null | undefined) => s || "";
export const formatPlaytime = (m: number) => m >= 60 ? Math.round(m/60*10)/10 + " h" : m + " min";
export const formatSize = (n: number) => n >= 1073741824 ? (n/1073741824).toFixed(1)+" GB" : n >= 1048576 ? (n/1048576).toFixed(1)+" MB" : "";
export const formatLastPlayed = (t: number, dateOnly = false) => t ? (dateOnly ? "" : "Last played ") + new Date(t < 1e12 ? t*1000 : t).toLocaleDateString() : "Never played";
export type ProtonDbSummary = any;
import { api as steamApi } from "../../lib/state.svelte.js";
import type { GameDetails } from "../types";

// The home slideshow and details page share the same Steam response, even in flight.
const details = new Map<string, {expires:number; result:Promise<GameDetails | null>}>();
function getGameDetails(id:string): Promise<GameDetails | null> {
  if (!/^\d{1,10}$/.test(id)) return Promise.resolve(null);
  const cached = details.get(id);
  if (cached && cached.expires > Date.now()) return cached.result;
  details.delete(id);
  if (details.size >= 24) details.delete(details.keys().next().value!);
  const result = steamApi("game:storeDetails", id).catch(() => null);
  details.set(id, {expires: Date.now() + 300000, result});
  result.then((data: GameDetails | null) => {
    if (!data && details.get(id)?.result === result) details.delete(id);
  });
  return result;
}
export const api = {
  openLink: (url: string) => steamApi("app:openUrl", url),
  getGameDetails,
  getProtonDbSummary: async (_: any) => null
};

export const personaStateLabel = (n: number, game?: string) => game || (n > 0 ? 'Online' : 'Offline');
