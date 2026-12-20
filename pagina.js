/* Comun pentru Torturi și Prăjituri: completează datele firmei, face grila, filtrul și fereastra cu detalii. */
(function () {
  var D = window.COFETARIE || {};

  /* datele firmei */
  document.querySelectorAll('[data-camp]').forEach(function (el) {
    var v = D[el.dataset.camp]; if (v) el.textContent = v;
  });
  function linkuri() {
    document.querySelectorAll('[data-link]').forEach(function (a) {
      var tip = a.dataset.link;
      if (tip === 'telefon' && D.telefonLink) a.href = 'tel:' + D.telefonLink;
      else if (tip === 'whatsapp' && D.whatsapp) { a.href = 'https://wa.me/' + D.whatsapp; a.target = '_blank'; a.rel = 'noopener'; }
      else { a.removeAttribute('href'); a.setAttribute('role', 'link'); a.setAttribute('aria-disabled', 'true');
             a.title = tip === 'telefon' ? 'Completează telefonLink în date.js' : 'Completează whatsapp în date.js'; }
    });
  }

  /* desenele din casetele fără poză: tort pe etaje, tort rotund, felie */
  var DESENE = [
    '<svg class="desen" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M60 22v10"/><path d="M60 18c-1.6 2-1.6 3.4 0 4 1.6-.6 1.6-2 0-4z"/><rect x="42" y="32" width="36" height="22" rx="2.5"/><path d="M42 38c3 4 6 4 9 0s6 4 9 0 6 4 9 0 6 4 9 0"/><rect x="31" y="54" width="58" height="26" rx="2.5"/><path d="M31 61c3.6 4 7.2 4 10.8 0s7.2 4 10.8 0 7.2 4 10.8 0 7.2 4 10.8 0 7.2 4 10.8 0"/><path d="M22 86h76"/><path d="M60 86v12M46 98h28"/></svg>',
    '<svg class="desen" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="60" cy="48" rx="31" ry="8.5"/><path d="M29 48v28M91 48v28"/><path d="M29 76c0 4.7 13.9 8.5 31 8.5s31-3.8 31-8.5"/><path d="M29 52c2 6 4 6 6 0M47 55c2 8 4 8 6 0M68 55c2 6 4 6 6 0M85 52c2 7 4 7 6 0"/><circle cx="50" cy="45" r="3"/><circle cx="60" cy="42.5" r="3"/><circle cx="70" cy="45.5" r="3"/><ellipse cx="60" cy="88" rx="42" ry="9"/></svg>',
    '<svg class="desen" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M26 84h68V56L26 70z"/><path d="M26 70l68-14"/><path d="M26 77h68M26 63.5l68-.5"/><path d="M94 56l-6-10-62 24"/><circle cx="84" cy="45" r="3.5"/><path d="M84 41.5c0-3 2-4.5 4-5"/><ellipse cx="60" cy="90" rx="44" ry="7"/></svg>'
  ];
  window.casetaPoza = function (poza, eticheta, i) {
    return '<figure class="poza">' + (poza ? '<img src="' + poza + '" alt="" loading="lazy" decoding="async">' : DESENE[i % DESENE.length]) +
      '<figcaption class="eticheta">' + eticheta + '</figcaption></figure>';
  };

  /* grila de produse */
  var lista = window.TORTURI || window.PRAJITURI || [];
  var categorii = window.CATEGORII_TORTURI || window.CATEGORII_PRAJITURI || [];
  var numeCat = {}; categorii.forEach(function (c) { numeCat[c[0]] = c[1]; });
  var tip = window.TORTURI ? 'tortului' : 'prăjiturii';
  var grila = document.getElementById('grila');
  var bara = document.querySelector('.categorii');
  function nr(i) { return (i < 9 ? '0' : '') + (i + 1); }

  if (grila) {
    grila.innerHTML = lista.map(function (p, i) {
      return '<li class="produs" data-cat="' + p.categorie + '"><button type="button" data-i="' + i + '">' +
        casetaPoza(p.poza, 'Poza ' + tip + ' · ' + nr(i), i) +
        '<span class="produs-text"><span class="produs-nr">N°' + nr(i) + '</span>' +
        '<span class="produs-nume">' + p.nume + '</span><span class="produs-pret">' + p.pret + '</span></span></button></li>';
    }).join('');
  }

  /* categorii + filtru */
  if (bara) {
    categorii.forEach(function (c) {
      var b = document.createElement('button');
      b.className = 'cat'; b.dataset.cat = c[0]; b.textContent = c[1]; b.setAttribute('aria-pressed', 'false');
      bara.appendChild(b);
    });
    bara.addEventListener('click', function (e) {
      var b = e.target.closest('.cat'); if (!b) return;
      bara.querySelectorAll('.cat').forEach(function (x) { var on = x === b; x.classList.toggle('activ', on); x.setAttribute('aria-pressed', on); });
      var cat = b.dataset.cat, k = 0;
      grila.querySelectorAll('.produs').forEach(function (li) {
        var arata = cat === 'toate' || li.dataset.cat === cat;
        li.classList.toggle('ascuns', !arata);
        li.classList.remove('intra');
        if (arata) { void li.offsetWidth; li.style.animationDelay = Math.min(k++, 8) * 40 + 'ms'; li.classList.add('intra'); }
      });
    });
  }

  /* fereastra cu detalii */
  var dlg = document.getElementById('detaliu');
  function seteaza(id, t) { var el = document.getElementById(id); if (el) el.textContent = t; }
  if (grila && dlg) {
    grila.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]'); if (!b) return;
      var i = +b.dataset.i, p = lista[i];
      document.getElementById('d-poza').innerHTML = casetaPoza(p.poza, 'Poza ' + tip + ' · ' + nr(i), i);
      seteaza('d-nr', 'N°' + nr(i)); seteaza('d-nume', p.nume); seteaza('d-cat', numeCat[p.categorie] || '');
      seteaza('d-blat', p.blat || ''); seteaza('d-crema', p.crema || ''); seteaza('d-portii', p.portii || ''); seteaza('d-pret', p.pret || '');
      dlg.showModal();
    });
    dlg.querySelector('.inchide').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  linkuri();
  var vr = document.getElementById('ver'); if (vr) vr.textContent = 'v5 · ' + innerWidth + 'px';
})();
