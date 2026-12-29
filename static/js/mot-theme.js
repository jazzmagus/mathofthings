/* Tema chiaro/scuro condiviso da tutte le pagine statiche.
   Va caricato nell'<head> insieme a /css/mot-theme.css: imposta data-theme su <html>
   prima del primo disegno e aggiunge la lampadina se la pagina non ha un suo pulsante
   con l'attributo data-theme-toggle. La scelta vale per tutto il sito. */
(function () {
  var KEY = 'mot-lezioni-theme', SITE_KEY = 'wcTheme';
  var root = document.documentElement;

  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function isDark() { return root.getAttribute('data-theme') === 'dark'; }

  function apply(dark) {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.classList.toggle('dark', dark);
    document.dispatchEvent(new CustomEvent('mot-theme', { detail: { dark: dark } }));
  }

  function toggle() {
    var dark = !isDark();
    apply(dark);
    write(KEY, dark ? 'dark' : 'light');
    write(SITE_KEY, dark ? '1' : '0');
  }

  var saved = read(KEY), site = read(SITE_KEY);
  apply(saved ? saved === 'dark'
    : site === '0' || site === '1' ? site === '1'
    : window.matchMedia('(prefers-color-scheme: dark)').matches);

  /* La stampa e' sempre su fondo chiaro. */
  var printing = false;
  window.addEventListener('beforeprint', function () { printing = isDark(); if (printing) apply(false); });
  window.addEventListener('afterprint', function () { if (printing) apply(true); printing = false; });

  var BULB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 16.5c.2-.9.6-1.5 1.2-2.1.8-.8 1.3-1.9 1.3-3.4a5 5 0 0 0-10 0c0 1.5.5 2.6 1.3 3.4.6.6 1 1.2 1.2 2.1"/><path d="M9.5 19.5h5"/><path d="M10.5 22.5h3"/><g class="mot-rays"><path d="M12 1.5v1"/><path d="M4.6 3.6l.7.7"/><path d="M19.4 3.6l-.7.7"/><path d="M1.5 11h1"/><path d="M21.5 11h1"/></g></svg>';

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mot-theme-toggle';
      btn.title = 'Cambia tema';
      btn.setAttribute('aria-label', 'Cambia tema chiaro/scuro');
      btn.innerHTML = BULB;
      document.body.appendChild(btn);
    }
    btn.addEventListener('click', toggle);
  });
})();
