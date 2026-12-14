/* PulsePin theme: light / dark, shared by index.html, brand-book.html and bmc.html.
   Load in <head> (not deferred) so the theme is set before the first paint. */
(function () {
  var KEY = 'pp-theme';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === 'dark' || v === 'light' ? v : null; } catch (e) { return null; }
  }
  function system() { return mq && mq.matches ? 'dark' : 'light'; }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0D1821' : '#F7F7FA');
    var btns = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      btns[i].setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btns[i].setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  apply(saved() || system());

  // Follow the OS setting until the visitor picks a theme themselves.
  if (mq) {
    var onChange = function () { if (!saved()) apply(system()); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  }

  // Keep several open tabs in step.
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(saved() || system()); });

  function toggle() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    // Suppress colour transitions for one frame so the swap is instant everywhere.
    root.classList.add('theme-switching');
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
    window.setTimeout(function () { root.classList.remove('theme-switching'); }, 60);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-theme-toggle]') : null;
    if (t) { e.preventDefault(); toggle(); }
  });
  document.addEventListener('DOMContentLoaded', function () { apply(root.getAttribute('data-theme')); });

  window.PulsePinTheme = { toggle: toggle, get: function () { return root.getAttribute('data-theme'); } };
})();
