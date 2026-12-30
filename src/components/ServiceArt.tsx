import curatenie from '@/assets/scene/curatenie.svg?url';
import curatenieStatic from '@/assets/scene/curatenie-static.svg?url';
import curatenieLat from '@/assets/scene/curatenie-lat.svg?url';
import curatenieLatStatic from '@/assets/scene/curatenie-lat-static.svg?url';
import administrare from '@/assets/scene/administrare.svg?url';
import administrareStatic from '@/assets/scene/administrare-static.svg?url';
import administrareLat from '@/assets/scene/administrare-lat.svg?url';
import administrareLatStatic from '@/assets/scene/administrare-lat-static.svg?url';
import spalatorie from '@/assets/scene/spalatorie.svg?url';
import spalatorieStatic from '@/assets/scene/spalatorie-static.svg?url';
import spalatorieLat from '@/assets/scene/spalatorie-lat.svg?url';
import spalatorieLatStatic from '@/assets/scene/spalatorie-lat-static.svg?url';
import spatiiVerzi from '@/assets/scene/spatii-verzi.svg?url';
import spatiiVerziStatic from '@/assets/scene/spatii-verzi-static.svg?url';
import spatiiVerziLat from '@/assets/scene/spatii-verzi-lat.svg?url';
import spatiiVerziLatStatic from '@/assets/scene/spatii-verzi-lat-static.svg?url';
import deszapezire from '@/assets/scene/deszapezire.svg?url';
import deszapezireStatic from '@/assets/scene/deszapezire-static.svg?url';
import deszapezireLat from '@/assets/scene/deszapezire-lat.svg?url';
import deszapezireLatStatic from '@/assets/scene/deszapezire-lat-static.svg?url';
import telefon from '@/assets/scene/telefon.svg?url';
import telefonStatic from '@/assets/scene/telefon-static.svg?url';
import telefonLat from '@/assets/scene/telefon-lat.svg?url';
import telefonLatStatic from '@/assets/scene/telefon-lat-static.svg?url';
import echipa from '@/assets/scene/echipa.svg?url';
import echipaStatic from '@/assets/scene/echipa-static.svg?url';
import indicatoare from '@/assets/scene/indicatoare.svg?url';
import indicatoareStatic from '@/assets/scene/indicatoare-static.svg?url';

interface Scene { src: string; still: string }

const SCENES: Record<string, { alt: string; narrow: Scene; wide: Scene }> = {
  'curatenie': {
    alt: 'Om în salopetă care șterge un geam',
    narrow: { src: curatenie, still: curatenieStatic },
    wide: { src: curatenieLat, still: curatenieLatStatic },
  },
  'administrare': {
    alt: 'Om în salopetă care întâmpină oaspeții cu cheia în mână',
    narrow: { src: administrare, still: administrareStatic },
    wide: { src: administrareLat, still: administrareLatStatic },
  },
  'spalatorie': {
    alt: 'Om în salopetă care întinde prosoape pe sârmă',
    narrow: { src: spalatorie, still: spalatorieStatic },
    wide: { src: spalatorieLat, still: spalatorieLatStatic },
  },
  'spatii-verzi': {
    alt: 'Om în salopetă care tunde iarba',
    narrow: { src: spatiiVerzi, still: spatiiVerziStatic },
    wide: { src: spatiiVerziLat, still: spatiiVerziLatStatic },
  },
  'deszapezire': {
    alt: 'Om în salopetă care dă zăpada cu lopata',
    narrow: { src: deszapezire, still: deszapezireStatic },
    wide: { src: deszapezireLat, still: deszapezireLatStatic },
  },
  'telefon': {
    alt: 'Om în salopetă care vorbește la telefon și notează',
    narrow: { src: telefon, still: telefonStatic },
    wide: { src: telefonLat, still: telefonLatStatic },
  },
  // Scenele paginii „Despre noi” sunt desenate direct late.
  'echipa': {
    alt: 'Cinci oameni în salopetă, fiecare cu unealta lui: mop, prosoape, chei, greblă și lopată',
    narrow: { src: echipa, still: echipaStatic },
    wide: { src: echipa, still: echipaStatic },
  },
  'indicatoare': {
    alt: 'Om în salopetă care prinde pe un stâlp cinci indicatoare, câte unul pentru fiecare serviciu',
    narrow: { src: indicatoare, still: indicatoareStatic },
    wide: { src: indicatoare, still: indicatoareStatic },
  },
};

interface Props {
  /** id-ul serviciului sau „telefon”, „echipa”, „indicatoare”. */
  id: string;
  /** Varianta lată are decor și pe laturi: pentru casete mai late decât înalte. */
  wide?: boolean;
  eager?: boolean;
  className?: string;
}

/**
 * Ilustrație animată. Se generează cu scripts/genereaza-scene.mjs.
 * Umple orice proporție: scena rămâne întreagă, iar fundalul se întinde în jurul ei.
 */
export default function ServiceArt({ id, wide = false, eager = false, className = '' }: Props) {
  const { alt, narrow, wide: wideScene } = SCENES[id];
  const { src, still } = wide ? wideScene : narrow;
  return (
    <picture>
      <source srcSet={still} media="(prefers-reduced-motion: reduce)" />
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className={`block h-full max-w-none ${className}`} />
    </picture>
  );
}
