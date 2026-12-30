import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '@/components/Logo';
import { ADDRESS, EMAIL, PHONE_LIST } from '@/lib/contact';
import { SERVICES } from '@/lib/services';

const quickLinks = [
  { to: '/', label: 'Acasă' },
  { to: '/servicii', label: 'Servicii' },
  { to: '/despre', label: 'Despre noi' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = 'text-white/70 hover:text-accent transition-colors duration-300';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Logo light />
            <p className="text-sm text-white/75 mt-4 leading-relaxed">
              Curățenie, administrare, spălătorie, spații verzi și deszăpezire. O singură echipă pentru proprietatea ta.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-5">Link-uri rapide</h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map(({ to, label }) => (
                <li key={to}><Link to={to} className={linkClass}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-5">Servicii</h4>
            <ul className="space-y-3 text-sm">
              {SERVICES.map(({ id, title }) => (
                <li key={id}><Link to={`/servicii#${id}`} className={linkClass}>{title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-5">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 text-accent" />
                <span className="text-white/70">{ADDRESS}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-accent" />
                <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
              </li>
              {PHONE_LIST.map(({ label, display, href }) => (
                <li key={href} className="flex items-start gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 text-accent" />
                  <div>
                    <a href={href} className="text-white hover:text-accent transition-colors duration-300">{display}</a>
                    <p className="text-white/60 text-xs mt-0.5">{label}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p className="text-center">© {new Date().getFullYear()} PWSG Group. Toate drepturile rezervate.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link to="/politica-confidentialitate" className="hover:text-accent transition-colors duration-300">Politica de confidențialitate</Link>
            <Link to="/termeni-si-conditii" className="hover:text-accent transition-colors duration-300">Termeni și condiții</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
