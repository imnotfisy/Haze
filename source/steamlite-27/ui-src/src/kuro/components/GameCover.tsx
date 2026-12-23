import { useEffect, useMemo, useState } from "react";
import { api } from "../../lib/state.svelte.js";
import type { Game } from "../types";
import { resolveImageSrc } from "../lib/tauri";
import { fallbackArt } from "../lib/fallbackArt";

const STEAM_CDN = "https://cdn.cloudflare.steamstatic.com/steam/apps";

function coverCandidates(game: Game): string[] {
  const raw: string[] = [];
  if (game.cover_url) raw.push(resolveImageSrc(game.cover_url));
  if (game.source === "steam" && /^\d{1,10}$/.test(String(game.appid))) {
    for (const host of [STEAM_CDN, "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps", "https://cdn.akamai.steamstatic.com/steam/apps"]) {
      raw.push(`${host}/${game.appid}/library_600x900.jpg`);
    }
  }
  if (game.icon_url) raw.push(resolveImageSrc(game.icon_url));
  if (game.hero_url) raw.push(resolveImageSrc(game.hero_url));
  raw.push(fallbackArt(game));
  return Array.from(new Set(raw.filter(Boolean)));
}

export function GameCover({ game, className = "absolute inset-0 w-full h-full object-cover" }: { game: Game; className?: string }) {
  const candidates = useMemo(() => coverCandidates(game), [game.id,game.name,game.cover_url,game.hero_url,game.source,game.icon_url,game.appid]);
  const [failed, setFailed] = useState<string[]>([]);
  const [resolved, setResolved] = useState<string[]>([]);
  const [asked, setAsked] = useState(false);
  useEffect(() => { setFailed([]); setResolved([]); setAsked(false); }, [candidates]);
  useEffect(() => {
    if (!asked || game.source !== "steam" || !/^\d{1,10}$/.test(String(game.appid))) return;
    let cancelled = false;
    api("art:resolve", String(game.appid)).then((r: { capsule?: string[] } | null) => {
      if (!cancelled && r?.capsule) setResolved(r.capsule.filter(u => u.startsWith("https://")));
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [asked, game.source, game.appid]);
  const src = [candidates[0], ...resolved, ...candidates.slice(1)].find(u => u && !failed.includes(u));
  return (
    <img
      src={src || fallbackArt(game)}
      alt=""
      loading="lazy" decoding="async"
      draggable={false}
      onLoad={(e) => { const img = e.currentTarget; img.dataset.wide = String(img.naturalWidth / img.naturalHeight > 0.85); }}
      onError={() => { if (src) setFailed(old => [...old, src]); if (game.source === "steam") setAsked(true); }}
      className={className}
    />
  );
}

/** Wide background art for a game (hero, then Steam's, then the cover). */
export function gameHeroSrc(game: Game): string {
  if (game.hero_url) return resolveImageSrc(game.hero_url);
  if (game.source === "steam" && game.appid) return `${STEAM_CDN}/${game.appid}/library_hero.jpg`;
  return resolveImageSrc(game.cover_url) || fallbackArt(game);
}

/** Transparent logo, when the game has one. */
export function gameLogoSrc(game: Game): string | null {
  if (game.logo_url) return resolveImageSrc(game.logo_url);
  if (game.source === "steam" && game.appid) return `${STEAM_CDN}/${game.appid}/logo.png`;
  return null;
}
