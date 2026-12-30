/* हर जगह का पता */
window.ADDRESS = 'Gram-Mahuli, Post- Rampur Atauli, Chapra Bihar';

/*  यहाँ तारीख, स्थान और फोटो बदलें।
    सिर्फ़ ' ' के अंदर लिखें। खाली छोड़ेंगे तो "जल्द बताया जाएगा" दिखेगा।
    उदाहरण:  date: '18 अप्रैल 2027', place: 'हमारा घर, रेनूकूट'
    शादी की फोटो को इसी folder में vivah.jpg नाम से रखें, फिर vivah में photo: 'vivah.jpg' लिखें। */
window.WEDDING = {
  tilak:  { photo: 'tilak.jpg',  date: '18 अप्रैल 2027', place: window.ADDRESS },
  mehndi: { photo: 'mehndi.jpg', date: '19 अप्रैल 2027', place: window.ADDRESS },
  haldi:  { photo: 'haldi.jpg',  date: '20 अप्रैल 2027', place: window.ADDRESS },
  matkor: { photo: 'matkor.jpg', date: '20 अप्रैल 2027', place: window.ADDRESS },
  vivah:  { photo: 'vivah.jpg',  date: '21 अप्रैल 2027', place: window.ADDRESS }
};

/*  नाम यहाँ बदलें (पहली screen और आखिरी screen दोनों पर बदलेंगे) */
window.NAMES = {
  groom: 'Pawan Sah',        bride: 'Amrita Sah',     // पहली screen
  groomHindi: 'पवन साह',      brideHindi: 'अमृता साह',    // आखिरी screen
  lastDate: ' 21 अप्रैल 2027 '                               // आखिरी screen की तारीख
};

/* विवाह स्थल का पता (location वाली screen) */
window.VENUE = ['Gram-Mahuli, Post- Rampur Atauli,', 'Chapra Bihar'];
