/* English Quest light/dark theme: applied before first paint (no flash), one-tap toggle.
   Shares localStorage 'eq_reading_theme' with the reading settings drawer. */
(function () {
  var KEY = 'eq_reading_theme', VALID = ['light', 'warm', 'dark', 'sage'];
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function initial() {
    var t = saved();
    if (VALID.indexOf(t) >= 0) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function paint(t) {
    root.setAttribute('data-theme', t);
    if (root.hasAttribute('data-en-theme')) root.setAttribute('data-en-theme', t === 'dark' ? 'dark' : t === 'warm' ? 'warm' : 'light');
    if (document.body) document.body.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head && document.head.appendChild(meta); }
    meta.content = t === 'dark' ? '#121314' : '#fbfaf7';
  }
  function set(t) {
    try { localStorage.setItem(KEY, t); } catch (e) {}
    paint(t);
    try { document.dispatchEvent(new CustomEvent('eq-theme-change', { detail: { theme: t } })); } catch (e) {}
  }
  paint(initial());
  window.eqSetTheme = set;

  var SUN = '<svg class="wa-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  var MOON = '<svg class="wa-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';

  function mount() {
    if (document.body) document.body.setAttribute('data-theme', root.getAttribute('data-theme'));
    if (document.querySelector('.wa-theme-toggle')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'wa-theme-toggle';
    b.innerHTML = SUN + MOON + '<span></span>';
    function label() {
      var dark = root.getAttribute('data-theme') === 'dark';
      var en = /^en/i.test(root.lang || '');
      b.querySelector('span').textContent = en ? (dark ? 'Dark' : 'Light') : (dark ? '墨黑' : '和紙白');
      b.setAttribute('aria-label', en ? (dark ? 'Dark background on. Switch to white background' : 'White background on. Switch to dark background')
        : (dark ? '目前為黑背景，切換為白背景' : '目前為白背景，切換為黑背景'));
      b.setAttribute('aria-pressed', String(dark));
      b.title = b.getAttribute('aria-label');
    }
    b.addEventListener('click', function () { set(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });
    new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    label();
    document.body.appendChild(b);
    // EN Academy's own theme buttons also switch the site-wide theme
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-theme-set]');
      if (t && VALID.indexOf(t.getAttribute('data-theme-set')) >= 0) set(t.getAttribute('data-theme-set'));
    });
  }
  // keep other open tabs in sync
  window.addEventListener('storage', function (e) { if (e.key === KEY && VALID.indexOf(e.newValue) >= 0) paint(e.newValue); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
