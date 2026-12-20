/* „Personalizează-ți tortul”: alegi, iar mesajul pleacă gata scris pe WhatsApp. */
(function () {
  var P = window.PERSONALIZARE, D = window.COFETARIE || {}, dlg = document.getElementById('personalizat');
  if (!P || !dlg) return;
  var f = dlg.querySelector('form');

  function chips(id, lista, tip) {
    document.getElementById(id).innerHTML = lista.map(function (t) {
      return '<label class="chip"><input type="' + tip + '" name="' + id + '" value="' + t + '"><span>' + t + '</span></label>';
    }).join('');
  }
  chips('p-creme', P.creme, 'checkbox');
  chips('p-increma', P.inCrema, 'checkbox');
  chips('p-blat', P.blat, 'radio');
  chips('p-ornare', P.ornare, 'radio');

  /* data: cel mai devreme peste [zileTort] zile, dacă e un număr */
  var z = parseInt(D.zileTort, 10), azi = new Date(); azi.setDate(azi.getDate() + (z > 0 ? z : 1));
  f.data.min = azi.getFullYear() + "-" + String(azi.getMonth() + 1).padStart(2, "0") + "-" + String(azi.getDate()).padStart(2, "0");

  /* cremele: între 1 și maxCreme */
  var cremeBox = document.getElementById('p-creme'), contor = document.getElementById('p-contor');
  function creme() { return [].slice.call(cremeBox.querySelectorAll('input:checked')); }
  cremeBox.addEventListener('change', function () {
    var n = creme().length;
    cremeBox.querySelectorAll('input:not(:checked)').forEach(function (i) { i.disabled = n >= P.maxCreme; });
    contor.textContent = n ? n + ' din ' + P.maxCreme : 'alege 1–' + P.maxCreme;
    dlg.classList.remove('lipsa');
  });

  function ales(nume) { return [].slice.call(f.querySelectorAll('input[name="' + nume + '"]:checked')).map(function (i) { return i.value; }).join(', '); }
  function zi(v) { if (!v) return ''; var p = v.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; }

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!creme().length) { dlg.classList.add('lipsa'); cremeBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    var r = [['Ocazia', f.ocazia.value], ['Creme', ales('p-creme')], ['În cremă', ales('p-increma')], ['Blat', ales('p-blat')],
             ['Ornare', ales('p-ornare')], ['Persoane', f.persoane.value], ['Data', zi(f.data.value)], ['Scris pe tort', f.scris.value], ['Alte detalii', f.detalii.value]];
    var text = 'Bună ziua! Aș vrea un tort personalizat:\n' +
      r.filter(function (x) { return x[1] && x[1].trim(); }).map(function (x) { return '• ' + x[0] + ': ' + x[1].trim(); }).join('\n') +
      (f.nume.value.trim() ? '\n\nMulțumesc, ' + f.nume.value.trim() : '\n\nMulțumesc!');
    window.open('https://wa.me/' + (D.whatsapp || '') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });

  document.querySelectorAll('[data-deschide="personalizat"]').forEach(function (b) { b.addEventListener('click', function () { dlg.showModal(); }); });
  dlg.querySelector('.inchide').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
