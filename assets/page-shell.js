/* Shared header/footer shell for GTA VI Guide sub-pages.
   Ships its own translations so the footer never depends on the runtime
   dictionary (that race left English footers on localized sub-pages). */
(function(){
  var T = {
    en: {
      navG:'Guides', navM:'Interactive Map', navV:'Vehicles', navW:'Weapons', navC:'Cheats', navN:'News',
      search:'Search…', searchAria:'Search', mainAria:'Main', homeAria:'GTA VI Guide home', toggle:'Toggle menu',
      brandFoot:'The unofficial fan guide to Grand Theft Auto VI. Built by players, for players — with neon, grit and questionable decisions.',
      colG:'Guides', colC:'Community', colV:'Vehicles', colL:'Legal',
      story:'Story Walkthrough', cheats:'Cheat Codes', money:'Money Guide', vdb:'Vehicles Database',
      animals:'GTA 6 Animals', weapons:'GTA 6 Weapons', map:'Interactive Map', news:'News', about:'About Us',
      wanted:'Most Wanted', tip:'Submit a Tip', exceptional:'Exceptional', cars:'Cars', motos:'Motorcycles', boats:'Watercraft',
      privacy:'Privacy Policy', terms:'Terms of Service', credits:'Credits & Sources', contact:'Contact Us',
      disclaimer:'GTA VI GUIDE is an unofficial, fan-made project. Not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two Interactive. GTA, Grand Theft Auto, and all related marks are trademarks of their respective owners. Vehicle data sourced from in-game Progress menu and community catalogs; descriptions written in our own words.',
      copyright:'© 2026 GTA VI Guide. All rights reserved. Made with ♥ in Vice Beach.'
    },
    de: {
      navG:'Anleitungen', navM:'Interaktive Karte', navV:'Fahrzeuge', navW:'Waffen', navC:'Cheats', navN:'Nachrichten',
      search:'Suchen…', searchAria:'Suche', mainAria:'Hauptnavigation', homeAria:'GTA VI Guide Startseite', toggle:'Menü umschalten',
      brandFoot:'Der inoffizielle Fan-Guide zu Grand Theft Auto VI. Von Spielern für Spieler – mit Neon, Dreck und fragwürdigen Entscheidungen.',
      colG:'Anleitungen', colC:'Community', colV:'Fahrzeuge', colL:'Rechtliches',
      story:'Story-Walkthrough', cheats:'Cheat-Codes', money:'Geld-Guide', vdb:'Fahrzeugdatenbank',
      animals:'GTA 6 Tiere', weapons:'GTA 6 Waffen', map:'Interaktive Karte', news:'Nachrichten', about:'Über uns',
      wanted:'Meistgesucht', tip:'Tipp einsenden', exceptional:'Besondere Fahrzeuge', cars:'Autos', motos:'Motorräder', boats:'Wasserfahrzeuge',
      privacy:'Datenschutz', terms:'Nutzungsbedingungen', credits:'Credits & Quellen', contact:'Kontakt',
      disclaimer:'GTA VI GUIDE ist ein inoffizielles Fanprojekt. Nicht mit Rockstar Games oder Take-Two Interactive verbunden, von ihnen unterstützt oder gesponsert. GTA, Grand Theft Auto und alle zugehörigen Marken sind Eigentum ihrer jeweiligen Inhaber. Fahrzeugdaten stammen aus dem Progress-Menü des Spiels und Community-Katalogen; Beschreibungen wurden von uns formuliert.',
      copyright:'© 2026 GTA VI Guide. Alle Rechte vorbehalten. Mit ♥ in Vice Beach gemacht.'
    },
    es: {
      navG:'Guías', navM:'Mapa interactivo', navV:'Vehículos', navW:'Armas', navC:'Trucos', navN:'Noticias',
      search:'Buscar…', searchAria:'Buscar', mainAria:'Navegación principal', homeAria:'Inicio de GTA VI Guide', toggle:'Abrir menú',
      brandFoot:'La guía no oficial de Grand Theft Auto VI. Hecha por jugadores, para jugadores: con neón, asfalto y decisiones cuestionables.',
      colG:'Guías', colC:'Comunidad', colV:'Vehículos', colL:'Legal',
      story:'Guía de la historia', cheats:'Códigos de trucos', money:'Guía de dinero', vdb:'Base de datos de vehículos',
      animals:'Animales de GTA 6', weapons:'Armas de GTA 6', map:'Mapa interactivo', news:'Noticias', about:'Sobre nosotros',
      wanted:'Los más buscados', tip:'Enviar un consejo', exceptional:'Excepcionales', cars:'Coches', motos:'Motos', boats:'Embarcaciones',
      privacy:'Política de privacidad', terms:'Términos de servicio', credits:'Créditos y fuentes', contact:'Contacto',
      disclaimer:'GTA VI GUIDE es un proyecto no oficial hecho por fans. No está afiliado, respaldado ni conectado con Rockstar Games o Take-Two Interactive. GTA, Grand Theft Auto y todas las marcas relacionadas son propiedad de sus respectivos dueños. Los datos de vehículos provienen del menú Progress del juego y de catálogos de la comunidad; las descripciones son nuestras.',
      copyright:'© 2026 GTA VI Guide. Todos los derechos reservados. Hecho con ♥ en Vice Beach.'
    },
    fr: {
      navG:'Guides', navM:'Carte interactive', navV:'Véhicules', navW:'Armes', navC:'Astuces', navN:'Actualités',
      search:'Rechercher…', searchAria:'Rechercher', mainAria:'Navigation principale', homeAria:'Accueil GTA VI Guide', toggle:'Ouvrir le menu',
      brandFoot:'Le guide non officiel de Grand Theft Auto VI. Par des joueurs, pour des joueurs — avec du néon, du bitume et des décisions douteuses.',
      colG:'Guides', colC:'Communauté', colV:'Véhicules', colL:'Mentions légales',
      story:"Soluce de l'histoire", cheats:'Codes de triche', money:"Guide de l'argent", vdb:'Base de données véhicules',
      animals:'Animaux de GTA 6', weapons:'Armes de GTA 6', map:'Carte interactive', news:'Actualités', about:'À propos',
      wanted:'Les plus recherchés', tip:'Proposer une info', exceptional:'Exceptionnels', cars:'Voitures', motos:'Motos', boats:'Embarcations',
      privacy:'Confidentialité', terms:"Conditions d'utilisation", credits:'Crédits et sources', contact:'Contact',
      disclaimer:"GTA VI GUIDE est un projet non officiel réalisé par des fans. Non affilié, approuvé ou lié à Rockstar Games ou Take-Two Interactive. GTA, Grand Theft Auto et toutes les marques associées appartiennent à leurs propriétaires respectifs. Les données des véhicules proviennent du menu Progress du jeu et de catalogues communautaires ; les descriptions sont les nôtres.",
      copyright:'© 2026 GTA VI Guide. Tous droits réservés. Fait avec ♥ à Vice Beach.'
    },
    it: {
      navG:'Guide', navM:'Mappa interattiva', navV:'Veicoli', navW:'Armi', navC:'Trucchi', navN:'Notizie',
      search:'Cerca…', searchAria:'Cerca', mainAria:'Navigazione principale', homeAria:'Home di GTA VI Guide', toggle:'Apri menu',
      brandFoot:'La guida non ufficiale a Grand Theft Auto VI. Fatta da giocatori, per giocatori: neon, asfalto e scelte discutibili.',
      colG:'Guide', colC:'Community', colV:'Veicoli', colL:'Note legali',
      story:'Soluzione della storia', cheats:'Codici cheat', money:'Guida al denaro', vdb:'Database veicoli',
      animals:'Animali di GTA 6', weapons:'Armi di GTA 6', map:'Mappa interattiva', news:'Notizie', about:'Chi siamo',
      wanted:'I più ricercati', tip:'Invia una segnalazione', exceptional:'Eccezionali', cars:'Auto', motos:'Moto', boats:'Imbarcazioni',
      privacy:'Privacy', terms:'Termini di servizio', credits:'Crediti e fonti', contact:'Contatti',
      disclaimer:'GTA VI GUIDE è un progetto non ufficiale creato dai fan. Non affiliato, approvato o collegato a Rockstar Games o Take-Two Interactive. GTA, Grand Theft Auto e tutti i marchi correlati sono di proprietà dei rispettivi titolari. I dati dei veicoli provengono dal menu Progress del gioco e da cataloghi della community; le descrizioni sono nostre.',
      copyright:'© 2026 GTA VI Guide. Tutti i diritti riservati. Fatto con ♥ a Vice Beach.'
    },
    pl: {
      navG:'Poradniki', navM:'Interaktywna mapa', navV:'Pojazdy', navW:'Broń', navC:'Kody', navN:'Wiadomości',
      search:'Szukaj…', searchAria:'Szukaj', mainAria:'Nawigacja główna', homeAria:'Strona główna GTA VI Guide', toggle:'Przełącz menu',
      brandFoot:'Nieoficjalny poradnik do Grand Theft Auto VI. Stworzony przez graczy dla graczy — z neonem, asfaltem i wątpliwymi decyzjami.',
      colG:'Poradniki', colC:'Społeczność', colV:'Pojazdy', colL:'Informacje prawne',
      story:'Przejście fabuły', cheats:'Kody do gry', money:'Poradnik finansowy', vdb:'Baza pojazdów',
      animals:'Zwierzęta w GTA 6', weapons:'Broń w GTA 6', map:'Interaktywna mapa', news:'Wiadomości', about:'O nas',
      wanted:'Najbardziej poszukiwani', tip:'Prześlij wskazówkę', exceptional:'Wyjątkowe', cars:'Samochody', motos:'Motocykle', boats:'Łodzie',
      privacy:'Polityka prywatności', terms:'Warunki korzystania', credits:'Autorzy i źródła', contact:'Kontakt',
      disclaimer:'GTA VI GUIDE to nieoficjalny projekt fanowski. Nie jest powiązany z Rockstar Games ani Take-Two Interactive, nie jest przez nie endorsowany. GTA, Grand Theft Auto i powiązane znaki należą do ich właścicieli. Dane pojazdów pochodzą z menu Progress w grze i katalogów społeczności; opisy napisaliśmy własnymi słowami.',
      copyright:'© 2026 GTA VI Guide. Wszelkie prawa zastrzeżone. Zrobione z ♥ w Vice Beach.'
    },
    ja: {
      navG:'ガイド', navM:'インタラクティブマップ', navV:'車両', navW:'武器', navC:'チート', navN:'ニュース',
      search:'検索…', searchAria:'検索', mainAria:'メインナビゲーション', homeAria:'GTA VI Guide ホーム', toggle:'メニューを開く',
      brandFoot:'Grand Theft Auto VI の非公式ファンガイド。プレイヤーによって、プレイヤーのために——ネオンと街の熱気、そして微妙な判断とともに。',
      colG:'ガイド', colC:'コミュニティ', colV:'車両', colL:'法的情報',
      story:'ストーリー攻略', cheats:'チートコード', money:'稼ぎ方ガイド', vdb:'車両データベース',
      animals:'GTA 6 の動物', weapons:'GTA 6 の武器', map:'インタラクティブマップ', news:'ニュース', about:'運営について',
      wanted:'最重要手配', tip:'情報を送る', exceptional:'特別車両', cars:'車', motos:'バイク', boats:'船舶',
      privacy:'プライバシーポリシー', terms:'利用規約', credits:'クレジットと出典', contact:'お問い合わせ',
      disclaimer:'GTA VI GUIDE はファンによる非公式プロジェクトです。Rockstar Games および Take-Two Interactive とは提携・承認・関係ありません。GTA、Grand Theft Auto および関連する商標は各所有者に帰属します。車両データはゲーム内の Progress メニューとコミュニティのカタログに基づき、説明文は独自に作成しています。',
      copyright:'© 2026 GTA VI Guide. 無断転載を禁じます。Vice Beach で ♥ を込めて制作。'
    },
    ko: {
      navG:'가이드', navM:'인터랙티브 맵', navV:'차량', navW:'무기', navC:'치트', navN:'뉴스',
      search:'검색…', searchAria:'검색', mainAria:'메인 내비게이션', homeAria:'GTA VI Guide 홈', toggle:'메뉴 열기',
      brandFoot:'Grand Theft Auto VI 비공식 팬 가이드. 플레이어가 플레이어를 위해 만들었습니다 — 네온, 아스팔트, 그리고 다소 의심스러운 선택들.',
      colG:'가이드', colC:'커뮤니티', colV:'차량', colL:'법적 고지',
      story:'스토리 공략', cheats:'치트 코드', money:'돈벌이 가이드', vdb:'차량 데이터베이스',
      animals:'GTA 6 동물', weapons:'GTA 6 무기', map:'인터랙티브 맵', news:'뉴스', about:'소개',
      wanted:'최우선 수배', tip:'제보하기', exceptional:'특별 차량', cars:'자동차', motos:'오토바이', boats:'보트',
      privacy:'개인정보 처리방침', terms:'이용약관', credits:'크레딧 및 출처', contact:'문의하기',
      disclaimer:'GTA VI GUIDE는 팬이 만든 비공식 프로젝트입니다. Rockstar Games 또는 Take-Two Interactive와 제휴·승인·연결 관계가 없습니다. GTA, Grand Theft Auto 및 관련 상표는 각 소유자에게 있습니다. 차량 데이터는 게임 내 Progress 메뉴와 커뮤니티 카탈로그를 바탕으로 하며, 설명은 직접 작성했습니다.',
      copyright:'© 2026 GTA VI Guide. 무단 전재 및 재배포를 금합니다. Vice Beach에서 ♥을 담아 제작.'
    }
  };

  var L = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
  if (!T[L]) L = 'en';
  var t = T[L];

  function u(slug, hash){
    /* 'index' is the language root, not a sub-directory: the old code built
       /ja/index/ and every header logo / "Guides" click 404'd. */
    var base = L === 'en'
      ? '/' + (slug && slug !== 'index' ? slug : '')
      : '/' + L + '/' + (slug && slug !== 'index' ? slug + '/' : '');
    return base + (hash || '');
  }

  var NAV = [
    [t.navG, u('index', '#guides'), 'Guides'],
    [t.navM, u('map'), 'Map'],
    [t.navV, u('garage'), 'Vehicles'],
    [t.navW, u('weapons'), 'Weapons'],
    [t.navC, u('cheats'), 'Cheats'],
    [t.navN, u('news'), 'News']
  ];
  var ACTIVE = {Guides:0, Map:1, Vehicles:2, Weapons:3, Cheats:4, News:5};

  function header(active){
    var idx = ACTIVE[active];
    return '<header class="site-head" translate="no"><div class="container nav-inner">'
      + '<a href="' + u('index') + '" class="brand" aria-label="' + t.homeAria + '">'
      + '<span class="brand-logo">GTA<b>VI</b></span><span class="brand-tag">Guide</span></a>'
      + '<nav class="main-nav" id="mainNav" aria-label="' + t.mainAria + '"><ul>'
      + NAV.map(function(x, i){
          return '<li><a href="' + x[1] + '"' + (i === idx ? ' class="active"' : '') + '>' + x[0] + '</a></li>';
        }).join('')
      + '</ul></nav>'
      + '<div class="nav-right">'
      + '<label class="search"><input type="search" placeholder="' + t.search + '" aria-label="' + t.searchAria + '">'
      + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9aa0b8" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></label>'
      + '<button class="burger" id="burger" aria-label="' + t.toggle + '" aria-expanded="false"><span></span><span></span><span></span></button>'
      + '</div></div></header>';
  }

  function footer(){
    var CATMAP = {'Cars':'cars','Motorcycles & Other':'moto','Watercraft':'water','Aircraft':'air','Service Vehicles':'service','standout-vehicle':'standout-vehicle'};
    var cat = function(c){
      var slug = CATMAP[c] || c;
      return (L === 'en' ? '' : '/' + L) + '/category/' + encodeURIComponent(slug) + '/';
    };
    return '<footer translate="no"><div class="container">'
      + '<div class="foot-grid">'
      + '<div class="foot-brand"><a class="brand" href="' + u('index') + '"><span class="brand-logo">GTA<b>VI</b></span> <span class="brand-tag">Guide</span></a>'
      + '<p>' + t.brandFoot + '</p></div>'
      + '<div class="foot"><h4>' + t.colG + '</h4><ul>'
      + '<li><a href="' + u('walkthrough') + '">' + t.story + '</a></li>'
      + '<li><a href="' + u('cheats') + '">' + t.cheats + '</a></li>'
      + '<li><a href="' + u('money') + '">' + t.money + '</a></li>'
      + '<li><a href="' + u('garage') + '">' + t.vdb + '</a></li>'
      + '<li><a href="' + u('animals') + '">' + t.animals + '</a></li>'
      + '<li><a href="' + u('weapons') + '">' + t.weapons + '</a></li>'
      + '<li><a href="' + u('map') + '">' + t.map + '</a></li></ul></div>'
      + '<div class="foot"><h4>' + t.colC + '</h4><ul>'
      + '<li><a href="' + u('news') + '">' + t.news + '</a></li>'
      + '<li><a href="' + u('about') + '">' + t.about + '</a></li>'
      + '<li><a href="' + u('index', '#top') + '">' + t.wanted + '</a></li>'
      + '<li><a href="' + u('contact') + '">' + t.tip + '</a></li></ul></div>'
      + '<div class="foot"><h4>' + t.colV + '</h4><ul>'
      + '<li><a href="' + cat('standout-vehicle') + '">' + t.exceptional + '</a></li>'
      + '<li><a href="' + cat('Cars') + '">' + t.cars + '</a></li>'
      + '<li><a href="' + cat('Motorcycles & Other') + '">' + t.motos + '</a></li>'
      + '<li><a href="' + cat('Watercraft') + '">' + t.boats + '</a></li></ul></div>'
      + '<div class="foot"><h4>' + t.colL + '</h4><ul>'
      + '<li><a href="' + u('privacy') + '">' + t.privacy + '</a></li>'
      + '<li><a href="' + u('terms') + '">' + t.terms + '</a></li>'
      + '<li><a href="' + u('credits') + '">' + t.credits + '</a></li>'
      + '<li><a href="' + u('contact') + '">' + t.contact + '</a></li></ul></div>'
      + '</div><div class="foot-legal">'
      + '<p><span class="star6">★</span> ' + t.disclaimer + '</p>'
      + '<p>' + t.copyright + '</p>'
      + '</div></div></footer>';
  }

  window.PageShell = {
    mount: function(active){
      var h = document.getElementById('siteHeader'), f = document.getElementById('siteFooter');
      if (h) h.outerHTML = header(active);
      if (f) f.outerHTML = footer();
      var burger = document.getElementById('burger'), nav = document.getElementById('mainNav');
      if (burger && nav) burger.addEventListener('click', function(){
        var open = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      // Let the runtime dictionary translate any remaining dynamic strings.
      if (window.GTA6_RETRANSLATE) window.GTA6_RETRANSLATE(document.body);
      document.dispatchEvent(new Event('gta6:shell'));
    }
  };
})();
