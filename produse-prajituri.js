/* PRĂJITURILE. Pentru un client nou: schimbi numele, prețul, detaliile și pui poza.
   poza: calea fișierului, ex. 'poze/prajitura-01.jpg'. Gol = se vede caseta cu desen și eticheta.
   categorie: una din cheile din CATEGORII_PRAJITURI.
   În fereastra de detalii: „blat” = aluatul, „crema” = umplutura, „portii” = cum se vinde. */
window.CATEGORII_PRAJITURI = [
  ['casa', 'De casă'], ['ciocolata', 'Cu ciocolată'], ['fructe', 'Cu fructe'],
  ['crema', 'Cu cremă'], ['fine', 'Fine'], ['tavi', 'Tăvi și cutii']
];

(function () {
  var ordine = ['casa', 'ciocolata', 'fructe', 'crema', 'fine', 'casa', 'fructe', 'tavi',
                'ciocolata', 'crema', 'fine', 'casa', 'fructe', 'ciocolata', 'tavi', 'crema',
                'fine', 'casa', 'fructe', 'ciocolata', 'crema', 'tavi', 'fine', 'casa'];
  window.PRAJITURI = ordine.map(function (c) {
    return {
      nume: '[Numele prăjiturii]',
      categorie: c,
      pret: '[..] lei/buc',
      blat: '[aluat]', crema: '[umplutură]', portii: c === 'tavi' ? '[tavă / cutie]' : 'la bucată',
      poza: ''
    };
  });
})();
