/* PRODUSELE. Pentru un client nou: schimbi numele, prețul, detaliile și pui poza.
   poza: calea fișierului, ex. 'poze/tort-01.jpg'. Gol = se vede caseta cu desen și eticheta.
   categorie: una din cheile din CATEGORII_TORTURI. */
window.CATEGORII_TORTURI = [
  ['nunta', 'Nuntă'], ['botez', 'Botez'], ['aniversare', 'Aniversări'],
  ['copii', 'Copii'], ['majorat', 'Majorat'], ['tematice', 'Tematice']
];

(function () {
  var ordine = ['nunta', 'aniversare', 'copii', 'botez', 'nunta', 'majorat', 'tematice', 'aniversare',
                'copii', 'nunta', 'botez', 'aniversare', 'tematice', 'majorat', 'copii', 'nunta',
                'aniversare', 'botez', 'tematice', 'copii', 'nunta', 'aniversare', 'majorat', 'botez'];
  window.TORTURI = ordine.map(function (c) {
    return {
      nume: '[Numele tortului]',
      categorie: c,
      pret: 'de la [..] lei/kg',
      blat: '[blat]', crema: '[cremă]', portii: '[X] porții',
      poza: ''
    };
  });
})();
