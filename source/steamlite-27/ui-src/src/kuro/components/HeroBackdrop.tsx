import { useEffect, useMemo, useState } from "react";
import type { Game } from "../types";
import { api } from "../lib/tauri";
import { BackdropArt } from "./BackdropArt";
import { gameHeroSrc } from "./GameCover";

type Props = {game:Game | null; staticMode?:boolean};

export function HeroBackdrop({ game, staticMode = false }: Props) {
  const [visible, setVisible] = useState(!document.hidden && document.hasFocus());
  const [shots, setShots] = useState<{id:string; urls:string[]}>();
  const [failed, setFailed] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const appid = game?.appid;
  const primary = game ? gameHeroSrc(game) : "";
  const cover = game?.cover_url;
  const legacy = appid ? "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/" + appid + "/library_hero.jpg" : "";

  useEffect(() => {
    const sync = () => setVisible(!document.hidden && document.hasFocus());
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("blur", sync);
    window.addEventListener("focus", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("blur", sync);
      window.removeEventListener("focus", sync);
    };
  }, []);
  useEffect(() => { setFailed([]); setIndex(0); }, [primary, game?.id]);

  // Let the shelf settle before asking for a screenshot reel. Keep the main
  // artwork visible for a full interval even when the store responds instantly.
  useEffect(() => {
    if (!appid || !visible || staticMode) return;
    let current = true;
    const timer = window.setTimeout(async () => {
      const data = await api.getGameDetails(appid);
      if (current && Array.isArray(data?.screenshots)) {
        setShots({id:appid, urls:data.screenshots.slice(0,8)});
      }
    }, 300);
    return () => { current = false; window.clearTimeout(timer); };
  }, [appid, visible, staticMode]);

  const slides = useMemo(() => {
    const valid = (url?:string):url is string => !!url && !failed.includes(url);
    const first = [primary, legacy, cover].find(valid);
    const extras = !staticMode && shots && shots.id === appid ? shots.urls : [];
    return [...new Set([first, ...extras].filter(valid))];
  }, [primary, legacy, cover, appid, shots, failed, staticMode]);

  useEffect(() => {
    if (!visible || staticMode || slides.length < 2) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % slides.length), 8000);
    return () => window.clearInterval(timer);
  }, [visible, staticMode, slides]);

  const src = slides[index] || slides[0] || "";
  return (
    <div className="absolute inset-0 overflow-hidden bg-zinc-950 pointer-events-none">
      <BackdropArt src={src} onFailure={() => setFailed(old => [...old, src])} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to top, var(--bg, #101114) 0%, color-mix(in srgb, var(--bg, #101114) 85%, transparent) 7%, color-mix(in srgb, var(--bg, #101114) 40%, transparent) 19%, transparent 38%)"
      }} />
    </div>
  );
}
