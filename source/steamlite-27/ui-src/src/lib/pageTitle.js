import { still } from './motion.js';

// Move one visible title between the heading and the compact navigation pill.
// The text range is measured because headings may be centered in a wide block.
export function pageTitle(view, page) {
  const selector = {
    activity:'.phead', news:'.phead', downloads:'.phead', settings:'.phead', store:'.store .heading', account:'.account > .title',
    library:'.library-page .phead'
  }[page];
  if (!selector) return;
  const header = view.querySelector(selector);
  const title = header?.matches('h1') ? header : header?.querySelector('h1');
  if (!title) return;
  const scroll = (page === 'settings' ? view.closest('main') : view.querySelector('.panes')) || view.closest('main');
  if (!scroll) return;
  const independent = scroll !== view.closest('main');
  const description = header.querySelector('.sub');
  const pill = document.createElement('button');
  const text = document.createElement('span');
  text.textContent = title.textContent.trim();
  pill.append(text);
  pill.title = 'Back to top';
  pill.className = 'page-pill';
  pill.hidden = true;
  pill.onclick = () => scroll.scrollTo({top:0, behavior:still() ? 'instant' : 'smooth'});
  document.body.appendChild(pill);
  header.classList.add('fold-header');
  const range = document.createRange();
  let frame = 0, folded = false;
  function bounds(node) {
    range.selectNodeContents(node);
    return range.getBoundingClientRect();
  }
  function draw() {
    frame = 0;
    const raw = Math.max(0, Math.min(1, scroll.scrollTop / 105));
    const t = still() ? (raw > .5 ? 1 : 0) : raw*raw*(3-2*raw);
    const compact = t >= .999;
    if (independent && compact !== folded) {
      folded = compact;
      header.classList.toggle('folded', compact);
      header.inert = compact;
    }
    if (t === 0) {
      title.style.visibility = '';
      if (description) description.style.opacity = '';
      pill.hidden = true;
      return;
    }
    pill.hidden = false;
    title.style.visibility = 'hidden';
    if (description) description.style.opacity = String(1-t);
    // Measure the resting pill text, independent of its previous frame.
    text.style.transform = 'none';
    const from = bounds(title), to = bounds(text);
    const size = parseFloat(getComputedStyle(title).fontSize);
    const small = parseFloat(getComputedStyle(text).fontSize);
    const dx = (from.left-to.left)*(1-t);
    const dy = (from.top+from.height/2-to.top-to.height/2)*(1-t);
    const scale = 1+(size/small-1)*(1-t);
    text.style.transform = 'translate('+dx+'px,'+dy+'px) scale('+scale+')';
    pill.style.setProperty('--morph', t);
    pill.style.pointerEvents = compact ? 'auto' : 'none';
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
  scroll.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  draw();
  return {destroy() {
    cancelAnimationFrame(frame);
    scroll.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    header.classList.remove('fold-header','folded');
    header.inert = false;
    title.style.visibility = '';
    if (description) description.style.opacity = '';
    pill.remove();
  }};
}
