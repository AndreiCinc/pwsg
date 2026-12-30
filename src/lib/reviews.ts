// Recenzii reale de pe profilul Google al firmei, copiate cuvânt cu cuvânt în decembrie 2026.
// Nu se corectează și nu li se adaugă diacritice: sunt cuvintele clienților.
export const REVIEWS: { name: string; text: string; date: string }[] = [
  {
    name: 'Roberto G.',
    text: 'Sunt foarte multumit de echipa de curatenie. M-au ajutat cu apartamentul meu in regim hotelier. Foarte organizati si asumati!\nS-a intamplat o singura data intr-un an de colaborare sa fie o eroare de comunicare, iar ei si-au asumat si au rectificat greseala. Recomand cu incredere!',
    date: '2026',
  },
  {
    name: 'Oana V.',
    text: 'O echipă foarte, foarte profesională care oferă servicii impecabile și au un timp de răspuns foarte scurt. Sunt extrem de mulțumită de colaborarea cu ei.',
    date: '2026',
  },
  { name: 'Mariana C.', text: 'Recomand cu incredere. Profesionalism si preturi foarte bune.', date: '2026' },
  { name: 'Alex I.', text: 'Recomand pentru curatenia apartamentelor in regimul hotelier.', date: '2026' },
];

/** Nota de pe profil, văzută în decembrie 2026; de actualizat când se schimbă. */
export const GOOGLE_RATING = { value: '5,0', count: 11 };
export const GOOGLE_PROFILE_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('PWSG Group, Strada Bulgarilor 10, Cluj-Napoca')}`;
