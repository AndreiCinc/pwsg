import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from '@/components/Logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PHONE_LIST, quoteLink } from '@/lib/contact';

const navLinks = [
  { path: '/', label: 'Acasă' },
  { path: '/servicii', label: 'Servicii' },
  { path: '/despre', label: 'Despre noi' },
  { path: '/contact', label: 'Contact' },
];

// Ancora duce la formular chiar și când ești deja pe pagina de contact.
const FORM_LINK = quoteLink();

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const linkClass = (path: string) =>
    `rounded-lg font-medium transition-colors duration-300 ${
      (path === '/servicii' ? pathname.startsWith(path) || pathname === '/admin-airbnb' : pathname === path) ? 'bg-primary/10 text-primary' : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-[79px]">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ path, label }) => (
              <Link key={path} to={path} className={`px-4 py-2 text-sm ${linkClass(path)}`}>{label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:block">
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/5 transition-colors">
                  <Phone className="w-4 h-4" /> Sună-ne <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-white p-2 min-w-[260px]">
                  {PHONE_LIST.map(({ label, display, href }) => (
                    <DropdownMenuItem key={href} asChild>
                      <a href={href} className="flex flex-col items-start gap-0.5 px-3 py-2.5 rounded-md cursor-pointer hover:bg-primary/5 focus:bg-primary/5">
                        <span className="text-xs text-muted-foreground">{label}</span>
                        <span className="text-sm font-semibold text-primary">{display}</span>
                      </a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <Link
              to={FORM_LINK}
              className="hidden md:inline-flex items-center gap-2 bg-accent hover:bg-primary text-white text-sm font-semibold rounded-full px-6 py-2.5 transition-colors"
            >
              Cere o ofertă <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors text-foreground"
              aria-label={isMenuOpen ? 'Închide meniul' : 'Deschide meniul'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <motion.nav
            className="lg:hidden pb-6 border-t border-border pt-4 max-h-[calc(100dvh-80px)] overflow-y-auto"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map(({ path, label }) => (
                <Link key={path} to={path} onClick={() => setIsMenuOpen(false)} className={`px-4 py-3 text-base ${linkClass(path)}`}>
                  {label}
                </Link>
              ))}
              <div className="border-t border-border mt-2 pt-2">
                {PHONE_LIST.map(({ label, display, href }) => (
                  <a key={href} href={href} className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-primary/5">
                    <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                    <span>
                      <span className="block text-base font-semibold text-primary">{display}</span>
                      <span className="block text-xs text-muted-foreground">{label}</span>
                    </span>
                  </a>
                ))}
              </div>
              <Link
                to={FORM_LINK}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-accent text-white font-semibold rounded-full mt-3 py-3"
              >
                Cere o ofertă <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  );
}
