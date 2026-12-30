import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Text from '@/components/Text';
import { PHONE_LIST, quoteLink } from '@/lib/contact';

/** Încheierea paginilor: cele trei numere, fiecare cu serviciile lui. */
export default function PhoneStrip({ title, text }: { title: string; text: string }) {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="t-h2 text-primary">{title}</h2>
            <p className="t-lead text-muted-foreground mt-5 max-w-xl"><Text>{text}</Text></p>
          </div>
          <Link to={quoteLink()} className="btn-primary self-start lg:self-auto">Cere o ofertă <ArrowUpRight className="w-4 h-4" /></Link>
        </div>
        <ul className="border-t border-primary/20">
          {PHONE_LIST.map(({ label, display, href }) => (
            <li key={href} className="border-b border-primary/20">
              <a href={href} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-6 hover:text-accent text-primary transition-colors">
                <span className="text-muted-foreground group-hover:text-accent transition-colors">{label}</span>
                <span className="text-2xl md:text-3xl !font-bold tabular-nums whitespace-nowrap">{display}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
