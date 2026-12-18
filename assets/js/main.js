/* ==========================================================================
   choiho.com — behaviour
   - Theme: html[data-theme="dark"|"light"], saved in localStorage("ch-theme").
     First visit follows prefers-color-scheme (bootstrap script in <head>).
   - Language: html[data-lang="ko"|"en"] + lang attribute, saved in
     localStorage("ch-lang"). Korean text in the HTML is the source; English
     comes from window.CH_I18N.en (assets/js/i18n.js).
   - Mobile/tablet menu toggle (<= 1199px).
   No dependencies. Safe to load at the end of <body>.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var dict = window.CH_I18N || { ko: {}, en: {} };
  var KO_SOURCE = {};      // Korean text captured from the DOM
  var KO_ATTR = {};        // Korean attribute values captured from the DOM

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
  }
  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function t(key) {
    var lang = root.getAttribute('data-lang') || 'ko';
    var table = dict[lang] || {};
    if (table[key] != null) return table[key];
    if (dict.ko && dict.ko[key] != null) return dict.ko[key];
    return KO_SOURCE[key] != null ? KO_SOURCE[key] : key;
  }

  /* ---------------- Language ---------------- */
  function captureSource() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!(key in KO_SOURCE)) KO_SOURCE[key] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        var attr = parts[0].trim(), key = parts[1].trim();
        if (!(key in KO_ATTR)) KO_ATTR[key] = el.getAttribute(attr);
      });
    });
  }

  function applyLang(lang) {
    if (lang !== 'en') lang = 'ko';
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    var table = dict[lang] || {};

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = lang === 'ko' ? KO_SOURCE[key] : table[key];
      if (value != null) el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        var attr = parts[0].trim(), key = parts[1].trim();
        var value = lang === 'ko' ? KO_ATTR[key] : (table[key] != null ? table[key] : KO_ATTR[key]);
        if (value != null) el.setAttribute(attr, value);
      });
    });
    document.querySelectorAll('[data-lang-set]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-set') === lang));
    });
    updateThemeLabel();
    updateMenuLabel();
  }

  /* ---------------- Theme ---------------- */
  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }
  function updateThemeLabel() {
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) btn.setAttribute('aria-label', t(currentTheme() === 'light' ? 'theme.toDark' : 'theme.toLight'));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', currentTheme() === 'light' ? '#F1EDE4' : '#0E1B29');
  }
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    store('ch-theme', theme);
    updateThemeLabel();
  }

  /* ---------------- Menu ---------------- */
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('ch-nav');
  function updateMenuLabel() {
    if (!menuBtn) return;
    var open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
  }
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    updateMenuLabel();
  }

  /* ---------------- Init ---------------- */
  captureSource();

  var themeBtn = document.querySelector('[data-theme-toggle]');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(currentTheme() === 'light' ? 'dark' : 'light');
  });

  document.querySelectorAll('[data-lang-set]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang-set');
      store('ch-lang', lang);
      applyLang(lang);
    });
  });

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.matchMedia('(min-width: 1200px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  // Follow the OS theme until the visitor picks one.
  var mqLight = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
  if (mqLight && mqLight.addEventListener) {
    mqLight.addEventListener('change', function (e) {
      if (!read('ch-theme')) { root.setAttribute('data-theme', e.matches ? 'light' : 'dark'); updateThemeLabel(); }
    });
  }

  // ?lang=en in the URL wins, then the saved choice, else Korean.
  var urlLang = null;
  try { urlLang = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  applyLang(urlLang || read('ch-lang') || 'ko');
})();
