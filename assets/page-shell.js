/* Shared header/footer shell for GTA VI Guide sub-pages */
(function(){
  const NAV = [
    ['Guides','index.html#guides'],['Interactive Map','map.html'],['Vehicles','garage.html'],
    ['Weapons','weapons.html'],['Cheats','cheats.html'],['News','news.html']
  ];
  function header(active){
    return `<header class="site-head"><div class="container nav-inner">
      <a href="index.html" class="brand" aria-label="GTA VI Guide home">
        <span class="brand-logo">GTA<b>VI</b></span><span class="brand-tag">Guide</span>
      </a>
      <nav class="main-nav" id="mainNav" aria-label="Main"><ul>
        ${NAV.map(([t,h])=>`<li><a href="${h}"${t===active?' class="active"':''}>${t}</a></li>`).join('')}
      </ul></nav>
      <div class="nav-right">
        <label class="search"><input type="search" placeholder="Search guides, cheats, cars…" aria-label="Search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9aa0b8" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></label>
        <button class="burger" id="burger" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div></header>`;
  }
  function footer(){
    return `<footer><div class="container">
      <div class="foot-grid">
        <div class="foot-brand">
          <a class="brand" href="index.html"><span class="brand-logo">GTA<b>VI</b></span> <span class="brand-tag">Guide</span></a>
          <p>The unofficial fan guide to Grand Theft Auto VI. Built by players, for players — with neon, grit and questionable decisions.</p>
        </div>
        <div class="foot"><h4>Guides</h4><ul>
          <li><a href="walkthrough.html">Story Walkthrough</a></li>
          <li><a href="cheats.html">Cheat Codes</a></li>
          <li><a href="money.html">Money Guide</a></li>
          <li><a href="garage.html">Vehicles Database</a></li>
          <li><a href="animals.html">GTA 6 Animals</a></li>
          <li><a href="weapons.html">GTA 6 Weapons</a></li>
          <li><a href="map.html">Interactive Map</a></li></ul></div>
        <div class="foot"><h4>Community</h4><ul>
          <li><a href="news.html">News</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="index.html#top">Most Wanted</a></li>
          <li><a href="contact.html">Submit a Tip</a></li></ul></div>
        <div class="foot"><h4>Vehicles</h4><ul>
          <li><a href="category.html?cat=standout-vehicle">Exceptional</a></li>
          <li><a href="category.html?cat=Cars">Cars</a></li>
          <li><a href="category.html?cat=Motorcycles%20%26%20Other">Motorcycles</a></li>
          <li><a href="category.html?cat=Watercraft">Watercraft</a></li></ul></div>
        <div class="foot"><h4>Legal</h4><ul>
          <li><a href="privacy.html">Privacy Policy</a></li>
          <li><a href="terms.html">Terms of Service</a></li>
          <li><a href="credits.html">Credits &amp; Sources</a></li>
          <li><a href="contact.html">Contact Us</a></li></ul></div>
      </div>
      <div class="foot-legal">
        <p><span class="star6">★</span> GTA VI GUIDE is an unofficial, fan-made project. Not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two Interactive. GTA, Grand Theft Auto, and all related marks are trademarks of their respective owners. Vehicle data sourced from in-game Progress menu and community catalogs; descriptions written in our own words.</p>
        <p>© 2026 GTA VI Guide. All rights reserved. Made with <span style="color:var(--red)">♥</span> in Vice Beach.</p>
      </div>
    </div></footer>`;
  }
  window.PageShell = {
    mount(active){
      const h = document.getElementById('siteHeader'), f = document.getElementById('siteFooter');
      if(h) h.outerHTML = header(active);
      if(f) f.outerHTML = footer();
      const burger = document.getElementById('burger'), nav = document.getElementById('mainNav');
      if(burger && nav) burger.addEventListener('click',()=>{
        const open = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', open?'true':'false');
      });
    }
  };
})();
