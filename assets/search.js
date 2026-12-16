/* Site search — lazily loads assets/search-index.js on first focus and searches
   every location, vehicle, weapon, mission, easter egg and guide page.

   Two rules that used to be broken here:
   1. The index ships English names only; on a localized page we look the name
      up in the runtime dictionary so users can type in their own language.
      The English name still matches, so an English query on /ja/ also works.
   2. Results must stay inside the language the reader is in: never send a
      /ja/ visitor to /vehicle.html. Every target is built with the language
      prefix (or left relative on English pages). */
(function () {
  const input = document.querySelector('.search input');
  if (!input) return;

  /* Language pages carry <base href="/">, so build absolute URLs for them. */
  const LP = (location.pathname.match(/^\/([a-z]{2})\//) || [])[1] || '';
  const P = LP ? '/' + LP : '';
  const L = LP || 'en';

  const STR = {
    en: { empty: 'No matches for “{q}”. Try a place, car, weapon or mission name.',
          hint: '↑↓ navigate · ↵ open · esc close',
          Map: 'Map', Vehicle: 'Vehicle', Weapon: 'Weapon', Mission: 'Mission', Secret: 'Secret', Guide: 'Guide', Animal: 'Animal' },
    de: { empty: 'Keine Treffer für „{q}“. Versuche Ort, Auto, Waffe oder Mission.',
          hint: '↑↓ wählen · ↵ öffnen · esc schließen',
          Map: 'Karte', Vehicle: 'Fahrzeug', Weapon: 'Waffe', Mission: 'Mission', Secret: 'Geheimnis', Guide: 'Guide', Animal: 'Tier' },
    es: { empty: 'Sin resultados para «{q}». Prueba un lugar, coche, arma o misión.',
          hint: '↑↓ mover · ↵ abrir · esc cerrar',
          Map: 'Mapa', Vehicle: 'Vehículo', Weapon: 'Arma', Mission: 'Misión', Secret: 'Secreto', Guide: 'Guía', Animal: 'Animal' },
    fr: { empty: 'Aucun résultat pour « {q} ». Essayez un lieu, une voiture, une arme ou une mission.',
          hint: '↑↓ naviguer · ↵ ouvrir · esc fermer',
          Map: 'Carte', Vehicle: 'Véhicule', Weapon: 'Arme', Mission: 'Mission', Secret: 'Secret', Guide: 'Guide', Animal: 'Animal' },
    it: { empty: 'Nessun risultato per «{q}». Prova un luogo, un\'auto, un\'arma o una missione.',
          hint: '↑↓ naviga · ↵ apri · esc chiudi',
          Map: 'Mappa', Vehicle: 'Veicolo', Weapon: 'Arma', Mission: 'Missione', Secret: 'Segreto', Guide: 'Guida', Animal: 'Animale' },
    pl: { empty: 'Brak wyników dla „{q}”. Spróbuj nazwy miejsca, auta, broni lub misji.',
          hint: '↑↓ wybór · ↵ otwórz · esc zamknij',
          Map: 'Mapa', Vehicle: 'Pojazd', Weapon: 'Broń', Mission: 'Misja', Secret: 'Sekret', Guide: 'Poradnik', Animal: 'Zwierzę' },
    ja: { empty: '「{q}」に一致する項目はありません。地名・車名・武器名・ミッション名で試してください。',
          hint: '↑↓ 移動 · ↵ 開く · esc 閉じる',
          Map: 'マップ', Vehicle: '車両', Weapon: '武器', Mission: 'ミッション', Secret: 'シークレット', Guide: 'ガイド', Animal: '動物' },
    ko: { empty: '“{q}”에 대한 결과가 없습니다. 장소, 차량, 무기 또는 미션 이름으로 검색해 보세요.',
          hint: '↑↓ 이동 · ↵ 열기 · esc 닫기',
          Map: '지도', Vehicle: '차량', Weapon: '무기', Mission: '미션', Secret: '비밀', Guide: '가이드', Animal: '동물' }
  }[L] || null;

  const TYPES = {
    p: { label: () => (STR ? STR.Map : 'Map'),
         /* Places always open the interactive map with the pin focused and its
            card open — that has been the site's behaviour from day one. */
         url: r => LP ? P + '/map/?focus=' + encodeURIComponent(r[2]) : '/map?focus=' + encodeURIComponent(r[2]) },
    a: { label: () => (STR ? STR.Animal : 'Animal'),
         /* Animal species are heat layers on the interactive map, not separate
            pages — reuse the deep link that animals.html cards already use. */
         url: r => LP ? P + '/map/?heatitem=' + encodeURIComponent(r[1])
                      : '/map?heatitem=' + encodeURIComponent(r[1]) },
    v: { label: () => (STR ? STR.Vehicle : 'Vehicle'),
         url: r => P + '/vehicle/' + encodeURIComponent(String(r[1]).replace(/\//g, '-')) + '/' },
    w: { label: () => (STR ? STR.Weapon : 'Weapon'),
         /* Weapons live on one list page; ?w=<id> filters that page and opens
            the weapon's detail panel, so the reader lands on the card itself. */
         url: r => LP ? P + '/weapons/?w=' + encodeURIComponent(r[1]) : '/weapons?w=' + encodeURIComponent(r[1]) },
    m: { label: () => (STR ? STR.Mission : 'Mission'),
         url: r => P + '/mission/' + encodeURIComponent(r[1]) + '/' },
    e: { label: () => (STR ? STR.Secret : 'Secret'),
         url: r => LP ? P + '/secrets/?q=' + encodeURIComponent(r[0]) : '/secrets?q=' + encodeURIComponent(r[0]) },
    g: { label: () => (STR ? STR.Guide : 'Guide'),
         url: r => {
           if (!LP) return r[1];
           const slug = String(r[1]).replace(/\.html$/, '');
           return P + '/' + (slug ? slug + '/' : '');
         } }
  };

  let idx = null, loading = false, active = -1, items = [], debounceT = 0;
  const pop = document.createElement('div');
  pop.className = 'srch-pop';
  pop.hidden = true;
  pop.innerHTML = '<ul class="srch-list" role="listbox"></ul><div class="srch-foot"><span>'
    + (STR ? STR.hint : '↑↓ navigate · ↵ open · esc close')
    + '</span><span class="srch-brand">GTA VI Guide search</span></div>';
  document.body.appendChild(pop);
  const list = pop.querySelector('.srch-list');

  /* Localized display name for an entry, cached — the dictionary is a plain
     object lookup and the index has ~5k rows, so this stays cheap. */
  const nameCache = new Map();
  function tr(s) {
    if (!LP) return s;
    if (nameCache.has(s)) return nameCache.get(s);
    const d = window.GTA6_DICT || {};
    const v = d[s] || s;
    nameCache.set(s, v);
    return v;
  }

  /* Core dict.js has no animal names; /<lang>/animals/ loads dict-animals.js
     itself, but a reader searching from the homepage or a guide page does not.
     Pull that table in on first search so localized animal queries resolve. */
  const animalDict = { state: 0 };
  const animalDictWaiters = [];
  const mapDict = { state: 0 };
  const mapDictWaiters = [];
  function loadDictScript(src, holder, waiters, readyKey, cb) {
    if (!LP || holder.state === 2 ||
        (window.GTA6_DICT && window.GTA6_DICT[readyKey])) {
      holder.state = 2;
      cb();
      return;
    }
    waiters.push(cb);
    if (holder.state === 1) return;
    holder.state = 1;
    const d = document.createElement('script');
    d.src = src;
    const finish = () => {
      holder.state = 2;
      const queued = waiters.splice(0);
      queued.forEach(fn => fn());
    };
    d.onload = finish;
    d.onerror = finish;
    document.head.appendChild(d);
  }
  function ensureAnimalDict(cb) {
    loadDictScript(P + '/dict-animals.js?v=20261211b',
      animalDict, animalDictWaiters, 'Southern Toad', cb);
  }
  function ensureMapDict(cb) {
    if (document.querySelector('script[src*="/dict-map.js"]')) {
      mapDict.state = 2;
      cb();
      return;
    }
    loadDictScript(P + '/dict-map.js?v=20261216b',
      mapDict, mapDictWaiters, 'Yellow Loot Boxes', cb);
  }
  function ensureLocalDicts(cb) {
    if (!LP) { cb(); return; }
    let pending = 2;
    const done = () => { if (--pending === 0) cb(); };
    ensureAnimalDict(done);
    ensureMapDict(done);
  }

  let indexWaiters = [];
  function loadIndex(done) {
    if (idx) { ensureLocalDicts(done); return; }
    indexWaiters.push(done);
    if (loading) return;
    loading = true;
    let pending = 3;
    const finish = () => {
      if (--pending) return;
      loading = false;
      const waiters = indexWaiters.splice(0);
      waiters.forEach(fn => fn());
    };
    const s = document.createElement('script');
    s.src = '/assets/search-index.js?v=20261216b';
    s.onload = () => { idx = window.SEARCH_INDEX || { g: [], a: [], p: [], v: [], w: [], m: [], e: [] }; finish(); };
    s.onerror = () => { idx = { g: [], a: [], p: [], v: [], w: [], m: [], e: [] }; finish(); };
    document.head.appendChild(s);
    ensureLocalDicts(finish);
  }

  /* Unicode-aware: the old [^a-z0-9] filter erased every kana / hangul /
     accented character, which is why CJK queries returned nothing at all. */
  const norm = s => String(s).toLowerCase()
    .replace(/[^\p{L}\p{N} ]+/gu, ' ')
    .replace(/\s+/g, ' ').trim();

  function score(name, terms, q) {
    const n = norm(name);
    if (!n || !terms.every(t => n.includes(t))) return -1;
    let sc = 60;
    if (n.startsWith(q)) sc = 0;
    else if (n.split(' ').some(w => w.startsWith(q))) sc = 15;
    else if (n.includes(' ' + q)) sc = 30;
    return sc + Math.min(n.length, 60) / 10;
  }

  /* Best score across the localized name and the English original. */
  function bestName(english, terms, q) {
    const loc = tr(english);
    let sc = score(loc, terms, q);
    if (sc < 0 && loc !== english) {
      const en = score(english, terms, q);
      if (en >= 0) sc = en + 4;      /* prefer localized hits */
    }
    return sc;
  }

  function search(q) {
    const terms = norm(q).split(' ').filter(Boolean);
    if (!terms.length || !idx) return [];
    const out = [];
    /* Every easter egg is in the index twice: once as a list entry (?q=) and
       once as the map pin that carries its coordinates. The pin is the better
       target — it opens the map with the card already expanded — so when the
       same secret is already showing as a place, drop the list copy. */
    let pinned = null;
    /* animals come before places so a species name is not pushed out by POIs
       that merely mention the same word in their category */
    for (const key of ['g', 'a', 'p', 'v', 'w', 'm', 'e']) {
      const rows = idx[key] || [];
      const T = TYPES[key];
      if (key === 'e') pinned = new Set(out.filter(o => o.key === 'p').map(o => norm(o.r[0])));
      for (const r of rows) {
        if (key === 'e' && pinned.has(norm(r[0]))) continue;
        let sc = bestName(r[0], terms, terms[0]);
        if (sc < 0 && key === 'p' && r[1]) {
          sc = bestName(r[1], terms, terms[0]);           /* category names too */
          if (sc >= 0) sc += 5;
        }
        if (sc < 0) continue;
        out.push({
          sc, key, r,
          name: tr(r[0]),
          meta: key === 'p' ? tr(r[1]) : key === 'm' ? r[2] : T.label(),
          url: T.url(r)
        });
      }
    }
    out.sort((a, b) => a.sc - b.sc || a.name.length - b.name.length);
    /* keep the list varied: at most 4 of the same type once it gets long,
       and never show the same entry twice (hundreds of POIs share a category) */
    const seen = {}, dup = new Set(), picked = [];
    for (const it of out) {
      /* De-duplicate by destination, not display name: one heat layer can be
         indexed under both its local name and a reference-site alias. */
      const sig = it.key + '|' + it.url;
      if (dup.has(sig)) continue;
      dup.add(sig);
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
      const tpl = STR ? STR.empty : 'No matches for “{q}”. Try a place, car, weapon or mission name.';
      list.innerHTML = '<li class="srch-empty">' + esc(tpl.replace('{q}', q)) + '</li>';
    } else {
      list.innerHTML = items.map((it, i) =>
        '<li class="srch-item" role="option" data-i="' + i + '">' +
          '<span class="srch-badge srch-' + it.key + '">' + esc(TYPES[it.key].label()) + '</span>' +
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
