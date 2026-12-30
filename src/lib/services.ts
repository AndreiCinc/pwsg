import { AREA_TEXT, PHONES } from '@/lib/contact';

export interface Service {
  id: string;
  /** Pagina serviciului. */
  path: string;
  title: string;
  /** Nume scurt pentru panouri și meniuri. */
  name: string;
  /** Poză din Wix Media, folosită la distribuirea paginii pe rețele. */
  imageId?: string;
  /** Câteva cuvinte pentru cardul de pe telefon. */
  tag: string;
  short: string;
  desc: string;
  /** Titlul listei de mai jos, cu numele serviciului în el. */
  featuresTitle: string;
  features: string[];
  /** Situații în care ne cheamă lumea. */
  when: string[];
  /** Ce ajută să știm ca să facem oferta. */
  brief: string[];
  /** Întrebări reale ale clienților; doar răspunsuri pe care le putem susține. */
  faqs: { q: string; a: string }[];
  phone: { display: string; href: string };
}

const ZONE = `${AREA_TEXT} Când ceri oferta, spune-ne și unde e locul.`;

// Ordinea de aici este ordinea în care apar serviciile în tot site-ul.
export const SERVICES: Service[] = [
  {
    id: 'curatenie',
    path: '/servicii/curatenie',
    title: 'Curățenie și întreținere',
    name: 'Curățenie',
    imageId: '5d213c151f9a41259084a8a85041a42b.jpg',
    tag: 'Acasă, la birou sau după renovare.',
    short: 'Facem curat acasă, la birou sau în magazin, o dată sau cu program fix.',
    desc: 'Facem curățenie la domiciliu și la firme, în Cluj-Napoca și împrejurimi: apartamente, case, birouri, spații comerciale și cazări. Ne poți chema pentru o curățenie generală, după renovare sau regulat, cu program stabilit.',
    featuresTitle: 'Ce include curățenia',
    features: [
      'Curățenie generală și de întreținere',
      'Curățenie după renovare sau construcție',
      'Birouri și spații comerciale',
      'Dezinfecție cu produse certificate',
      'Hale, spații industriale și parcări',
      'Spălare sub presiune pentru pavaje, terase și fațade',
    ],
    when: [
      'Au plecat meșterii și a rămas praful.',
      'Te muți și vrei să intri într-o casă curată.',
      'Ai un birou de care nu are cine să se ocupe seara.',
      'Terasa sau pavajul s-au înnegrit peste iarnă.',
    ],
    brief: ['Ce fel de spațiu este și cam câți metri pătrați are', 'Dacă e o curățenie generală, după renovare sau regulată', 'Zona din oraș și ziua care ți-ar conveni'],
    faqs: [
      { q: 'Cât costă curățenia unui apartament în Cluj-Napoca?', a: 'Prețul depinde de suprafață, de cât de murdar e locul și de tipul curățeniei. Una după renovare cere mai mult timp decât una de întreținere. Trimite-ne numărul de camere, metrii pătrați și câteva poze și îți facem o ofertă.' },
      { q: 'Faceți curățenie după renovare sau construcție?', a: 'Da, în locuințe, birouri și spații comerciale. Spune-ne ce lucrări s-au făcut și ce a rămas de curățat.' },
      { q: 'Vă pot chema o singură dată?', a: 'Da. Venim o dată, pentru o curățenie generală, sau regulat, cu program stabilit împreună.' },
      { q: 'Curățați și birouri, magazine sau hale?', a: 'Da. Lucrăm în birouri, magazine, hale, spații industriale și parcări.' },
      { q: 'În ce zone lucrați?', a: ZONE },
      { q: 'Spălați terase, pavaje și fațade?', a: 'Da, le spălăm sub presiune. O poză cu suprafața ne ajută să facem oferta.' },
    ],
    phone: PHONES.cleaning,
  },
  {
    id: 'administrare',
    path: '/servicii/administrare-regim-hotelier',
    title: 'Administrare în regim hotelier',
    name: 'Administrare',
    imageId: '88f881_266d2806ab7544748020b1b4f988a226~mv2.png',
    tag: 'Rezervări, oaspeți, chei și curățenie.',
    short: 'Ținem calendarul, vorbim cu oaspeții și pregătim locuința pentru următoarea cazare.',
    desc: 'Închiriezi în regim hotelier și nu mai ai timp de mesaje, chei și curățenie? Le preluăm noi, iar tu vezi în rapoarte cum merge.',
    featuresTitle: 'Ce include administrarea',
    features: [
      'Rezervări și calendar',
      'Mesajele oaspeților',
      'Check-in și check-out',
      'Rapoarte cu încasări și cheltuieli',
      'Actualizarea prețurilor',
      'Curățenie și lenjerie între cazări',
    ],
    when: [],
    brief: [],
    faqs: [
      { q: 'Ce înseamnă administrare în regim hotelier?', a: 'Tu îți închiriezi locuința pe termen scurt, iar noi ne ocupăm de anunț, rezervări, oaspeți, chei și curățenie.' },
      { q: 'Cât pot câștiga?', a: 'Depinde de zonă, mărime și dotări. Spune-ne ce apartament ai și îți facem o estimare.' },
      { q: 'Ce comision aveți?', a: 'Lucrăm cu un comision din veniturile generate. Banii din rezervări intră în contul tău, iar noi facturăm comisionul separat.' },
      { q: 'Pe ce platforme publicați anunțul?', a: 'Pe Airbnb, Booking.com, Travelminit și altele.' },
      { q: 'Pot folosi locuința când vreau?', a: 'Da. Ne anunți din timp și blocăm perioada în calendar.' },
      { q: 'Lucrați și în afara Clujului?', a: ZONE },
    ],
    phone: PHONES.hosting,
  },
  {
    id: 'spalatorie',
    path: '/servicii/spalatorie',
    title: 'Servicii de spălătorie',
    name: 'Spălătorie',
    tag: 'Lenjerii, prosoape și perdele.',
    short: 'Spălăm și călcăm lenjerii, prosoape, perdele și alte textile.',
    desc: 'Spălăm, uscăm și călcăm lenjerii, prosoape, perdele și alte textile în Cluj-Napoca și împrejurimi, pentru persoane fizice și firme. Le primești gata de folosit.',
    featuresTitle: 'Ce include spălătoria',
    features: [
      'Spălarea, uscarea și călcarea lenjeriei de pat',
      'Spălarea prosoapelor',
      'Pilote, pături și perdele',
      'Tratarea petelor dificile',
      'Ambalare și etichetare',
      'Ridicare și livrare, contra cost',
    ],
    when: [
      'Muntele de lenjerii a câștigat și weekendul ăsta.',
      'Ai o pată pe care mașina de acasă nu o mai scoate.',
      'Vrei perdelele curate, fără să le calci tu.',
      'Ai o pensiune, un salon sau un restaurant cu multe textile.',
    ],
    brief: ['Ce ai de spălat și cam cât', 'Dacă sunt pete sau materiale mai delicate', 'Până când ai nevoie de ele'],
    faqs: [
      { q: 'Ce textile spălați?', a: 'Lenjerii de pat, prosoape, pilote, pături, perdele, fețe de masă și uniforme. Le spălăm, le uscăm, le călcăm și le ambalăm. Pentru persoane fizice spălăm și haine.' },
      { q: 'Trebuie să fac programare?', a: 'Nu, dacă aduci lucrurile de acasă. Vii direct pe Str. Bulgarilor 10, luni–vineri, 08:00–16:00.' },
      { q: 'Veniți să ridicați lenjeriile?', a: 'Da, în Cluj-Napoca și împrejurimi. Ridicarea și livrarea se plătesc separat, iar călcatul e inclus în prețul spălării.' },
      { q: 'Se amestecă lenjeria mea cu a altor clienți?', a: 'Nu. Textilele fiecărui client se spală separat.' },
      { q: 'Lucrați cu pensiuni, saloane și restaurante?', a: 'Da, lucrăm și cu firme, și cu persoane fizice. Spune-ne ce textile ai și cam cât se adună.' },
      { q: 'Scoateți petele dificile?', a: 'Tratăm și petele dificile. Rezultatul depinde de material și de cât de veche e pata, așa că arată-ne-o de la început.' },
      { q: 'În ce zone lucrați?', a: ZONE },
      { q: 'Cât costă spălarea lenjeriilor?', a: 'Prețul depinde de cantitate, de material și de pete. Spune-ne ce ai de spălat și până când îți trebuie și îți facem o ofertă.' },
    ],
    phone: PHONES.laundry,
  },
  {
    id: 'spatii-verzi',
    path: '/servicii/spatii-verzi',
    title: 'Amenajări spații verzi',
    name: 'Spații verzi',
    imageId: 'd99169_7388fedba3ab44e4ad8ffe1d05a1117b~mv2_d_4608_3072_s_4_2.jpg',
    tag: 'Gazon, gard viu, plantări și irigații.',
    short: 'Tundem gazonul, modelăm gardul viu, plantăm și montăm irigații.',
    desc: 'Amenajăm și întreținem curți și grădini în Cluj-Napoca și împrejurimi. Tundem gazonul și gardul viu, plantăm, montăm irigații și ne putem ocupa de curte tot sezonul.',
    featuresTitle: 'Ce facem în curte și în grădină',
    features: [
      'Tunsul și întreținerea gazonului',
      'Tunderea arborilor, arbuștilor și a gardului viu',
      'Amenajări peisagistice',
      'Montarea și întreținerea sistemelor de irigare',
      'Tratamente fitosanitare sezoniere',
      'Plantări și reamenajarea curții',
    ],
    when: [
      'Iarba a crescut mai repede decât timpul tău liber.',
      'Ai casă nouă și, deocamdată, doar pământ în jurul ei.',
      'Te-ai săturat să uzi cu furtunul în fiecare seară.',
      'Gardul viu a uitat ce formă avea.',
    ],
    brief: ['Cam ce suprafață are curtea', 'Ce vrei: întreținere, plantări, irigații sau o amenajare nouă', 'O poză cu locul, dacă poți, pe WhatsApp'],
    faqs: [
      { q: 'Cât costă tunsul gazonului sau întreținerea curții?', a: 'Prețul depinde de suprafață, de starea curții și de lucrări: tuns, plantări, irigații sau o amenajare nouă. Trimite-ne suprafața și câteva poze și îți facem o ofertă.' },
      { q: 'Vă puteți ocupa de curte tot sezonul?', a: 'Da. Stabilim împreună ce e de făcut și cât de des venim.' },
      { q: 'Montați sisteme de irigații?', a: 'Da, le montăm și le întreținem.' },
      { q: 'Puteți amenaja o curte de la zero?', a: 'Da. Facem amenajări peisagistice, plantări și gazon, inclusiv la case noi, unde e doar pământ.' },
      { q: 'În ce zone lucrați?', a: ZONE },
      { q: 'Tundeți gard viu și copaci?', a: 'Da, tundem gard viu, arbuști și arbori.' },
    ],
    phone: PHONES.cleaning,
  },
  {
    id: 'deszapezire',
    path: '/servicii/deszapezire',
    title: 'Deszăpezire',
    name: 'Deszăpezire',
    imageId: '656345a4b3cc41e98c007cebf2a8a0e4.jpg',
    tag: 'Alei, parcări și curți, la cerere sau pe sezon.',
    short: 'Curățăm zăpada de pe alei, din parcări și din curți, la cerere sau cu contract pe sezon.',
    desc: 'Curățăm zăpada de pe alei, din parcări și din curți în Cluj-Napoca și împrejurimi, la case, blocuri, magazine și hale. Venim la cerere sau cu contract pe sezon și împrăștiem material antiderapant.',
    featuresTitle: 'Ce include deszăpezirea',
    features: [
      'Deszăpezire manuală și mecanizată',
      'Alei de acces, parcări și curți',
      'Împrăștierea materialelor antiderapante',
      'Intervenții la cerere',
      'Contract pe tot sezonul',
    ],
    when: [
      'Trebuie să scoți mașina și nu se mai vede aleea.',
      'Administrezi un bloc și vrei scările libere dimineața.',
      'Ai un magazin și clienții calcă prin nămeți.',
      'Vrei să rezolvi grija asta din timp, pentru toată iarna.',
    ],
    brief: ['Adresa și ce trebuie curățat: alee, parcare sau curte', 'Cam cât de mare e suprafața', 'Dacă vrei o singură intervenție sau contract pe sezon'],
    faqs: [
      { q: 'Cât costă deszăpezirea?', a: 'Prețul depinde de suprafață și de cum vrei să lucrăm: o singură intervenție sau contract pe sezon. Trimite-ne adresa și spune-ne ce trebuie curățat și îți facem o ofertă.' },
      // Sursa: comunicatul Primăriei din decembrie 2026, preluat de cluj24.ro și stiridecluj.ro. De reverificat în fiecare iarnă.
      { q: 'Cine trebuie să curețe zăpada de pe trotuar în Cluj-Napoca?', a: 'Cei care dețin sau folosesc clădirea din dreptul trotuarului, persoane fizice sau firme. Primăria a anunțat în decembrie 2026 amenzi între 500 și 1.000 de lei, pe baza HCL 191/2009. Dacă nu ai cum să te ocupi, o facem noi.' },
      { q: 'E nevoie de contract de deszăpezire?', a: 'Nu neapărat. Poți cere o intervenție când ai nevoie sau poți face contract pe tot sezonul.' },
      { q: 'Curățați și la blocuri, magazine sau hale?', a: 'Da. Curățăm alei de acces, parcări și curți la case, blocuri, magazine și hale.' },
      { q: 'Împrăștiați material antiderapant?', a: 'Da, după ce curățăm zăpada.' },
      { q: 'În ce zone lucrați?', a: ZONE },
    ],
    phone: PHONES.cleaning,
  },
];

export const getService = (id?: string | null) => SERVICES.find((s) => s.id === id);

export const wixImage = (id: string, w: number, h: number) =>
  `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/${id}`;

const LOGO_ID = '88f881_e525b24b55c244fca008b06298767cb3~mv2.png';

/** Logo-ul firmei din Wix Media, decupat pătrat în jurul cercului. */
export const logoImage = (size: number) =>
  `https://static.wixstatic.com/media/${LOGO_ID}/v1/crop/x_39,y_0,w_622,h_622/fill/w_${size},h_${size},al_c,q_90,enc_auto/${LOGO_ID}`;
