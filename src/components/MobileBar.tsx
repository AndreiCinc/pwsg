import { Link, useLocation } from 'react-router';
import { MessageCircle, Phone } from 'lucide-react';
import { WHATSAPP_URL, whatsappLink } from '@/lib/contact';
import { SERVICES } from '@/lib/services';

/** Bară fixă pe telefon: pe pagina unui serviciu sună direct la numărul lui. */
export default function MobileBar() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/contact')) return null;
  const service = SERVICES.find((s) => s.path === pathname);
  const callClass = 'flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-accent text-white font-semibold py-3';

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 border-t border-primary/10 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] flex gap-3">
      {service ? (
        <a href={service.phone.href} className={callClass}><Phone className="w-4 h-4" /> Sună</a>
      ) : (
        <Link to="/contact#telefoane" className={callClass}><Phone className="w-4 h-4" /> Sună</Link>
      )}
      <a href={service?.id === 'spalatorie' ? whatsappLink('Bună! Aș vrea o ofertă pentru spălătorie: ', '40756060613') : WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary text-primary font-semibold py-3">
        <MessageCircle className="w-4 h-4" /> WhatsApp
      </a>
    </div>
  );
}
