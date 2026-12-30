import { PHONES } from '@/lib/contact';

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
  features: string[];
  /** Situații în care ne cheamă lumea. */
  when: string[];
  /** Ce ajută să știm ca să facem oferta. */
  brief: string[];
  phone: { display: string; href: string };
}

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
    desc: 'Facem curățenie în locuințe, birouri, spații comerciale și cazări din Cluj-Napoca. Ne poți chema pentru o curățenie generală, după renovare sau regulat, cu program stabilit.',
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
    phone: PHONES.cleaning,
  },
  {
    id: 'administrare',
    path: '/admin-airbnb',
    title: 'Administrare în regim hotelier',
    name: 'Administrare',
    imageId: '88f881_266d2806ab7544748020b1b4f988a226~mv2.png',
    tag: 'Rezervări, oaspeți, chei și curățenie.',
    short: 'Ținem calendarul, vorbim cu oaspeții și pregătim locuința pentru următoarea cazare.',
    desc: 'Închiriezi în regim hotelier și nu mai ai timp de mesaje, chei și curățenie? Le preluăm noi, iar tu vezi în rapoarte cum merge.',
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
    phone: PHONES.hosting,
  },
  {
    id: 'spalatorie',
    path: '/servicii/spalatorie',
    title: 'Servicii de spălătorie',
    name: 'Spălătorie',
    tag: 'Lenjerii, prosoape și perdele.',
    short: 'Spălăm și călcăm lenjerii, prosoape, perdele și alte textile.',
    desc: 'Lenjerii, prosoape sau perdele: le spălăm, le uscăm și le călcăm, ca să le primești gata de folosit. Lucrăm și cu persoane fizice, și cu firme din Cluj-Napoca.',
    features: [
      'Spălarea, uscarea și călcarea lenjeriei de pat',
      'Spălarea prosoapelor',
      'Spălarea perdelelor și a altor textile',
      'Tratarea petelor dificile',
      'Ambalare și etichetare',
    ],
    when: [
      'Muntele de lenjerii a câștigat și weekendul ăsta.',
      'Ai o pată pe care mașina de acasă nu o mai scoate.',
      'Vrei perdelele curate, fără să le calci tu.',
      'Ai o pensiune, un salon sau un restaurant cu multe textile.',
    ],
    brief: ['Ce ai de spălat și cam cât', 'Dacă sunt pete sau materiale mai delicate', 'Până când ai nevoie de ele'],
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
    desc: 'De la un gazon scăpat de sub control la o curte refăcută de la zero. Tundem, plantăm, montăm irigații și ne putem ocupa de întreținere tot sezonul, în Cluj-Napoca.',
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
    desc: 'Când ninge, ai altele pe cap decât lopata. Curățăm accesul la case, blocuri, magazine și hale din Cluj-Napoca și împrăștiem material antiderapant.',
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
