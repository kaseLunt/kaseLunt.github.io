(function () {
  'use strict';

  var reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Theme Toggle (Warm Dark <-> Warm Paper Light) */
  var themeBtn = document.getElementById('theme-toggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (themeBtn) themeBtn.textContent = 'Dark';
      if (metaTheme) metaTheme.setAttribute('content', '#fbfbfa');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeBtn) themeBtn.textContent = 'Light';
      if (metaTheme) metaTheme.setAttribute('content', '#141413');
    }
  }

  applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next =
        document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem('kl-theme', next);
      } catch (_) {}
    });
  }

  /* 2. Inline Email Copy */
  var copyBtn = document.getElementById('copy-email');
  var copyHint = document.getElementById('copy-email-hint');
  var copyTimer = null;

  function copyFallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_) {}
    document.body.removeChild(ta);
  }

  if (copyBtn && copyHint) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'kaselunt.dev@gmail.com';
      if (
        window.location.protocol !== 'file:' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        navigator.clipboard.writeText(email).catch(function () {
          copyFallback(email);
        });
      } else {
        copyFallback(email);
      }
      copyHint.textContent = 'Copied to clipboard.';
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyHint.textContent = 'Click to copy email.';
      }, 1800);
    });
  }

  /* 3. Respect Reduced Motion on Skein Loop */
  var skVideo = document.getElementById('sk-video');
  if (skVideo && reducedMotion) {
    skVideo.removeAttribute('autoplay');
    skVideo.pause();
  }
})();
