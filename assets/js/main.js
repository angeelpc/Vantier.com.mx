/* Vantier — main.js (sin dependencias) */
(function () {
  var WA = '523341063142';
  var lang = document.documentElement.lang.slice(0, 2);

  /* Menú: popover sólo en pantallas angostas, lista en línea en escritorio */
  var menu = document.getElementById('site-menu');
  var mq = window.matchMedia('(max-width: 980px)');
  function syncMenu() {
    if (!menu) return;
    if (mq.matches) menu.setAttribute('popover', 'auto');
    else menu.removeAttribute('popover');
  }
  syncMenu();
  mq.addEventListener('change', syncMenu);
  if (menu) menu.addEventListener('click', function (e) {
    if (e.target.closest('a') && menu.hasAttribute('popover') && menu.hidePopover) {
      try { menu.hidePopover(); } catch (_) {}
    }
  });

  /* Medición de conversiones (GA4 / GTM / Meta Pixel si están instalados) */
  window.dataLayer = window.dataLayer || [];
  function track(name, params) {
    params = params || {};
    params.language = lang;
    window.dataLayer.push(Object.assign({ event: name }, params));
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    if (typeof window.fbq === 'function') window.fbq('track', 'Contact', params);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('wa.me') > -1) track('whatsapp_click', { link_location: a.dataset.loc || 'page' });
    else if (href.indexOf('tel:') === 0) track('phone_click', { link_location: a.dataset.loc || 'page' });
    else if (href.indexOf('mailto:') === 0) track('email_click', { link_location: a.dataset.loc || 'page' });
  });

  /* Formulario de cotización → WhatsApp con mensaje prellenado */
  var form = document.getElementById('quote-form');
  if (form) {
    var today = new Date();
    var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    var date = form.querySelector('#q-date');
    if (date) date.min = iso;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var L = JSON.parse(form.dataset.labels);
      var v = function (id) { var el = form.querySelector('#' + id); return el ? el.value.trim() : ''; };
      var lines = [L.intro, ''];
      var pairs = [['service', 'q-service'], ['from', 'q-from'], ['to', 'q-to'], ['date', 'q-date'], ['time', 'q-time'], ['pax', 'q-pax'], ['bags', 'q-bags'], ['flight', 'q-flight'], ['name', 'q-name']];
      pairs.forEach(function (p) { var val = v(p[1]); if (val) lines.push('• ' + L[p[0]] + ': ' + val); });
      lines.push('', L.outro);
      track('generate_lead', { method: 'quote_form', service: v('q-service') });
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }

  /* Recordar idioma elegido y sugerir inglés a visitantes con navegador en inglés */
  document.querySelectorAll('.lang a').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('vantier-lang', a.hreflang.slice(0, 2)); } catch (_) {} });
  });
  var saved = null;
  try { saved = localStorage.getItem('vantier-lang'); } catch (_) {}
  var hint = document.getElementById('lang-hint');
  var nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  if (hint && !saved && lang === 'es' && /^en/i.test(nav)) {
    hint.hidden = false;
    hint.querySelector('button').addEventListener('click', function () {
      hint.hidden = true;
      try { localStorage.setItem('vantier-lang', 'es'); } catch (_) {}
    });
  }
})();
