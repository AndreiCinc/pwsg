import { CITY, COMPANY, NEARBY, EMAIL, PHONE_LIST, SOCIAL, STREET } from '@/lib/contact';
import { logoImage, SERVICES, wixImage } from '@/lib/services';

export const SITE_NAME = 'PWSG Group';

const AREA_SERVED = [{ '@type': 'City', name: CITY }, { '@type': 'AdministrativeArea', name: 'Zona metropolitană Cluj' }, ...NEARBY.map((name) => ({ '@type': 'Place', name: `${name}, Cluj` }))];

interface PageMeta { title: string; description: string }

// O intrare pentru fiecare pagină. Adresele care lipsesc de aici răspund cu 404.
export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Curățenie și servicii pentru proprietăți în Cluj | PWSG Group',
    description: 'Curățenie, administrare în regim hotelier, spălătorie, spații verzi și deszăpezire în Cluj-Napoca, Florești, Baciu și împrejurimi. Cere o ofertă.',
  },
  '/servicii': {
    title: 'Servicii pentru casă, birou și curte în Cluj | PWSG Group',
    description: 'Curățenie, administrare în regim hotelier, spălătorie, spații verzi și deszăpezire în Cluj-Napoca, Florești, Baciu și împrejurimi. Vezi ce include fiecare serviciu.',
  },
  '/servicii/curatenie': {
    title: 'Firmă de curățenie Cluj: apartamente și birouri | PWSG Group',
    description: 'Curățenie generală, la domiciliu, la birou și după renovare, în Cluj-Napoca, Florești, Baciu și împrejurimi. Spune-ne suprafața și cere un preț.',
  },
  '/servicii/administrare-regim-hotelier': {
    title: 'Administrare apartamente în regim hotelier Cluj | PWSG Group',
    description: 'Administrare pentru Airbnb și Booking în Cluj-Napoca: anunț, rezervări, oaspeți, check-in și curățenie. Cere o estimare pentru locuința ta.',
  },
  '/servicii/spalatorie': {
    title: 'Spălătorie lenjerii, prosoape și textile Cluj | PWSG Group',
    description: 'Spălăm și călcăm lenjerii, prosoape și perdele în Cluj-Napoca, pentru acasă, pensiuni, saloane și restaurante. Cere o ofertă.',
  },
  '/servicii/spatii-verzi': {
    title: 'Spații verzi Cluj: tuns gazon, grădini, irigații | PWSG Group',
    description: 'Tuns gazon, tundere arbori și gard viu, amenajări peisagistice și sisteme de irigare în Cluj-Napoca, Florești, Baciu și împrejurimi. Cere o ofertă.',
  },
  '/servicii/deszapezire': {
    title: 'Firmă de deszăpezire Cluj, cu sau fără contract | PWSG Group',
    description: 'Servicii de deszăpezire pentru alei, parcări și curți în Cluj-Napoca, Florești, Baciu și împrejurimi, la cerere sau cu contract pe sezon. Cere o ofertă.',
  },
  '/despre': {
    title: 'Despre noi, o firmă din Cluj-Napoca | PWSG Group',
    description: 'PWSG Group a pornit în Cluj-Napoca cu două servicii, curățenie și spații verzi. Azi facem cinci. Vezi cum am ajuns aici și la ce ținem.',
  },
  '/contact': {
    title: 'Contact și cereri de ofertă în Cluj | PWSG Group',
    description: 'Sună-ne sau scrie-ne ce ai de făcut și îți facem o ofertă. PWSG Group, Str. Bulgarilor 10, Cluj-Napoca.',
  },
  '/termeni-si-conditii': {
    title: 'Termeni și condiții | PWSG Group',
    description: 'Termenii și condițiile de utilizare a site-ului și a serviciilor PWSG Group din Cluj-Napoca.',
  },
  '/politica-cookies': {
    title: 'Politica de cookies | PWSG Group',
    description: 'Site-ul PWSG Group folosește doar cookie-uri tehnice, fără statistici sau reclame. Vezi care sunt, cât durează și cum le ștergi.',
  },
  '/politica-confidentialitate': {
    title: 'Politica de confidențialitate | PWSG Group',
    description: 'Află ce date personale colectează PWSG Group, în ce scop le folosește și ce drepturi ai conform GDPR.',
  },
};

export const NOT_FOUND_META: PageMeta = {
  title: 'Pagina nu există | PWSG Group',
  description: 'Pagina căutată nu există sau a fost mutată.',
};

export const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

interface SeoTag {
  type?: string;
  props?: Record<string, unknown> | null;
  children?: string;
  [key: string]: unknown;
}

// Etichetele pe care le scrie site-ul; variantele Wix ar fi dubluri.
const isOverridden = ({ type, props, children }: SeoTag) => {
  const key = String(props?.name ?? props?.property ?? '');
  return (
    type === 'title' ||
    (type === 'link' && props?.rel === 'canonical') ||
    (type === 'meta' && (key === 'description' || /^(og|twitter):/.test(key))) ||
    (type === 'script' && !!children?.includes('"WebSite"'))
  );
};

export function buildSeoTags(path: string, origin: string, wixTags: SeoTag[]): SeoTag[] {
  const kept = wixTags.filter((tag) => !isOverridden(tag));
  const meta = PAGE_META[path];
  const { title, description } = meta ?? NOT_FOUND_META;
  const url = origin + (path === '/' ? '/' : path);
  const service = SERVICES.find((s) => s.path === path);
  const image = wixImage(service?.imageId ?? SERVICES[0].imageId!, 1200, 630).replace('enc_avif', 'enc_auto');

  const byName = (name: string, content: string): SeoTag => ({ type: 'meta', props: { name, content } });
  const byProperty = (property: string, content: string): SeoTag => ({ type: 'meta', props: { property, content } });

  if (!meta) {
    return [...kept, { type: 'title', children: title }, byName('description', description), byName('robots', 'noindex')];
  }

  const jsonLd = (data: object): SeoTag => ({
    type: 'script',
    props: { type: 'application/ld+json' },
    children: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
  });

  const businessId = `${origin}/#firma`;
  const schemas: SeoTag[] = [];
  if (path === '/' || path === '/contact' || path === '/despre') {
    schemas.push(jsonLd({
      '@type': 'LocalBusiness',
      '@id': businessId,
      name: SITE_NAME,
      legalName: COMPANY.legalName,
      taxID: COMPANY.cui,
      description: PAGE_META['/'].description,
      url: `${origin}/`,
      email: EMAIL,
      sameAs: SOCIAL.map(({ url }) => url),
      telephone: PHONE_LIST[0].href.replace('tel:', ''),
      image,
      logo: logoImage(512),
      address: { '@type': 'PostalAddress', streetAddress: STREET, addressLocality: CITY, addressRegion: 'Cluj', addressCountry: 'RO' },
      areaServed: AREA_SERVED,
      contactPoint: PHONE_LIST.map(({ label, href }) => ({
        '@type': 'ContactPoint', contactType: label, telephone: href.replace('tel:', ''), availableLanguage: 'ro',
      })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicii PWSG Group',
        itemListElement: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.short, url: origin + s.path },
        })),
      },
    }));
  }
  if (path === '/') {
    schemas.push(jsonLd({ '@type': 'WebSite', name: SITE_NAME, url: `${origin}/`, inLanguage: 'ro' }));
  }
  if (service) {
    schemas.push(jsonLd({
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description: service.desc,
      url,
      areaServed: AREA_SERVED,
      provider: { '@type': 'LocalBusiness', '@id': businessId, name: SITE_NAME, url: `${origin}/` },
    }));
    schemas.push(jsonLd({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Acasă', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Servicii', item: `${origin}/servicii` },
        { '@type': 'ListItem', position: 3, name: service.title, item: url },
      ],
    }));
  }

  return [
    ...kept,
    { type: 'title', children: title },
    byName('description', description),
    { type: 'link', props: { rel: 'canonical', href: url } },
    byProperty('og:title', title),
    byProperty('og:description', description),
    byProperty('og:url', url),
    byProperty('og:type', 'website'),
    byProperty('og:site_name', SITE_NAME),
    byProperty('og:locale', 'ro_RO'),
    byProperty('og:image', image),
    byName('twitter:card', 'summary_large_image'),
    byName('twitter:title', title),
    byName('twitter:description', description),
    byName('twitter:image', image),
    ...schemas,
  ];
}
