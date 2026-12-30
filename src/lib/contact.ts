// Datele de contact ale firmei: singurul loc în care se modifică.
export const PHONES = {
  cleaning: { label: 'Curățenie / Spații\u00a0verzi / Deszăpezire', display: '0747 075 974', href: 'tel:+40747075974' },
  hosting: { label: 'Administrare în regim hotelier', display: '0748 242 157', href: 'tel:+40748242157' },
  laundry: { label: 'Spălătorie', display: '0756 060 613', href: 'tel:+40756060613' },
} as const;

export const PHONE_LIST = Object.values(PHONES);

/** Conturile firmei, aceleași ca pe site-ul vechi. */
export const SOCIAL = [
  { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100094042766783' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/pwsg_group/' },
] as const;

export const EMAIL = 'contact@pwsg-group.ro';
export const STREET = 'Str. Bulgarilor 10';
export const CITY = 'Cluj-Napoca';
/** Zona în care lucrăm, spusă general. */
export const AREA = `${CITY} și împrejurimi`;
/** Exemple de localități din jur. Lista nu e completă, de aceea textul spune „de exemplu”. */
export const NEARBY = ['Florești', 'Baciu', 'Dezmir', 'Apahida', 'Sânnicoară', 'Feleacu', 'Chinteni', 'Gilău'];
export const AREA_TEXT = `Lucrăm în ${CITY}, inclusiv în cartierele de la margine, ca Borhanci, și în împrejurimi: de exemplu ${NEARBY.slice(0, -1).join(', ')} sau ${NEARBY[NEARBY.length - 1]}.`;
export const ADDRESS = `${STREET}, ${CITY}`;
export const whatsappLink = (message: string, phone = '40747075974') => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
export const WHATSAPP_URL = whatsappLink('Bună! Aș vrea o ofertă pentru: ');

/** Link către formular, cu serviciul deja ales. */
export const quoteLink = (serviceId?: string) => `/contact${serviceId ? `?serviciu=${serviceId}` : ''}#formular`;

/**
 * Datele de identificare ale firmei, obligatorii pe site:
 * Legea 31/1990 art. 74 alin. (1), (3), (5) și Legea 365/2002 art. 5.
 * Apar în pagina „Termeni și condiții”. Luate din totalfirme.ro (decembrie 2026):
 * de comparat cu certificatul de înregistrare.
 */
export const COMPANY = {
  /** Denumirea exactă, cu forma juridică, ex. „… SRL”. */
  legalName: 'SHINE BRIGHT BEST S.R.L.',
  /** Codul unic de înregistrare, cu RO în față doar dacă firma e plătitoare de TVA. */
  cui: '46048848',
  /** Numărul de la Registrul Comerțului, ex. „J12/…”. */
  regCom: 'J2022002318127',
  /** Sediul social din acte; poate fi diferit de adresa de contact. */
  registeredOffice: 'Str. Principală nr. 165, sat Berchieșu, com. Frata, jud. Cluj',
  /** Capitalul social, ex. „200 lei” (obligatoriu pentru SRL). */
  shareCapital: '200 lei',
};

// Ordinul ANPC 72/2010, modificat prin Ordinul 505/2026: link vizibil pe prima pagină.
export const ANPC_URL = 'https://www.anpc.ro/';
// Ordinul ANPC 449/2022, modificat prin Ordinul 270/2026: pictograma de 250x50 px cu link la platforma SAL.
export const SAL_URL = 'https://reclamatiisal.anpc.ro/';
