// Datele de contact ale firmei: singurul loc în care se modifică.
export const PHONES = {
  cleaning: { label: 'Curățenie / Spații verzi', display: '0747 075 974', href: 'tel:+40747075974' },
  laundry: { label: 'Spălătorie / Curățătorie haine', display: '0756 060 613', href: 'tel:+40756060613' },
  hosting: { label: 'Administrare regim hotelier', display: '0748 242 157', href: 'tel:+40748242157' },
} as const;

export const PHONE_LIST = Object.values(PHONES);

export const EMAIL = 'contact@pwsg-group.ro';
export const ADDRESS = 'Str. Bulgarilor 10, Cluj-Napoca';
export const WHATSAPP_URL =
  'https://wa.me/40747075974?text=Salut%20PWSG%20Group%2C%20sunt%20interesat%20de%20serviciile%20voastre';
