/* Site search — lazily loads assets/search-index.js on first focus and searches
   every location, vehicle, weapon, mission, easter egg and guide page. */
(function () {
  const input = document.querySelector('.search input');
  if (!input) return;

  const TYPES = {
    p: { label: 'Map',      url: r => 'map.html?focus=' + encodeURIComponent(r[2]) },
    v: { label: 'Vehicle',  url: r => 'vehicle.html?id=' + encodeURIComponent(r[1]) },
    w: { label: 'Weapon',   url: r => 'weapons.html?q=' + encodeURIComponent(r[0]) },
    m: { label: 'Mission',  url: r => 'mission.html?id=' + encodeURIComponent(r[1]) },
    e: { label: 'Secret',   url: r => 'secrets.html?q=' + encodeURIComponent(r[0]) },
    g: { label: 'Guide',    url: r => r[1] }
  };

  let idx = null, loading = false, active = -1, items = [], debounceT = 0;
  const pop = document.createElement('div');
  pop.className = 'srch-pop';
  pop.hidden = true;
  pop.innerHTML = '<ul class="srch-list" role="listbox"></ul><div class="srch-foot"><span>↑↓ navigate · ↵ open · esc close</span><span class="srch-brand">GTA VI Guide search</span></div>';
  document.body.appendChild(pop);
  const list = pop.querySelector('.srch-list');

  function loadIndex(done) {
    if (idx || loading) { if (idx) done(); return; }
    loading = true;
    const s = document.createElement('script');
    s.src = 'assets/search-index.js';
    s.onload = () => { idx = window.SEARCH_INDEX || { p: [], v: [], w: [], m: [], e: [], g: [] }; loading = false; done(); };
    s.onerror = () => { loading = false; idx = { p: [], v: [], w: [], m: [], e: [], g: [] }; done(); };
    document.head.appendChild(s);
  }

  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

  function score(name, terms, q) {
    const n = norm(name);
    if (!terms.every(t => n.includes(t))) return -1;
    let sc = 60;
    if (n.startsWith(q)) sc = 0;
    else if (n.split(' ').some(w => w.startsWith(q))) sc = 15;
    else if (n.includes(' ' + q)) sc = 30;
    return sc + Math.min(n.length, 60) / 10;
  }

  function search(q) {
    const terms = norm(q).split(' ').filter(Boolean);
    if (!terms.length || !idx) return [];
    const out = [];
    for (const key of ['g', 'p', 'v', 'w', 'm', 'e']) {
      const rows = idx[key] || [];
      const T = TYPES[key];
      for (const r of rows) {
        let sc = score(r[0], terms, terms[0]);
        if (sc < 0 && key === 'p' && r[1]) {
          const cs = score(r[1], terms, terms[0]);   /* match category names too */
          if (cs >= 0) sc = cs + 5;
        }
        if (sc < 0) continue;
        out.push({ sc, key, r, name: r[0], meta: key === 'p' ? r[1] : key === 'm' ? r[2] : T.label, url: T.url(r) });
      }
    }
    out.sort((a, b) => a.sc - b.sc || a.name.length - b.name.length);
    /* keep the list varied: at most 4 of the same type once it gets long */
    const seen = {}, picked = [];
    for (const it of out) {
      seen[it.key] = (seen[it.key] || 0) + 1;
      if (seen[it.key] > 4 && picked.length >= 6) continue;
      picked.push(it);
      if (picked.length >= 12) break;
    }
    return picked;
  }

  function place() {
    const r = input.getBoundingClientRect();
    const w = Math.max(340, Math.min(560, r.width + 160));
    pop.style.width = w + 'px';
    pop.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + 'px';
    pop.style.top = (r.bottom + 10) + 'px';
  }

  function render(q) {
    items = search(q);
    active = -1;
    if (!q.trim()) { close(); return; }
    if (!items.length) {
      list.innerHTML = '<li class="srch-empty">No matches for “' + esc(q) + '”. Try a place, car, weapon or mission name.</li>';
    } else {
      list.innerHTML = items.map((it, i) =>
        '<li class="srch-item" role="option" data-i="' + i + '">' +
          '<span class="srch-badge srch-' + it.key + '">' + TYPES[it.key].label + '</span>' +
          '<span class="srch-name">' + esc(it.name) + '</span>' +
          '<span class="srch-meta">' + esc(it.meta) + '</span>' +
        '</li>').join('');
    }
    place();
    pop.hidden = false;
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  function close() { pop.hidden = true; active = -1; }

  function go(i) {
    const it = items[i];
    if (it) location.href = it.url;
  }

  function highlight() {
    list.querySelectorAll('.srch-item').forEach((el, i) => el.classList.toggle('on', i === active));
    const el = list.querySelector('.srch-item.on');
    if (el) el.scrollIntoView({ block: 'nearest' });
  }

  input.setAttribute('autocomplete', 'off');
  input.addEventListener('focus', () => { loadIndex(() => { if (input.value.trim()) render(input.value); }); });
  input.addEventListener('input', () => {
    clearTimeout(debounceT);
    const v = input.value;
    if (!v.trim()) { close(); return; }
    debounceT = setTimeout(() => loadIndex(() => render(v)), 90);
  });
  input.addEventListener('keydown', e => {
    if (pop.hidden && e.key !== 'Escape') return;
    if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, items.length - 1); highlight(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); highlight(); }
    else if (e.key === 'Enter') { e.preventDefault(); go(active < 0 ? 0 : active); }
    else if (e.key === 'Escape') { close(); input.blur(); }
  });

  list.addEventListener('mousedown', e => {
    const li = e.target.closest('.srch-item');
    if (li) { e.preventDefault(); go(+li.dataset.i); }
  });
  list.addEventListener('mousemove', e => {
    const li = e.target.closest('.srch-item');
    if (li) { active = +li.dataset.i; highlight(); }
  });
  document.addEventListener('click', e => { if (!pop.contains(e.target) && e.target !== input) close(); });
  window.addEventListener('resize', () => { if (!pop.hidden) place(); });
  window.addEventListener('scroll', () => { if (!pop.hidden) place(); }, { passive: true });

  /* ⌘K / Ctrl+K focus */
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.focus(); input.select(); }
  });
})();
