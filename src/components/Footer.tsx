import { Link } from 'react-router';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '@/components/Logo';
import SocialLinks from '@/components/SocialLinks';
import salPictogram from '@/assets/anpc-sal.png?url';
import { ADDRESS, ANPC_URL, EMAIL, PHONE_LIST, SAL_URL } from '@/lib/contact';
import { SERVICES } from '@/lib/services';

const quickLinks = [
  { to: '/', label: 'Acasă' },
  { to: '/servicii', label: 'Servicii' },
  { to: '/despre', label: 'Despre noi' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = 'inline-block py-1.5 text-white/70 hover:text-lime transition-colors duration-300';


export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-16 pb-28 md:pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9 lg:gap-12">
          <div className="col-span-2 sm:col-span-1">
            <Logo light />
            <p className="text-sm text-white/75 mt-4 leading-relaxed">
              Avem grijă de case, birouri și curți din Cluj-Napoca și împrejurimi.
            </p>
            <div className="mt-5"><SocialLinks light /></div>
          </div>

          <div>
            <h2 className="text-base font-semibold mb-3 lg:mb-5">Pagini</h2>
            <ul className="space-y-0.5 text-sm">
              {quickLinks.map(({ to, label }) => (
                <li key={to}><Link to={to} className={linkClass}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-base font-semibold mb-3 lg:mb-5">Servicii</h2>
            <ul className="space-y-0.5 text-sm">
              {SERVICES.map(({ id, title, path }) => (
                <li key={id}><Link to={path} className={linkClass}>{title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-base font-semibold mb-3 lg:mb-5">Contact</h2>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 text-lime" />
                <span className="text-white/70">{ADDRESS}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-lime" />
                <a href={`mailto:${EMAIL}`} className={`${linkClass} -my-1`}>{EMAIL}</a>
              </li>
              {PHONE_LIST.map(({ label, display, href }) => (
                <li key={href} className="flex items-start gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 text-lime" />
                  <div>
                    <a href={href} className="inline-block py-1 -my-1 text-white hover:text-lime transition-colors duration-300">{display}</a>
                    <p className="text-white/60 text-xs mt-0.5">{label}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 lg:mt-12 pt-6 lg:pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={SAL_URL} target="_blank" rel="noopener noreferrer" className="block">
              <img src={salPictogram} alt="ANPC: soluționarea alternativă a litigiilor (SAL)" width={250} height={50} loading="lazy" className="w-[250px] h-[50px] object-contain object-left" />
            </a>
            <a href={ANPC_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-white underline underline-offset-4 hover:text-lime transition-colors duration-300">
              ANPC, protecția consumatorilor
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-6 lg:mt-8 pt-6 lg:pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-white/60">
          <p>© {new Date().getFullYear()} PWSG Group. Toate drepturile rezervate.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/politica-confidentialitate" className="inline-block py-1.5 hover:text-lime transition-colors duration-300">Politica de confidențialitate</Link>
            <Link to="/politica-cookies" className="inline-block py-1.5 hover:text-lime transition-colors duration-300">Politica de cookies</Link>
            <Link to="/termeni-si-conditii" className="inline-block py-1.5 hover:text-lime transition-colors duration-300">Termeni și condiții</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
