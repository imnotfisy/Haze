(() => {
  const burger = document.querySelector('#burger'), links = document.querySelector('#navLinks');
  function closeMenu() { if (burger && links) { burger.setAttribute('aria-expanded','false'); links.classList.remove('open'); } }
  burger?.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open)); links.classList.toggle('open', open);
  });
  links?.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) closeMenu(); });
  const names = {home:'Home',library:'Library',activity:'Activity',news:'News',downloads:'Downloads',settings:'Settings'};
  document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
    const page = button.dataset.preview;
    document.querySelectorAll('[data-preview]').forEach(b => { b.classList.toggle('selected',b === button); b.setAttribute('aria-pressed',String(b === button)); });
    document.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== page; });
    const title = document.querySelector('#appTitle'); if (title) title.textContent = names[page];
  }));
  document.querySelectorAll('.q button').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded',String(open)); b.closest('.q').classList.toggle('open',open);
  }));
  const road = document.querySelector('#road');
  if (road) (async () => {
    try {
      const r = await fetch('https://raw.githubusercontent.com/imnotfisy/Haze/main/roadmap.json',{signal:AbortSignal.timeout(9000)});
      if (!r.ok) throw Error();
      const data = await r.json();
      const items = (data.items || []).filter(i => i.status !== 'shipped').slice(0,6);
      if (!items.length) throw Error();
      road.replaceChildren();
      const labels = {progress:'In progress',planned:'Planned',delayed:'Delayed',conditional:'If ready'};
      items.forEach(i => {
        const card = document.createElement('article'), tag = document.createElement('p'), title = document.createElement('h3'), body = document.createElement('p');
        tag.className = 'eyebrow'; tag.textContent = labels[i.status] || i.status;
        title.textContent = String(i.title || '').replaceAll('SteamLite','Haze');
        body.textContent = String(i.text || '').replaceAll('SteamLite','Haze');
        card.append(tag,title,body); road.append(card);
      });
    } catch {
      road.innerHTML = '<article><h3>Haze 27.1</h3><p>The redesign is in development. <a class="text-link" href="https://github.com/imnotfisy/Haze/blob/main/roadmap.json">Read the roadmap on GitHub</a></p></article>';
    }
  })();
})();
