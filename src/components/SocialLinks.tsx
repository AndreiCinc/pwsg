import { Facebook, Instagram } from 'lucide-react';
import { SOCIAL } from '@/lib/contact';

const ICONS = { facebook: Facebook, instagram: Instagram };

/** Doar linkuri: nu încarcă nimic de la Facebook sau Instagram, deci nici cookie-uri. */
export default function SocialLinks({ light = false }: { light?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {SOCIAL.map(({ id, name, url }) => {
        const Icon = ICONS[id];
        return (
          <li key={id}>
            <a href={url} target="_blank" rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${light ? 'border-white/25 text-white hover:border-lime hover:text-lime' : 'border-primary/25 text-primary hover:border-accent hover:text-accent'}`}>
              <Icon aria-hidden="true" className="w-4 h-4" /> {name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
