/* Google Analytics 4 uz privolu (Consent Mode v2) · K-POP Festival Croatia
   Google se učitava tek kad posjetitelj prihvati analitičke kolačiće. */
(function () {
  var GA_ID = 'G-Z6DBCYWCNN';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied',
    functionality_storage: 'granted', security_storage: 'granted',
    wait_for_update: 500
  });

  var loaded = false;
  function loadGA() {
    if (loaded) return; loaded = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }
  function apply(c) {
    gtag('consent', 'update', {
      analytics_storage: c.analytics ? 'granted' : 'denied',
      ad_storage: c.marketing ? 'granted' : 'denied',
      ad_user_data: c.marketing ? 'granted' : 'denied',
      ad_personalization: c.marketing ? 'granted' : 'denied'
    });
    if (c.analytics) loadGA();
    if (!c.analytics) {
      /* povučena privola: obriši Googleove kolačiće */
      document.cookie.split(';').forEach(function (k) {
        var n = k.split('=')[0].trim();
        if (/^_ga/.test(n)) {
          var host = location.hostname.replace(/^www\./, '');
          document.cookie = n + '=; Max-Age=0; path=/';
          document.cookie = n + '=; Max-Age=0; path=/; domain=.' + host;
        }
      });
    }
  }
  if (window.kpfConsent) {
    var c = window.kpfConsent.get();
    if (c) apply(c);
  }
  window.addEventListener('kpf-consent', function (e) { apply(e.detail); });

  /* Vlastiti događaji (šalju se samo ako je GA učitan, tj. uz privolu) */
  function ev(name, params) { if (loaded) gtag('event', name, params); }
  function where(el) { var s = el.closest('section, header, footer'); return s ? (s.id || s.className.split(' ')[0] || s.tagName.toLowerCase()) : 'page'; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a, button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/entrio\.hr/.test(href)) ev('kpf_ticket_click', { link_location: where(a), link_url: href });
    else if (/facebook\.com|instagram\.com/.test(href)) ev('kpf_social_click', { network: /instagram/.test(href) ? 'instagram' : 'facebook', link_location: where(a) });
    else if (href === '#ulaznice') ev('kpf_tickets_section', { link_location: where(a) });
    else if (a.id === 'l-hr' || a.id === 'l-en') ev('kpf_language', { language: a.id.slice(2) });
    else if (a.classList.contains('pc')) ev('kpf_photocard', { card: a.dataset.id || '' });
    else if (a.dataset.c && a.closest('.fans')) ev('kpf_lightstick_color', { color: a.dataset.c });
  }, true);
})();
