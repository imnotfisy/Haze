<script>
  let { file, extra = false, label, loadImage } = $props();
  let viewport = $state(), image = $state();
  let zoom = $state(1), x = $state(0), y = $state(0), held = $state(false);
  let pointer = null;
  const clamp = (v,lo,hi) => Math.max(lo,Math.min(hi,v));
  function constrain(px,py,z) {
    if (!viewport || !image) return;
    const w = viewport.clientWidth, h = viewport.clientHeight;
    const ratio = image.naturalWidth / image.naturalHeight || w/h;
    const iw = Math.min(w,h*ratio), ih = Math.min(h,w/ratio);
    const mx = Math.max(0,(iw*z-w)/2), my = Math.max(0,(ih*z-h)/2);
    x = clamp(px,-mx,mx); y = clamp(py,-my,my);
  }
  function setZoom(next, cx=0, cy=0) {
    const z = clamp(next,1,5), ratio = z/zoom;
    constrain(cx-(cx-x)*ratio,cy-(cy-y)*ratio,z);
    zoom = z;
  }
  function point(e) {
    const r = viewport.getBoundingClientRect();
    return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2];
  }
  function wheel(node) {
    const handler = e => {
      e.preventDefault();
      const [cx,cy] = point(e);
      setZoom(zoom*Math.exp(-e.deltaY*.002),cx,cy);
    };
    node.addEventListener('wheel',handler,{passive:false});
    return {destroy() { node.removeEventListener('wheel',handler); }};
  }
  function down(e) {
    if (zoom <= 1 || e.button !== 0) return;
    pointer = {id:e.pointerId, cx:e.clientX, cy:e.clientY, x, y};
    held = true;
    viewport.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!pointer || pointer.id !== e.pointerId) return;
    constrain(pointer.x+e.clientX-pointer.cx,pointer.y+e.clientY-pointer.cy,zoom);
  }
  function up(e) {
    if (pointer?.id !== e.pointerId) return;
    pointer = null; held = false;
  }
  function reset() { zoom = 1; x = y = 0; }
</script>

<div class="zoom-image">
  <div class="viewport" class:zoomed={zoom > 1} class:held bind:this={viewport} use:wheel
    role="presentation" onpointerdown={down} onpointermove={move} onpointerup={up}
    onpointercancel={up} onlostpointercapture={up}
    ondblclick={e => { if (zoom > 1) reset(); else { const [cx,cy] = point(e); setZoom(2,cx,cy); } }}>
    <img bind:this={image} use:loadImage data-full="true" data-extra={extra} data-file={file}
      alt={label} draggable="false" decoding="async"
      style:transform={'translate('+x+'px,'+y+'px) scale('+zoom+')'} />
  </div>
  <div class="zoom-controls" aria-label="Image zoom">
    <button disabled={zoom <= 1} aria-label="Zoom out" onclick={() => setZoom(zoom/1.35)}>−</button>
    <button aria-label="Reset zoom" onclick={reset}>{Math.round(zoom*100)}%</button>
    <button disabled={zoom >= 5} aria-label="Zoom in" onclick={() => setZoom(zoom*1.35)}>+</button>
  </div>
</div>

<style>
  .zoom-image { position:relative; flex:1; min-width:0; min-height:0; height:100%; }
  .viewport { width:100%; height:100%; overflow:hidden; display:grid; place-items:center; touch-action:none; }
  .viewport.zoomed { cursor:grab; }
  .viewport.held { cursor:grabbing; }
  img { width:100%; height:100%; min-height:0; object-fit:contain; user-select:none; pointer-events:none; transform-origin:center; }
  .zoom-controls { position:absolute; bottom:12px; left:50%; translate:-50% 0; display:flex; align-items:center; gap:4px; padding:4px; border-radius:22px; background:#17191ee8; border:1px solid #ffffff24; }
  button { min-width:32px; height:30px; padding:0 8px; border-radius:18px; color:#fff; font-size:15px; }
  button:hover:not(:disabled) { background:#ffffff20; }
  button:disabled { opacity:.35; }
</style>
