/* HanBass Dev — language, theme and menu controls. No dependencies, no tracking. */
(function () {
  'use strict';
  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    var label = document.querySelectorAll('[data-lang-label]');
    for (var i = 0; i < label.length; i++) label[i].textContent = lang === 'vi' ? 'EN' : 'VI';
    var btns = document.querySelectorAll('[data-action="lang"]');
    for (var j = 0; j < btns.length; j++) {
      btns[j].setAttribute('aria-label', lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt');
    }
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#111214' : '#f7f7f4');
  }

  applyLang(root.getAttribute('data-lang') || 'vi');
  applyTheme(root.getAttribute('data-theme') || 'light');

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'lang') {
      var next = root.getAttribute('data-lang') === 'vi' ? 'en' : 'vi';
      applyLang(next);
      store('lang', next);
    } else if (action === 'theme') {
      var nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      store('theme', nextTheme);
    } else if (action === 'menu') {
      var nav = document.getElementById('mobile-nav');
      var open = nav.classList.toggle('open');
      el.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  });

  // Follow the OS theme while the user has not chosen one explicitly.
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
      if (!saved) applyTheme(e.matches ? 'dark' : 'light');
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
  }

  var y = document.querySelectorAll('[data-year]');
  for (var k = 0; k < y.length; k++) y[k].textContent = String(new Date().getFullYear());
})();
