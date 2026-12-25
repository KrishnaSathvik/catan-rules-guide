(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const burger = $('.burger'), menu = $('#menu');
  const setMenu = (o) => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
  burger.onclick = () => setMenu(!menu.classList.contains('open'));

  // Contents list and current section
  const toc = $('.contents');
  const btn = toc && $('button', toc);
  const setToc = (o) => { toc.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); };
  if (toc) {
    btn.onclick = () => setToc(!toc.classList.contains('open'));
    const links = $$('a', toc), secs = $$('.rules section'), now = $('.now', toc);
    toc.addEventListener('click', (e) => { if (e.target.closest('a')) setToc(false); });
    let wait = false;
    const mark = () => {
      wait = false;
      let on = -1;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top < 130) on = i; });
      if (innerHeight + scrollY > document.documentElement.scrollHeight - 40 && scrollY > 200) on = secs.length - 1;
      links.forEach((a, i) => { a.classList.toggle('on', i === on); if (i === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      now.textContent = on < 0 ? 'On this page' : links[on].textContent;
    };
    addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  }
  document.addEventListener('click', (e) => {
    if (toc && !toc.contains(e.target)) setToc(false);
    if (!e.target.closest('.top')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (toc && toc.classList.contains('open')) { setToc(false); btn.focus(); } if (menu.classList.contains('open')) { setMenu(false); burger.focus(); } }
    if (e.key === '/' && !/input|textarea|select/i.test(e.target.tagName)) { e.preventDefault(); openSearch(); }
  });

  // Section links from the old site still land in the right place
  const OLD = {
    '/base': { overview: 'how-it-works', turn: 'your-turn', building: 'building-costs', devcards: 'development-cards', dice: 'dice-odds', edgecases: 'common-questions', almanac: 'common-questions' },
    '/seafarers': { overview: 'what-changes', 'whats-new': 'what-changes', building: 'ships', pirate: 'the-pirate', gold: 'gold-fields', tips: 'common-questions' },
  };
  // Links to a question open its answer
  const openTarget = () => {
    let id, el; try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    if (!id) return;
    el = document.getElementById(id);
    if (!el) { const to = (OLD[location.pathname.replace(/\.html$/, '')] || {})[id]; if (to && (el = document.getElementById(to))) { history.replaceState(null, '', '#' + to); el.scrollIntoView({ behavior: 'instant' }); } }
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView({ behavior: 'instant' }); }
  };
  addEventListener('hashchange', openTarget); openTarget();

  // Search
  const box = $('.search'), input = $('input', box), hits = $('.hits', box);
  let index;
  const load = () => (index ||= fetch('/assets/search.json').then((r) => r.json()).catch(() => { index = null; return null; }));
  function openSearch() { if (!box.open) box.showModal(); input.focus(); input.select(); load(); }
  $$('[data-search]').forEach((b) => (b.onclick = openSearch));
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  $('form', box).addEventListener('submit', (e) => { if (e.submitter && e.submitter.value === 'close') return; e.preventDefault(); const a = $('a', hits); if (a) a.click(); });
  $('button', box).onclick = (e) => { e.preventDefault(); box.close(); };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SAME = { lumber: 'wood', grain: 'wheat', harbor: 'port', harbors: 'ports', harbour: 'port', bank: 'supply', sheep: 'wool', stone: 'ore', token: 'disc', tokens: 'discs' };
  input.addEventListener('input', async () => {
    const typed = input.value.trim().toLowerCase(), q = typed.replace(/longest road/g, 'longest route').replace(/[?!.]+$/, '');
    if (q.length < 1 || (q.length < 2 && !/\d/.test(q))) { hits.innerHTML = ''; return; }
    const data = await load();
    if (!data) { hits.innerHTML = '<li class="none">Search could not load. Check your connection and try again.</li>'; return; }
    if (typed !== input.value.trim().toLowerCase()) return;
    const words = q.split(/\s+/).filter((w) => (w.length > 1 || /\d/.test(w)) && !/^(the|a|an|of|to|is|are|can|do|does|i|if|in|on|for|and|what|when|where|how|many|much|happens?|my|you|your|it)$/.test(w));
    const use = words.length ? words : [q];
    const found = [];
    for (const [page, title, url, text] of data) {
      const t = title.toLowerCase(), b = text.toLowerCase();
      let score = 0, ok = true;
      for (const w of use) {
        const forms = [w, w.replace(/s$/, ''), SAME[w]].filter(Boolean);
        const has = (s) => forms.some((x) => (/^\d+$/.test(x) ? new RegExp('(^|[^\\d])' + x + '([^\\d]|$)').test(s) : s.includes(x)));
        const inT = has(t), inB = has(b);
        if (!inT && !inB) { ok = false; break; }
        score += inT ? 10 : 2;
      }
      if (ok) { if (t.includes(q)) score += 12; if (b.includes(q)) score += 4; found.push([score, page, title, url, text, b]); }
    }
    found.sort((a, b) => b[0] - a[0]);
    hits.innerHTML = found.slice(0, 12).map(([, page, title, url, text, b]) => {
      let at = -1, len = 0;
      for (const w of [q, ...use, ...use.map((w) => SAME[w]).filter(Boolean)]) { at = b.indexOf(w); if (at >= 0) { len = w.length; break; } }
      const from = Math.max(0, at - 50);
      const cut = at < 0 ? esc(text.slice(0, 120)) : (from ? '…' : '') + esc(text.slice(from, at)) + '<mark>' + esc(text.slice(at, at + len)) + '</mark>' + esc(text.slice(at + len, at + 90));
      return `<li><a href="${url}"><strong>${esc(title)}</strong><small>${esc(page)}</small><span>${cut}…</span></a></li>`;
    }).join('') || '<li class="none">Nothing found. Try one word, like “robber” or “port”.</li>';
  });
  hits.addEventListener('click', (e) => { if (e.target.closest('a')) box.close(); });

  const print = $('[data-print]');
  if (print) print.onclick = () => window.print();

  // Dice
  const roll = $('.roll button');
  if (roll) {
    const SPOTS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
    const die = (n, bg) => `<svg class="die" viewBox="0 0 48 48" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="10" fill="${bg}"/>${SPOTS[n].map(([x, y]) => `<circle cx="${24 + x * 12}" cy="${24 + y * 12}" r="4.4" fill="#fff"/>`).join('')}</svg>`;
    const d6 = () => { const u = new Uint32Array(1); do crypto.getRandomValues(u); while (u[0] >= 4294967292); return (u[0] % 6) + 1; };
    const out = $('.roll output');
    roll.onclick = () => { const a = d6(), b = d6(); out.innerHTML = die(a, '#cf4630') + die(b, '#b57f12') + `<span>${a + b}</span>`; };
  }
})();
