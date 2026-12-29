/* Privola za kolačiće · K-POP Festival Croatia
   Nužna pohrana (jezik, skupljene kartice, ova privola) radi uvijek.
   Analitičke i marketinške skripte smiju se učitati samo kroz kpfConsent.when('analytics'|'marketing', fn). */
(function () {
  var KEY = 'kpf-consent', VERSION = 1, d = document, root = d.documentElement;
  var T = {
    hr: {
      title: 'Kolačići i privatnost',
      text: 'Uz vašu privolu koristimo Google Analytics kako bismo vidjeli koliko ljudi posjećuje stranicu i što ih zanima. Bez privole radi samo nužna pohrana (jezik i vaše photocard kartice).',
      more: 'Više o tome', all: 'Prihvati sve', nec: 'Samo nužni', set: 'Postavke', save: 'Spremi odabir',
      c_nec: 'Nužni', c_nec_d: 'Potrebni za rad stranice. Uvijek uključeni.',
      c_an: 'Analitički', c_an_d: 'Google Analytics: statistika posjeta i klikova, kako bismo poboljšali stranicu.',
      c_mk: 'Marketinški', c_mk_d: 'Mjerenje oglasa na društvenim mrežama i tražilicama. Trenutačno se ne koriste.'
    },
    en: {
      title: 'Cookies and privacy',
      text: 'With your consent we use Google Analytics to see how many people visit the site and what interests them. Without consent, only essential storage is used (your language and your photocards).',
      more: 'Learn more', all: 'Accept all', nec: 'Essential only', set: 'Settings', save: 'Save choice',
      c_nec: 'Essential', c_nec_d: 'Needed for the site to work. Always on.',
      c_an: 'Analytics', c_an_d: 'Google Analytics: visit and click statistics to improve the site.',
      c_mk: 'Marketing', c_mk_d: 'Measuring ads on social media and search engines. Not currently used.'
    }
  };
  var waiting = { analytics: [], marketing: [] };
  function read() { try { var c = JSON.parse(localStorage.getItem(KEY)); return c && c.v === VERSION ? c : null; } catch (e) { return null; } }
  function write(an, mk) {
    var c = { v: VERSION, analytics: !!an, marketing: !!mk, date: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    run(c); close();
    try { window.dispatchEvent(new CustomEvent('kpf-consent', { detail: c })); } catch (e) {}
  }
  function run(c) {
    ['analytics', 'marketing'].forEach(function (k) {
      if (c && c[k]) { waiting[k].splice(0).forEach(function (fn) { try { fn(); } catch (e) {} }); }
    });
  }
  window.kpfConsent = {
    when: function (cat, fn) { var c = read(); if (c && c[cat]) fn(); else waiting[cat].push(fn); },
    open: function () { show(true); },
    get: read
  };

  var css = '#kpf-cc{position:fixed;z-index:100;left:16px;right:16px;bottom:16px;max-width:560px;margin-inline:auto;background:#140C33;color:#fff;border:1px solid rgba(255,255,255,.18);box-shadow:8px 8px 0 #FF4FA3;padding:20px;font:15px/1.5 Montserrat,system-ui,sans-serif}' +
    '#kpf-cc h2{margin:0 0 6px;font-size:18px;font-weight:900}#kpf-cc p{margin:0 0 14px;color:#D9CFF0}#kpf-cc a{color:#7DD3F7}' +
    '#kpf-cc .b{display:flex;flex-wrap:wrap;gap:8px}#kpf-cc button{min-height:44px;padding:8px 16px;font:800 14px Montserrat,system-ui,sans-serif;cursor:pointer;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff}' +
    '#kpf-cc button.p{background:#FF4FA3;border-color:#FF4FA3;color:#12081F}#kpf-cc button:focus-visible{outline:3px solid #7DD3F7;outline-offset:2px}' +
    '#kpf-cc .s{display:none;margin:0 0 14px;border-top:1px solid rgba(255,255,255,.14)}#kpf-cc.open .s{display:block}' +
    '#kpf-cc label{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.14);cursor:pointer}' +
    '#kpf-cc input{width:20px;height:20px;margin-top:2px;accent-color:#FF4FA3;flex:none}#kpf-cc label b{display:block}#kpf-cc label small{color:#D9CFF0}';

  var box;
  function lang() { return root.dataset.l === 'en' ? 'en' : 'hr'; }
  function build(withSettings) {
    var t = T[lang()], c = read() || {};
    if (!box) {
      var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);
      box = d.createElement('section'); box.id = 'kpf-cc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'kpf-cc-t');
      d.body.appendChild(box);
    }
    box.innerHTML = '<h2 id="kpf-cc-t">' + t.title + '</h2><p>' + t.text + ' <a href="pravno.html#kolacici">' + t.more + '</a></p>' +
      '<div class="s">' +
      '<label><input type="checkbox" checked disabled><span><b>' + t.c_nec + '</b><small>' + t.c_nec_d + '</small></span></label>' +
      '<label><input type="checkbox" id="kpf-an"' + (c.analytics ? ' checked' : '') + '><span><b>' + t.c_an + '</b><small>' + t.c_an_d + '</small></span></label>' +
      '<label><input type="checkbox" id="kpf-mk"' + (c.marketing ? ' checked' : '') + '><span><b>' + t.c_mk + '</b><small>' + t.c_mk_d + '</small></span></label>' +
      '</div><div class="b"><button class="p" data-a="all">' + t.all + '</button><button data-a="nec">' + t.nec + '</button><button data-a="set">' + t.set + '</button></div>';
    box.classList.toggle('open', !!withSettings);
    box.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.dataset.a;
        if (a === 'all') write(true, true);
        else if (a === 'nec') write(false, false);
        else if (!box.classList.contains('open')) { box.classList.add('open'); b.textContent = T[lang()].save; }
        else write(d.getElementById('kpf-an').checked, d.getElementById('kpf-mk').checked);
      });
    });
    if (withSettings) { var sb = box.querySelector('[data-a="set"]'); sb.textContent = t.save; }
  }
  function show(withSettings) { build(withSettings); box.style.display = 'block'; box.querySelector('button').focus(); }
  function close() { if (box) box.style.display = 'none'; }

  function init() {
    var c = read();
    if (c) run(c); else show(false);
    d.querySelectorAll('[data-cookie-settings]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); show(true); });
    });
    /* jezik se može promijeniti dok je traka otvorena */
    new MutationObserver(function () { if (box && box.style.display !== 'none') build(box.classList.contains('open')); })
      .observe(root, { attributes: true, attributeFilter: ['data-l'] });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
