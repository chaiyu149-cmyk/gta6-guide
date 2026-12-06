/* Vehicle comparison — shared by compare.html (full page) and the in-page
   modal opened from the compare bar on category listings.
   Data comes from the globals already loaded by the host page:
   GARAGE_VEHICLES / STANDOUTS / ALL_VEHICLES. */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const byId = new Map();
  const add = list => (list || []).forEach(v => { if (v && v.id && !byId.has(v.id)) byId.set(v.id, v); });
  /* the data files use top-level `const`, so they are global bindings but not
     properties of window — check with typeof before touching them */
  if (typeof GARAGE_VEHICLES !== 'undefined') add(GARAGE_VEHICLES);
  if (typeof STANDOUTS !== 'undefined') add(STANDOUTS);
  if (typeof ALL_VEHICLES !== 'undefined') add(ALL_VEHICLES);

  const statOf = (v, ...keys) => { for (const k of keys) { if (v.stats && v.stats[k] != null) return v.stats[k]; } return null; };
  const ratingOf = (v, ...keys) => {
    for (const k of keys) {
      if (v.ratings && v.ratings[k] != null) return v.ratings[k];
      if (v.stats && v.stats[k] != null) return v.stats[k];
    }
    return null;
  };

  const STAT_ROWS = [
    { label: 'Speed', max: 10, get: v => statOf(v, 'Speed') },
    { label: 'Acceleration', max: 10, get: v => statOf(v, 'Acceleration') },
    { label: 'Handling (road)', max: 10, get: v => statOf(v, 'Asphalt Handling', 'Handling (road)') },
    { label: 'Handling (off-road)', max: 10, get: v => statOf(v, 'Off-Road Handling', 'Handling (off-road)') },
    { label: 'Durability', max: 10, get: v => statOf(v, 'Strength') },
    { label: 'Off-road rating', max: 1000, get: v => ratingOf(v, 'Off-road rating', 'Off-Road Rating') },
    { label: 'Street rating', max: 1000, get: v => ratingOf(v, 'Street rating') }
  ];

  const INFO_ROWS = [
    { label: 'Class', get: v => v.cls },
    { label: 'Group', get: v => v.grp || v.group },
    { label: 'Base model', get: v => v.base },
    { label: 'Maker', get: v => v.maker },
    { label: 'Price', get: v => { const m = String(v.price || '').match(/\$[\d,]+/); return m ? m[0] : null; } },
    { label: 'Seats', get: v => v.seats },
    { label: 'Drivetrain', get: v => v.drivetrain }
  ];

  const fmt = (val, row) => val == null ? null : (row.max === 10 ? Number(val).toFixed(1) : Math.round(val).toLocaleString('en-US'));

  function bestIndex(vals) {
    let bi = -1, bv = -Infinity, tie = false;
    vals.forEach((v, i) => {
      if (v == null) return;
      if (v > bv) { bv = v; bi = i; tie = false; }
      else if (v === bv) tie = true;
    });
    return (bi >= 0 && !tie) ? bi : -1;
  }

  function resolve(ids) {
    const seen = new Set();
    return (ids || []).map(id => byId.get(decodeURIComponent(String(id))))
      .filter(v => v && !seen.has(v.id) && seen.add(v.id))
      .slice(0, 4);
  }

  function statWins(cars) {
    const wins = cars.map(() => 0);
    STAT_ROWS.forEach(row => {
      const bi = bestIndex(cars.map(v => row.get(v)));
      if (bi >= 0) wins[bi]++;
    });
    return wins;
  }

  function markup(cars, diffOnly, opts) {
    const n = cars.length;
    const wins = statWins(cars);

    const cards = `<div class="cmp-cards" style="--cmpn:${n}"><div class="cmp-gutter" aria-hidden="true"></div>` +
      cars.map((v, i) => `
        <div class="cmp-veh">
          <button class="rm" type="button" data-i="${i}" aria-label="Remove ${esc(v.name)}">×</button>
          <div class="pic">${v.img ? `<img src="${esc(v.img)}" alt="${esc(v.name)}">` : ''}</div>
          <div class="nm">${esc(v.name)}</div>
          <div class="sub">${esc(v.maker || '')}${v.cls ? ' · ' + esc(v.cls) : ''}</div>
          ${wins[i] ? `<div class="lead">${wins[i]} ${wins[i] === 1 ? 'stat' : 'stats'} ahead</div>` : ''}
        </div>`).join('') + '</div>';

    const statRows = STAT_ROWS.map(row => {
      const raw = cars.map(v => row.get(v));
      if (raw.every(x => x == null)) return '';
      const shown = raw.map(x => fmt(x, row));
      if (diffOnly && new Set(shown).size === 1) return '';
      const bi = bestIndex(raw);
      const cells = shown.map((s, i) => {
        if (s == null) return '<div class="cmp-cell na">—</div>';
        const pct = Math.max(4, Math.min(100, (raw[i] / row.max) * 100));
        return `<div class="cmp-cell${i === bi ? ' best' : ''}"><b class="v">${s}</b><div class="cmp-meter"><i style="width:${pct}%"></i></div></div>`;
      }).join('');
      return `<div class="cmp-row"><div class="lbl">${row.label}</div>${cells}</div>`;
    }).join('');

    const infoRows = INFO_ROWS.map(row => {
      const vals = cars.map(v => { const x = row.get(v); return (x == null || x === '') ? '—' : String(x); });
      if (vals.every(x => x === '—')) return '';
      if (diffOnly && new Set(vals).size === 1) return '';
      return `<div class="cmp-row"><div class="lbl">${row.label}</div>${vals.map(x => `<div class="cmp-cell${x === '—' ? ' na' : ''}">${esc(x)}</div>`).join('')}</div>`;
    }).join('');

    return `<div class="cmp-toolbar">
        <label class="cmp-check"><input type="checkbox" id="cmpDiff" ${diffOnly ? 'checked' : ''}> Only show differences</label>
        <button class="cmp-copy" id="cmpCopy" type="button">${COPY_SVG} Copy link</button>
      </div>
      <div class="cmp-scroll" style="--cmpn:${n}">
      ${cards}
      <div class="cmp-sec">Performance</div>
      <div class="cmp-table">${statRows || '<div class="cmp-row"><div class="lbl">No differences</div></div>'}</div>
      <div class="cmp-sec">Basic info</div>
      <div class="cmp-table">${infoRows || '<div class="cmp-row"><div class="lbl">No differences</div></div>'}</div>
      <p class="cmp-note">Figures come from the in-game stat menu (0–10 scale, ratings out of 1,000). ★ marks the best value in each row — stats only tell part of the story, so test a car before you buy it.</p>
    </div>`;
  }

  const COPY_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';

  function copyText(text, btn) {
    const done = () => {
      const old = btn.innerHTML;
      btn.classList.add('done');
      btn.innerHTML = '✓ Copied';
      setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = old; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallback());
    } else fallback();
    function fallback() {
      const t = document.createElement('textarea');
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e) {}
      t.remove(); done();
    }
  }

  function mount(root, ids, opts) {
    opts = opts || {};
    const cars = resolve(ids);
    let diffOnly = false;

    function compareUrl() {
      return location.origin === 'null'
        ? 'compare.html?ids=' + cars.map(v => encodeURIComponent(v.id)).join(',')
        : new URL('compare.html?ids=' + cars.map(v => encodeURIComponent(v.id)).join(','), location.href).href;
    }

    function render() {
      if (cars.length < 2) {
        root.innerHTML = `<div class="cmp-empty">
          <h2>Pick at least two vehicles</h2>
          <p>Choose up to four rides from any list — standout vehicles, cars, bikes, boats or aircraft — then hit “Start comparison”.</p>
          ${opts.mode === 'page' ? '<a class="btn btn-primary" href="garage.html">Browse the garage</a>' : ''}
        </div>`;
        return;
      }

      root.innerHTML = markup(cars, diffOnly, opts);

      root.querySelectorAll('.cmp-veh .rm').forEach(btn => btn.addEventListener('click', () => {
        cars.splice(+btn.dataset.i, 1);
        if (opts.onChange) opts.onChange(cars);
        render();
      }));

      const cb = root.querySelector('#cmpDiff');
      if (cb) cb.addEventListener('change', () => { diffOnly = cb.checked; render(); });

      const copy = root.querySelector('#cmpCopy');
      if (copy) copy.addEventListener('click', () => copyText(opts.mode === 'modal' ? compareUrl() : location.href, copy));
    }

    render();
    return { cars, render };
  }

  /* ---------- modal ---------- */
  let modalEl = null, current = null;

  function buildModal() {
    modalEl = document.createElement('div');
    modalEl.className = 'cmp-modal';
    modalEl.hidden = true;
    modalEl.innerHTML = `
      <div class="cmp-modal-bg" data-close></div>
      <div class="cmp-modal-panel" role="dialog" aria-modal="true" aria-label="Vehicle comparison">
        <div class="cmp-modal-head">
          <h2>Vehicle <span class="grad">Comparison</span></h2>
          <button class="cmp-modal-x" type="button" data-close aria-label="Close">×</button>
        </div>
        <div class="cmp-modal-body" id="cmpModalBody"></div>
      </div>`;
    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modalEl && !modalEl.hidden) close();
    });
  }

  function open(ids, opts) {
    if (!modalEl) buildModal();
    const body = modalEl.querySelector('#cmpModalBody');
    current = mount(body, ids, Object.assign({ mode: 'modal' }, opts));
    modalEl.hidden = false;
    document.body.classList.add('cmp-modal-open');
    body.scrollTop = 0;
    const x = modalEl.querySelector('.cmp-modal-x');
    if (x) x.focus({ preventScroll: true });
  }

  function close() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.classList.remove('cmp-modal-open');
    if (current && current.cars && window.onCompareModalClose) window.onCompareModalClose(current.cars);
  }

  window.CompareUI = { resolve, mount, open, close, closeModal: close };
})();
