/* Shared language switcher.
   Loaded on English pages AND on every standalone language page.
   The select sits in the header right-hand side, next to the search box.
   Switching keeps the current query string + hash (vehicle.html?id=...,
   map.html?cats=..., #anchors, ...). */
(function () {
  var LANGS = ['en', 'de', 'es', 'fr', 'it', 'pl', 'ja', 'ko'];
  var NAMES = {
    en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français',
    it: 'Italiano', pl: 'Polski', ja: '日本語', ko: '한국어'
  };
  var LOCAL = { de: 1, es: 1, fr: 1, it: 1, pl: 1, ja: 1, ko: 1 };
  var CSS = '.lang-select{background:var(--panel,#161622);border:1px solid var(--line,rgba(255,255,255,.14));border-radius:9px;color:var(--text,#f5f5f7);font:inherit;font-size:.76rem;padding:.48rem .35rem;max-width:104px;cursor:pointer}.lang-select option{background:#12121c;color:#f5f5f7}@media(max-width:760px){.lang-select{max-width:82px;font-size:.7rem}}';

  function currentLang() {
    var l = (document.documentElement.lang || 'en').toLowerCase();
    return LOCAL[l] ? l : 'en';
  }

  /* Pages that exist only in a subset of languages can declare
     <meta name="available-languages" content="en">. Do not offer switches
     to localized URLs that have not been published yet. */
  function enabledLangs() {
    var meta = document.querySelector('meta[name="available-languages"]');
    if (!meta || !meta.content.trim()) return LANGS;
    var allowed = meta.content.split(',').map(function (l) { return l.trim(); });
    return LANGS.filter(function (l) { return allowed.indexOf(l) !== -1; });
  }

  /* Work out the page slug from either URL shape:
     English:  /  /index.html  /vehicle.html
     Localized: /de/  /de/vehicle/  /ja/map/                          */
  function slug() {
    var p = location.pathname.split('/').filter(Boolean);
    var first = p[0] || '';
    if (LOCAL[first]) return p[1] || '';
    if (first === '' || first === 'index' || first === 'index.html') return '';
    var m = first.match(/^([a-z0-9-]+)\.html$/i);
    if (m) return m[1] === 'index' ? '' : m[1];
    /* Cloudflare Pages redirects /vehicle.html -> /vehicle, so handle the
       extensionless pretty URL as well (it is what canonical/sitemap use). */
    if (/^[a-z0-9-]+$/i.test(first)) return first;
    return '';
  }

  function target(l) {
    var s = slug(), q = location.search, h = location.hash;
    /* Mission detail pages are real paths: /mission/<id>/ and /<lang>/mission/<id>/
       — keep the id when switching, otherwise the reader lands on the hub. */
    var mm = location.pathname.match(/^\/(?:[a-z]{2}\/)?mission\/([^\/]+)\/?$/);
    if (mm) {
      return (l === 'en' ? '' : '/' + l) + '/mission/' + mm[1] + '/' + q + h;
    }
    /* Vehicle detail pages are real paths as well: /vehicle/<slug>/ */
    var vm = location.pathname.match(/^\/(?:[a-z]{2}\/)?vehicle\/([^\/]+)\/?$/);
    if (vm) {
      return (l === 'en' ? '' : '/' + l) + '/vehicle/' + vm[1] + '/' + q + h;
    }
    /* Category detail pages are real paths too: /category/<id>/ and
       /<lang>/category/<id>/ — keep the id (and any #series anchor),
       otherwise switching language drops the reader on the category hub. */
    var cm = location.pathname.match(/^\/(?:[a-z]{2}\/)?category\/([^\/]+)\/?$/);
    if (cm) {
      return (l === 'en' ? '' : '/' + l) + '/category/' + cm[1] + '/' + q + h;
    }
    if (l === 'en') return '/' + (s || '') + q + h;
    return '/' + l + '/' + (s ? s + '/' : '') + q + h;
  }
  /* Exposed for local smoke tests; harmless in production. */
  window.GTA6LangTarget = target;

  function build() {
    if (document.querySelector('.lang-select')) return true;
    var nr = document.querySelector('.nav-right');
    if (!nr) return false;

    if (!document.getElementById('langSelectStyle')) {
      var st = document.createElement('style');
      st.id = 'langSelectStyle';
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    var langs = enabledLangs();
    if (langs.length <= 1) return true;

    var cur = currentLang();
    var sel = document.createElement('select');
    sel.className = 'lang-select';
    sel.setAttribute('aria-label', 'Language');
    var html = '';
    for (var i = 0; i < langs.length; i++) {
      var l = langs[i];
      html += '<option value="' + l + '"' + (l === cur ? ' selected' : '') + '>' + NAMES[l] + '</option>';
    }
    sel.innerHTML = html;
    sel.addEventListener('change', function () {
      var url = target(sel.value);
      if (url !== location.pathname + location.search + location.hash) location.href = url;
    });

    var search = nr.querySelector('.search');
    if (search) search.insertAdjacentElement('afterend', sel);
    else nr.appendChild(sel);
    return true;
  }

  /* Back/forward: the browser restores the old page from bfcache together with
     the <select>'s last picked value, so the control could show "Deutsch" on a
     page that is still Japanese. Re-sync it with the document language.
     Registered before the build() early-return below, otherwise pages that
     already have the shell mounted never install the handler. */
  function sync() {
    var sel = document.querySelector('.lang-select');
    if (sel && sel.value !== currentLang()) sel.value = currentLang();
  }
  window.addEventListener('pageshow', function () { sync(); });
  window.addEventListener('popstate', function () { sync(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) sync(); });

  if (build()) return;
  var ob = new MutationObserver(function () {
    if (build()) ob.disconnect();
  });
  ob.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', function () { if (build()) ob.disconnect(); });
  setTimeout(function () { if (build()) ob.disconnect(); }, 5000);
})();
