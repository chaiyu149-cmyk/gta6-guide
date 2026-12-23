/* Geo-aware analytics consent for GTA VI Guide.
   Regulated visitors get an accept/reject banner before Google tags load.
   Other regions keep the existing analytics behavior without a banner. */
(function () {
  'use strict';

  var STORAGE_KEY = 'gta6_analytics_consent_v1';
  var REGION_KEY = 'gta6_consent_region_override';
  var VERSION = '20261223c';
  var REGULATED = {
    GB: 1, AT: 1, BE: 1, BG: 1, HR: 1, CY: 1, CZ: 1, DK: 1, EE: 1,
    FI: 1, FR: 1, DE: 1, GR: 1, HU: 1, IE: 1, IT: 1, LV: 1, LT: 1,
    LU: 1, MT: 1, NL: 1, PL: 1, PT: 1, RO: 1, SK: 1, SI: 1, ES: 1,
    SE: 1, IS: 1, LI: 1, NO: 1, CH: 1
  };

  var I18N = {
    en: {
      title: 'Cookie preferences',
      body: 'We use Google Analytics to understand which guides and map features are useful. Essential browser storage always works; analytics tags load only after you accept. You can change your choice later.',
      accept: 'Accept analytics',
      reject: 'Reject',
      privacy: 'Privacy policy',
      settings: 'Cookie settings',
      reopen: 'Change cookie choice'
    },
    de: {
      title: 'Cookie-Einstellungen',
      body: 'Wir verwenden Google Analytics, um zu verstehen, welche Anleitungen und Kartenfunktionen hilfreich sind. Erforderlicher Browserspeicher ist immer aktiv; Analyse-Tags werden erst nach Ihrer Zustimmung geladen. Sie können Ihre Wahl später ändern.',
      accept: 'Analyse akzeptieren',
      reject: 'Ablehnen',
      privacy: 'Datenschutzerklärung',
      settings: 'Cookie-Einstellungen',
      reopen: 'Cookie-Auswahl ändern'
    },
    es: {
      title: 'Preferencias de cookies',
      body: 'Usamos Google Analytics para entender qué guías y funciones del mapa son útiles. El almacenamiento esencial del navegador siempre funciona; las etiquetas de análisis solo se cargan tras aceptar. Puedes cambiar tu elección más tarde.',
      accept: 'Aceptar análisis',
      reject: 'Rechazar',
      privacy: 'Política de privacidad',
      settings: 'Configuración de cookies',
      reopen: 'Cambiar elección de cookies'
    },
    fr: {
      title: 'Préférences de cookies',
      body: 'Nous utilisons Google Analytics pour comprendre quels guides et fonctions de carte sont utiles. Le stockage essentiel du navigateur reste toujours actif ; les balises d’analyse ne sont chargées qu’après votre acceptation. Vous pourrez modifier ce choix plus tard.',
      accept: 'Accepter l’analyse',
      reject: 'Refuser',
      privacy: 'Politique de confidentialité',
      settings: 'Paramètres des cookies',
      reopen: 'Modifier le choix des cookies'
    },
    it: {
      title: 'Preferenze cookie',
      body: 'Utilizziamo Google Analytics per capire quali guide e funzioni della mappa sono utili. Lo spazio di archiviazione essenziale del browser è sempre attivo; i tag di analisi vengono caricati solo dopo l’accettazione. Puoi modificare questa scelta in seguito.',
      accept: 'Accetta analisi',
      reject: 'Rifiuta',
      privacy: 'Privacy',
      settings: 'Impostazioni cookie',
      reopen: 'Modifica scelta cookie'
    },
    pl: {
      title: 'Ustawienia plików cookie',
      body: 'Używamy Google Analytics, aby rozumieć, które poradniki i funkcje mapy są przydatne. Niezbędna pamięć przeglądarki zawsze działa; tagi analityczne są ładowane dopiero po wyrażeniu zgody. Później możesz zmienić wybór.',
      accept: 'Zaakceptuj analitykę',
      reject: 'Odrzuć',
      privacy: 'Polityka prywatności',
      settings: 'Ustawienia cookies',
      reopen: 'Zmień wybór cookies'
    },
    ja: {
      title: 'Cookie設定',
      body: 'どのガイドやマップ機能が役立つかを把握するため、Google アナリティクスを使用します。必須のブラウザ保存領域は常に動作し、分析タグは同意後にのみ読み込まれます。選択は後から変更できます。',
      accept: '分析を許可',
      reject: '拒否',
      privacy: 'プライバシーポリシー',
      settings: 'Cookie設定',
      reopen: 'Cookieの選択を変更'
    },
    ko: {
      title: '쿠키 설정',
      body: '어떤 가이드와 지도 기능이 유용한지 파악하기 위해 Google 애널리틱스를 사용합니다. 필수 브라우저 저장소는 항상 작동하며, 분석 태그는 동의 후에만 로드됩니다. 선택은 나중에 변경할 수 있습니다.',
      accept: '분석 허용',
      reject: '거부',
      privacy: '개인정보 처리방침',
      settings: '쿠키 설정',
      reopen: '쿠키 선택 변경'
    }
  };

  var scriptEl = document.currentScript || document.querySelector('script[data-consent-src]');
  var loaderSrc = scriptEl && scriptEl.getAttribute('data-consent-src');
  var lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
  if (!I18N[lang]) lang = 'en';
  var copy = I18N[lang];
  var choice = readChoice();
  var loaderInjected = false;
  var bannerEl = null;

  window.dataLayer = window.dataLayer || [];

  function queueGtag() {
    window.dataLayer.push(arguments);
  }

  function readChoice() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return value === 'granted' || value === 'denied' ? value : null;
    } catch (e) {
      return null;
    }
  }

  function writeChoice(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) { /* private mode still applies for this page load */ }
  }

  function queryParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch (e) {
      return null;
    }
  }

  function regionOverride() {
    var param = queryParam('consent-region');
    if (param && /^[A-Za-z]{2}$/.test(param)) return param.toUpperCase();
    try {
      var stored = window.localStorage.getItem(REGION_KEY);
      if (stored && /^[A-Za-z]{2}$/.test(stored)) return stored.toUpperCase();
    } catch (e) { /* ignore */ }
    return null;
  }

  function privacyHref() {
    return lang === 'en' ? '/privacy' : '/' + lang + '/privacy/';
  }

  function pushConsent(state) {
    var payload = {
      ad_storage: state,
      analytics_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      functionality_storage: 'granted',
      security_storage: 'granted'
    };
    queueGtag('consent', 'update', payload);
    if (typeof window.gtag === 'function' && window.gtag !== queueGtag) {
      try { window.gtag('consent', 'update', payload); } catch (e) { /* dataLayer queue remains */ }
    }
  }

  function setDefaultDenied() {
    var payload = {
      ad_storage: 'denied',
      analytics_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
      wait_for_update: 500
    };
    queueGtag('consent', 'default', payload);
  }

  function injectLoader() {
    if (loaderInjected || !loaderSrc) return;
    loaderInjected = true;
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = loaderSrc;
    document.head.appendChild(tag);
  }

  function applyGranted() {
    pushConsent('granted');
    injectLoader();
  }

  function applyDenied() {
    pushConsent('denied');
  }

  function removeBanner() {
    if (bannerEl && bannerEl.parentNode) bannerEl.parentNode.removeChild(bannerEl);
    bannerEl = null;
    document.body.classList.remove('gta-consent-open');
  }

  function choose(value) {
    writeChoice(value);
    if (value === 'granted') applyGranted();
    else applyDenied();
    removeBanner();
    document.dispatchEvent(new CustomEvent('gta6:consent', { detail: { choice: value } }));
  }

  function injectStyles() {
    if (document.getElementById('gta-consent-styles')) return;
    var style = document.createElement('style');
    style.id = 'gta-consent-styles';
    style.textContent = [
      '.gta-consent-card{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:760px;margin:0 auto;',
      'background:rgba(14,14,24,.97);border:1px solid rgba(42,216,255,.28);border-left:3px solid #2ad8ff;',
      'border-radius:16px;box-shadow:0 18px 50px -18px rgba(0,0,0,.85);padding:18px 20px;color:#eef0fb;',
      'font:14px/1.6 "Chakra Petch",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}',
      '.gta-consent-card h2{margin:0 0 7px;font-family:"Anton","Arial Narrow",sans-serif;font-weight:400;letter-spacing:.03em;font-size:21px;}',
      '.gta-consent-card p{margin:0 0 14px;color:#c9cde0;font-size:13px;}',
      '.gta-consent-actions{display:flex;flex-wrap:wrap;gap:9px;align-items:center;}',
      '.gta-consent-btn{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:9px 15px;border-radius:10px;',
      'font-weight:700;font-size:12px;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;border:1px solid rgba(255,255,255,.16);}',
      '.gta-consent-accept{background:linear-gradient(90deg,#2ad8ff,#a06bff);color:#080812;border-color:transparent;}',
      '.gta-consent-reject{background:rgba(255,255,255,.06);color:#eef0fb;}',
      '.gta-consent-privacy{color:#2ad8ff;text-decoration:underline;text-underline-offset:3px;font-size:12px;margin-left:2px;}',
      '.gta-consent-inline-btn{display:inline-flex;margin:0 0 18px;padding:9px 14px;border-radius:999px;border:1px solid rgba(42,216,255,.35);',
      'background:rgba(42,216,255,.08);color:#bdefff;font:700 12px/1.2 "Chakra Petch",system-ui,sans-serif;cursor:pointer;}',
      '@media(max-width:600px){.gta-consent-card{left:10px;right:10px;bottom:10px;padding:16px;border-radius:14px}.gta-consent-actions{gap:8px}.gta-consent-btn{flex:1 1 auto}}'
    ].join('');
    document.head.appendChild(style);
  }

  function showBanner() {
    if (bannerEl || !document.body) return;
    injectStyles();
    bannerEl = document.createElement('section');
    bannerEl.className = 'gta-consent-card';
    bannerEl.setAttribute('role', 'region');
    bannerEl.setAttribute('aria-label', copy.title);
    bannerEl.innerHTML =
      '<h2>' + copy.title + '</h2>' +
      '<p>' + copy.body + '</p>' +
      '<div class="gta-consent-actions">' +
        '<button type="button" class="gta-consent-btn gta-consent-accept" data-consent="granted">' + copy.accept + '</button>' +
        '<button type="button" class="gta-consent-btn gta-consent-reject" data-consent="denied">' + copy.reject + '</button>' +
        '<a class="gta-consent-privacy" href="' + privacyHref() + '">' + copy.privacy + '</a>' +
      '</div>';
    bannerEl.addEventListener('click', function (event) {
      var button = event.target.closest ? event.target.closest('[data-consent]') : null;
      if (button) choose(button.getAttribute('data-consent'));
    });
    document.body.appendChild(bannerEl);
    document.body.classList.add('gta-consent-open');
  }

  function openSettings() {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    choice = null;
    setDefaultDenied();
    showBanner();
  }

  function bindSettingsButton(button) {
    if (!button || button.getAttribute('data-gta-consent-bound') === '1') return;
    button.setAttribute('data-gta-consent-bound', '1');
    button.addEventListener('click', openSettings);
  }

  function addPrivacySettingsButton() {
    var path = window.location.pathname.replace(/\/+$/, '');
    if (!/(^|\/)privacy(?:\.html|\/index\.html)?$/.test(path)) return;

    var existing = document.querySelector('[data-gta-consent-settings]');
    if (existing) {
      bindSettingsButton(existing);
      return;
    }

    var anchor = document.querySelector('.doc .updated') || document.querySelector('.doc h1') || document.querySelector('h1');
    if (!anchor || !anchor.parentNode) return;
    injectStyles();
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'gta-consent-inline-btn';
    button.setAttribute('data-gta-consent-settings', '');
    button.textContent = copy.settings;
    bindSettingsButton(button);
    anchor.parentNode.insertBefore(button, anchor.nextSibling);
  }

  function timezoneLooksRegulated() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* ignore */ }
    return tz.indexOf('Europe/') === 0 ||
      tz === 'Atlantic/Azores' || tz === 'Atlantic/Madeira' || tz === 'Atlantic/Canary';
  }

  function fetchRegion() {
    var override = regionOverride();
    if (override) return Promise.resolve(override);
    if (!window.fetch || typeof AbortSignal === 'undefined' || !AbortSignal.timeout) {
      return Promise.resolve(timezoneLooksRegulated() ? 'EU' : 'US');
    }
    return fetch('/cdn-cgi/trace', { cache: 'no-store', signal: AbortSignal.timeout(2500) })
      .then(function (res) { return res.ok ? res.text() : Promise.reject(new Error('trace failed')); })
      .then(function (text) {
        var match = /^loc=([A-Z]{2})$/m.exec(text);
        return match ? match[1] : (timezoneLooksRegulated() ? 'EU' : 'US');
      })
      .catch(function () { return timezoneLooksRegulated() ? 'EU' : 'US'; });
  }

  function init() {
    var forceSettings = queryParam('cookie-settings') === '1' || window.location.hash === '#cookie-settings';
    addPrivacySettingsButton();

    if (forceSettings) {
      showBanner();
      return;
    }

    if (choice === 'granted') {
      applyGranted();
      return;
    }
    if (choice === 'denied') {
      applyDenied();
      return;
    }

    fetchRegion().then(function (region) {
      if (REGULATED[region]) {
        showBanner();
      } else {
        applyGranted();
      }
    });
  }

  window.GTAConsent = {
    show: showBanner,
    grant: function () { choose('granted'); },
    reject: function () { choose('denied'); },
    choice: function () { return readChoice(); }
  };

  // Must run before the page's queued gtag('config') call. The external
  // loader is not injected until the applicable consent decision is known.
  setDefaultDenied();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
