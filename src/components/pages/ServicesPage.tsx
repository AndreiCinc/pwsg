import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Text from '@/components/Text';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PhoneStrip from '@/components/PhoneStrip';
import ServiceImage from '@/components/ServiceImage';
import { SERVICES } from '@/lib/services';

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        <section className="bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 page-top">
            <h1 className="t-h1 text-primary max-w-4xl">Servicii pentru casă, birou și curte</h1>
            <p className="t-lead text-muted-foreground mt-6 max-w-2xl">
              <Text>Lucrăm în Cluj-Napoca. Vezi mai jos ce include fiecare serviciu, iar dacă nu găsești ce cauți, întreabă-ne.</Text>
            </p>
          </div>
        </section>

        <section className="bg-white">
          <ul className="max-w-7xl mx-auto px-4 sm:px-6 divide-y divide-primary/15">
            {SERVICES.map((service, i) => (
              <li key={service.id} id={service.id} className="scroll-mt-20 py-10 lg:py-14 grid grid-cols-1 md:grid-cols-[5fr_7fr] gap-8 lg:gap-14 items-center">
                <Link to={service.path} aria-label={service.title} className="block h-60 md:h-80 rounded-2xl overflow-hidden">
                  <ServiceImage service={service} width={720} height={560} eager={i === 0} className="hover:scale-[1.03] transition-transform duration-500" />
                </Link>
                <div>
                  <h2 className="t-h2-sm text-primary">
                    <Link to={service.path} className="hover:text-accent transition-colors">{service.title}</Link>
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mt-4 mb-6 max-w-2xl"><Text>{service.desc}</Text></p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link to={service.path} className="btn-primary">Vezi ce include <ArrowUpRight className="w-4 h-4" /></Link>
                    <a href={service.phone.href} className="btn-outline">{service.phone.display}</a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <PhoneStrip title="Spune-ne ce ai de făcut." text="Sună la numărul potrivit sau scrie-ne câteva rânduri." />
      </main>
      <Footer />
    </div>
  );
}
