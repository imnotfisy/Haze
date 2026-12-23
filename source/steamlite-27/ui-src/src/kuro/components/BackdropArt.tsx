import { useEffect, useRef, useState } from "react";

// Hold the current picture until the next one has decoded. Out-of-order
// responses from a previous selection can never replace a newer one.
export function BackdropArt({src, onFailure}: {src:string; onFailure?:()=>void}) {
  const [layers, setLayers] = useState<string[]>([]);
  const fail = useRef(onFailure);
  fail.current = onFailure;
  useEffect(() => {
    if (!src) { setLayers([]); return; }
    let active = true;
    const next = new Image();
    next.src = src;
    next.decode().then(() => {
      if (!active) return;
      setLayers(old => old.at(-1) === src ? old : [...old.slice(-1), src]);
    }, () => { if (active) { if (fail.current) fail.current(); else setLayers([]); } });
    return () => { active = false; };
  }, [src]);
  useEffect(() => {
    if (layers.length < 2) return;
    const timer = window.setTimeout(() => setLayers(old => old.slice(-1)), 380);
    return () => clearTimeout(timer);
  }, [layers]);
  return <>{layers.map(url => <img key={url} src={url} alt="" draggable={false}
    className="sl-backdrop absolute inset-0 w-full h-full object-cover object-center" />)}</>;
}
