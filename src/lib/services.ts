import { Building2, Shirt, Snowflake, Sparkles, Trees, type LucideIcon } from 'lucide-react';
import { PHONES } from '@/lib/contact';

export interface Service {
  id: string;
  title: string;
  icon: LucideIcon;
  /** Fără imagine se afișează un panou cu iconița serviciului. */
  img?: string;
  short: string;
  desc: string;
  features: string[];
  phone: { display: string; href: string };
  detailsPath?: string;
}

// Ordinea de aici este ordinea în care apar serviciile în tot site-ul.
export const SERVICES: Service[] = [
  {
    id: 'curatenie',
    title: 'Curățenie & Întreținere Profesională',
    icon: Sparkles,
    img: 'https://static.wixstatic.com/media/5d213c151f9a41259084a8a85041a42b.jpg/v1/fill/w_900,h_620,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_auto/5d213c151f9a41259084a8a85041a42b.jpg',
    short: 'Curățenie pentru locuințe, birouri și spații comerciale, periodică, generală sau după renovare.',
    desc: 'Oferim servicii de curățenie pentru locuințe, birouri, spații comerciale și proprietăți turistice. Fie că ai nevoie de curățenie periodică, generală sau post-renovare, echipa noastră este pregătită.',
    features: [
      'Curățenie generală și de întreținere periodică',
      'Curățenie post-renovare și post-construcție',
      'Curățenie birouri și spații comerciale',
      'Dezinfecție profesională cu produse certificate',
      'Spații industriale, parcări și zone speciale',
      'Spălare sub presiune pentru pavaje, terase și fațade',
    ],
    phone: PHONES.cleaning,
  },
  {
    id: 'administrare',
    title: 'Administrare Regim Hotelier',
    icon: Building2,
    img: 'https://static.wixstatic.com/media/88f881_266d2806ab7544748020b1b4f988a226~mv2.png?originWidth=768&originHeight=576',
    short: 'Rezervări, comunicare cu oaspeții, check-in și curățenie pentru proprietatea ta închiriată în regim hotelier.',
    desc: 'Servicii complete de administrare pentru proprietăți în regim hotelier. Ne ocupăm de operațiunile zilnice, de comunicarea cu oaspeții și de optimizarea veniturilor.',
    features: [
      'Gestionare rezervări și calendar',
      'Comunicare cu oaspeții',
      'Check-in și check-out',
      'Rapoarte financiare detaliate',
      'Optimizare prețuri și ocupare',
      'Coordonare servicii auxiliare',
    ],
    phone: PHONES.hosting,
    detailsPath: '/admin-airbnb',
  },
  {
    id: 'spalatorie',
    title: 'Servicii de Spălătorie / Curățătorie Haine',
    icon: Shirt,
    short: 'Spălare, curățare și călcare pentru haine, lenjerii, prosoape, perdele și alte textile.',
    desc: 'Servicii complete de spălătorie, curățătorie și călcătorie pentru haine, lenjerie de pat, prosoape, perdele și alte textile, atât pentru persoane fizice, cât și pentru firme.',
    features: [
      'Spălare și curățare haine',
      'Spălare, uscare și călcare lenjerie de pat',
      'Prosoape, perdele și alte textile',
      'Tratamente speciale pentru pete dificile',
      'Ambalare și etichetare profesională',
    ],
    phone: PHONES.laundry,
  },
  {
    id: 'spatii-verzi',
    title: 'Amenajări Spații Verzi',
    icon: Trees,
    img: 'https://static.wixstatic.com/media/88f881_20cd43317a83448fa80dcf358fa07a44~mv2.png/v1/fill/w_900,h_620,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_auto/88f881_20cd43317a83448fa80dcf358fa07a44~mv2.png',
    short: 'Întreținere gazon, tundere arbori, amenajări peisagistice și sisteme de irigare.',
    desc: 'Curtea ta merită mai mult! Oferim servicii complete de amenajare și întreținere a spațiilor verzi, de la gazon și arbori decorativi la sisteme de irigare și pavaje.',
    features: [
      'Tuns și întreținere gazon regulată',
      'Tundere și modelare arbori, arbuști, gard viu',
      'Amenajări peisagistice personalizate',
      'Instalare și întreținere sisteme de irigare',
      'Tratamente fitosanitare sezoniere',
      'Plantări și reamenajări complete',
    ],
    phone: PHONES.cleaning,
  },
  {
    id: 'deszapezire',
    title: 'Deszăpezire',
    icon: Snowflake,
    img: 'https://static.wixstatic.com/media/656345a4b3cc41e98c007cebf2a8a0e4.jpg/v1/fill/w_900,h_620,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_auto/656345a4b3cc41e98c007cebf2a8a0e4.jpg',
    short: 'Intervenții rapide pentru alei, parcări și curți, la cerere sau pe bază de contract sezonier.',
    desc: 'Servicii rapide și eficiente de deszăpezire pentru proprietăți rezidențiale, comerciale și industriale. Intervenim prompt chiar și în condiții meteorologice extreme.',
    features: [
      'Deszăpezire manuală și mecanizată',
      'Intervenție rapidă în aceeași zi',
      'Împrăștiere materiale antiderapante',
      'Contracte sezoniere avantajoase',
      'Alei de acces, parcări și curți',
    ],
    phone: PHONES.cleaning,
  },
];
