// Adresele site-ului vechi (pwsg-group.ro) și paginile care le înlocuiesc.
// Cheile sunt fără diacritice: așa se potrivesc indiferent cum e scris „ș” sau „ț” în link.
const OLD_PATHS: Record<string, string> = {
  '/regim-hotelier': '/servicii/administrare-regim-hotelier',
  '/admin-airbnb': '/servicii/administrare-regim-hotelier',
  '/service-page/curatenie-si-intretinere-profesionala': '/servicii/curatenie',
  '/service-page/spalare-cu-apa-sub-presiune': '/servicii/curatenie',
  '/service-page/amenajari-spatii-verzi': '/servicii/spatii-verzi',
  '/service-page/deszapezire': '/servicii/deszapezire',
  '/service-page': '/servicii',
  '/book-online': '/servicii',
  '/booking-calendar': '/contact',
  '/booking-form': '/contact',
  '/home': '/',
};

const plain = (path: string) => {
  try {
    path = decodeURIComponent(path);
  } catch {
    // Link scris greșit: îl comparăm așa cum e.
  }
  return path.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
};

/** Pagina nouă pentru o adresă veche; paginile de serviciu necunoscute duc la lista de servicii. */
export const newPathFor = (path: string): string | undefined => {
  const key = plain(path);
  if (Object.hasOwn(OLD_PATHS, key)) return OLD_PATHS[key];
  return key.startsWith('/service-page/') ? '/servicii' : undefined;
};
