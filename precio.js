// Precio por país: en México se muestra el total en pesos y se usa la oferta en MXN.
(function () {
  var CK = {
    def: 'https://pay.cakto.com.br/n5kyr2a_1387041',
    MX: 'https://pay.cakto.com.br/d4tvc3e',
  };
  var tzMX = /^America\/(Mexico_City|Monterrey|Merida|Cancun|Chihuahua|Ciudad_Juarez|Hermosillo|Mazatlan|Matamoros|Ojinaga|Tijuana|Bahia_Banderas)$/;
  function guess() {
    try { return tzMX.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? 'MX' : ''; } catch (e) { return ''; }
  }
  var pais = guess();
  var listo = [];
  window.MN = {
    pais: function () { return pais; },
    checkout: function () { return pais === 'MX' ? CK.MX : CK.def; },
    mx: function () { return pais === 'MX'; },
    alListo: function (fn) { listo.push(fn); fn(); },
  };
  function aplicar() {
    document.querySelectorAll('[data-mx]').forEach(function (el) {
      if (!el.dataset.us) el.dataset.us = el.innerHTML;
      el.innerHTML = pais === 'MX' ? el.dataset.mx : el.dataset.us;
    });
    listo.forEach(function (fn) { try { fn(); } catch (e) {} });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicar); else aplicar();
  var ctl = window.AbortController ? new AbortController() : null;
  if (ctl) setTimeout(function () { ctl.abort(); }, 2500);
  fetch('/pais', ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json(); }).then(function (j) {
    if (j && j.c && j.c !== pais) { pais = j.c === 'MX' ? 'MX' : j.c; aplicar(); }
  }).catch(function () {});
})();
