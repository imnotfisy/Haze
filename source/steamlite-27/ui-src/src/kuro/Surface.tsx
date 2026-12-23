import { createRoot, type Root } from "react-dom/client";
import { HeroBackdrop } from "./components/HeroBackdrop";
import { HeroDetails } from "./components/HeroDetails";
import { HomeShelf } from "./components/HomeShelf";

import { GameDetailsView } from "./components/GameDetailsView";
import { LibraryGrid } from "./components/LibraryGrid";
import { I18nProvider } from "./lib/i18n";
export function createSurface(el: HTMLElement): Root { return createRoot(el); }
export function Surface(p: any) {
 const selected = p.games?.find((g: any) => g.id === p.selectedId) || p.games?.[0] || null;
 const running = !!selected && p.runningId === selected.id;
 return <I18nProvider language="en">
   {
    p.mode === "details" && selected ? <GameDetailsView game={selected} running={running}
      collections={p.collections} onChangeCollections={p.onCollections} onPlay={p.onPlay}
      onStop={p.onStop} onToggleFavorite={p.onFavorite} onOpenFolder={p.onFolder}
      onClose={p.onBack}/> :
    p.mode === "library" ? <LibraryGrid games={p.games} runningGameIds={new Set(p.runningId ? [p.runningId] : [])}
      hasFriendsDock={false} collections={p.collections} onChangeCollections={p.onCollections}
      onSelectGame={p.onDetails} onOpenDetails={p.onDetails} onPlayGame={p.onPlay} onStopGame={p.onStop}
      onToggleFavorite={p.onFavorite} onOpenSettings={p.onAdd} onClose={()=>{}} onRefresh={p.onRefresh}
      defaultSort={p.libraryState.sort || "recent"} initialFilter={p.libraryState.filter} session={p.libraryState} onSession={p.onSession} refreshing={p.refreshing} /> :
    <>
      <section className="kuro-hero">
        <HeroBackdrop game={selected} staticMode={p.staticMode} />
        <div className="kuro-hero-copy"><HeroDetails game={selected} launching={running && p.starting}
          stopping={false} isRunning={running} justLaunched={false} onPlay={p.onPlay}
          onStop={p.onStop} onToggleFavorite={p.onFavorite} onOpenSettings={p.onAdd} onOpenDetails={p.onDetails}/></div>
      </section>
      {p.showShelf && <div className="kuro-shelf"><HomeShelf games={p.games} selectedId={selected?.id || null}
        runningGameIds={new Set(p.runningId ? [p.runningId] : [])} onSelect={(g:any)=>p.onSelect(g.id)}
        onPlay={p.onPlay} onOpenLibrary={p.onLibrary}/></div>}
    </>}
 </I18nProvider>;
}
