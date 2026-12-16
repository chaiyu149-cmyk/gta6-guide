/* Shared mobile tab behaviour for every page with a filter/tab bar.
   Wraps each bar, adds an Expand/Collapse button, and lets the tabs scroll
   sideways on touch screens. Nothing is sticky any more: the bar scrolls away
   with the content so it never covers the cards on a phone.

   Bars handled: .filters (animals, cheats, category, trophies),
   .gtabs (secrets), .ch-nav (walkthrough).
   The garage and weapons pages have their own inline vtab implementation
   and are intentionally skipped (they do not load this script). */
(function(){
  var BARS = '.filters, .gtabs, .ch-nav';
  document.querySelectorAll(BARS).forEach(function(filters){
    if (!filters || filters.dataset.tabReady) return;
    filters.dataset.tabReady = '1';

    // skip containers that manage their own compact layout or explicitly opt out
    if (filters.classList.contains('vtab-scroll') || filters.hasAttribute('data-no-expand')) return;

    var parent = filters.parentNode;
    var row = document.createElement('div');
    row.className = 'vtab-row';
    parent.insertBefore(row, filters);
    row.appendChild(filters);
    filters.classList.add('vtab-scroll');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'vtab-expand';
    btn.textContent = 'Expand ▾';
    btn.setAttribute('aria-expanded','false');
    row.appendChild(btn);

    btn.addEventListener('click', function(){
      var open = filters.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Collapse ▴' : 'Expand ▾';
    });
  });
})();
