import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Game } from "../types";
import { useI18n } from "../lib/i18n";
import { GameCover } from "./GameCover";

interface HomeShelfProps {
  games: Game[];
  selectedId: string | null;
  runningGameIds: Set<string>;
  onSelect: (game: Game) => void;
  onPlay: (game: Game) => void;
  onOpenLibrary: () => void;
}

/** Row of covers under the home hero, as in the fullscreen mode. */
export function HomeShelf({ games, selectedId, runningGameIds, onSelect, onPlay, onOpenLibrary }: HomeShelfProps) {
  const { pick } = useI18n();
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({overflow:false, left:false, right:false});
  useEffect(() => {
    const el = track.current, outer = frame.current;
    if (!el || !outer) return;
    const update = () => {
      const cards = [...el.children] as HTMLElement[];
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      const natural = cards.reduce((n, card) => n + card.offsetWidth, 0) + Math.max(0, cards.length - 1) * gap + 16;
      const overflow = natural > outer.clientWidth;
      const left = el.scrollLeft > 2;
      const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
      setEdges(old => old.overflow === overflow && old.left === left && old.right === right ? old : {overflow,left,right});
    };
    const observer = new ResizeObserver(update);
    observer.observe(outer);
    observer.observe(el);
    el.addEventListener("scroll", update, {passive:true});
    update();
    return () => { observer.disconnect(); el.removeEventListener("scroll", update); };
  }, [games.length]);
  function scroll(direction:number) {
    const el = track.current;
    if (!el) return;
    const reduced = document.documentElement.dataset.motion === "reduced" || matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({left:direction * Math.max(120, el.clientWidth * .8), behavior:reduced ? "instant" : "smooth"});
  }
  if (games.length === 0) return null;

  return (
    <section className="w-full">
      <div className="flex items-center justify-between mb-3 pr-1">
        <h2 className="text-sm font-semibold text-white/85 drop-shadow">
          {pick("Joués récemment", "Recently played", "Jugados recientemente", "Zuletzt gespielt", "Ostatnio grane")}
        </h2>
        <button
          type="button"
          onClick={onOpenLibrary}
          className="inline-flex items-center gap-1 text-xs font-medium text-white/55 hover:text-white transition"
        >
          {pick("Tout voir", "See all", "Ver todo", "Alle anzeigen", "Zobacz wszystko")}
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="home-shelf" ref={frame}>
      <div className={`home-shelf-frame ${edges.overflow ? "has-arrows" : ""}`}>
      <button type="button" className="shelf-arrow" aria-label="Scroll recently played left" disabled={!edges.left} onClick={() => scroll(-1)}><ChevronLeft size={19}/></button>
      <div ref={track} className="home-shelf-track">
        {games.map((game) => {
          const active = game.id === selectedId;
          return (
            <button
              key={game.id}
              type="button"
              data-pad-card
              onClick={() => onSelect(game)}
              onDoubleClick={() => onPlay(game)}
              title={game.name}
              className={`relative shrink-0 w-[clamp(112px,9vw,172px)] aspect-[2/3] rounded-xl overflow-hidden bg-zinc-900 transition-[transform,opacity,box-shadow] duration-200 ${
                active
                  ? "ring-2 ring-inset ring-white shadow-[0_14px_30px_rgba(0,0,0,0.6)]"
                  : "opacity-75 hover:opacity-100 "
              }`}
            >
              <GameCover game={game} />
              {runningGameIds.has(game.id) && (
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-white text-zinc-950 text-[9px] font-semibold">
                  {pick("En cours", "Running", "En curso", "Läuft", "Uruchomiona")}
                </span>
              )}
              <span data-pad-action="play" className="hidden" onClick={(e) => { e.stopPropagation(); onPlay(game); }} />
            </button>
          );
        })}
      </div>
      <button type="button" className="shelf-arrow" aria-label="Scroll recently played right" disabled={!edges.right} onClick={() => scroll(1)}><ChevronRight size={19}/></button>
      </div>
      </div>
    </section>
  );
}
