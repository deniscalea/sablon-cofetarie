/* DATELE COFETĂRIEI. Pentru un client nou schimbi doar aici.
   Tot ce e între [ ] rămâne vizibil pe site, ca să se vadă ce trebuie completat. */
window.COFETARIE = {
  nume: '[Numele cofetăriei]',
  logo: 'Aurora',           // numele scris de mână în logoul de la intrare (inventat pentru demo)
  oras: '[Oraș]',
  telefon: '07xx xxx xxx',
  telefonLink: '',          // ex: '0712345678' (fără spații). Gol = linkul nu sună nicăieri.
  whatsapp: '',             // ex: '40712345678'
  adresa: '[Strada, nr.]',
  program: '[Luni–Vineri 8–20]',
  programSambata: '[Sâmbătă 9–14]',
  firma: '[Firma SRL · CUI ....]',
  zileTort: '[X]'           // cu câte zile înainte se comandă un tort
};

/* PERSONALIZEAZĂ-ȚI TORTUL (pagina Torturi). Listele se schimbă după ce face cofetăria.
   Mesajul ajunge gata scris pe WhatsApp-ul de mai sus. */
window.PERSONALIZARE = {
  maxCreme: 3,
  creme: ['Ciocolată', 'Vanilie', 'Ciocolată albă cu mascarpone', 'Caramel sărat', 'Fistic', 'Tiramisu',
          'Cappuccino', 'Lămâie', 'Iaurt cu fructe de pădure', 'Brânză (cheesecake)', 'Mousse de zmeură', 'Mousse de căpșuni'],
  inCrema: ['Fructe proaspete', 'Jeleu de fructe', 'Nucă caramelizată', 'Crocant de ciocolată', 'Biluțe crocante', 'Biscuiți (crumble)'],
  blat: ['Pufos de vanilie', 'Pufos de cacao', 'Red velvet', 'Cu nucă', 'Cu migdale'],
  ornare: ['Cremă (mată)', 'Fondant', 'Glazură scursă', 'Naked (blat la vedere)', 'Fructe și flori naturale']
};
