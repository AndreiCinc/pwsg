// Datele de contact ale firmei: singurul loc în care se modifică.
export const PHONES = {
  cleaning: { label: 'Curățenie / Spații\u00a0verzi / Deszăpezire', display: '0747 075 974', href: 'tel:+40747075974' },
  hosting: { label: 'Administrare în regim hotelier', display: '0748 242 157', href: 'tel:+40748242157' },
  laundry: { label: 'Spălătorie', display: '0756 060 613', href: 'tel:+40756060613' },
} as const;

export const PHONE_LIST = Object.values(PHONES);

export const EMAIL = 'contact@pwsg-group.ro';
export const STREET = 'Str. Bulgarilor 10';
export const CITY = 'Cluj-Napoca';
export const ADDRESS = `${STREET}, ${CITY}`;
export const WHATSAPP_URL = `https://wa.me/40747075974?text=${encodeURIComponent('Bună! Aș vrea o ofertă pentru: ')}`;

/** Link către formular, cu serviciul deja ales. */
export const quoteLink = (serviceId?: string) => `/contact${serviceId ? `?serviciu=${serviceId}` : ''}#formular`;
