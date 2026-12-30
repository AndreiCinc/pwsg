import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Text from '@/components/Text';
import ServiceImage from '@/components/ServiceImage';
import NotFoundPage from '@/components/pages/NotFoundPage';
import { quoteLink } from '@/lib/contact';
import { getService, SERVICES } from '@/lib/services';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const service = getService(id);
  if (!service || service.path !== `/servicii/${id}`) return <NotFoundPage />;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        <section className="bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 page-top">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
              <div>
                <nav aria-label="Unde ești" className="text-sm text-muted-foreground mb-5">
              <Link to="/" className="hover:text-accent">Acasă</Link> / <Link to="/servicii" className="hover:text-accent">Servicii</Link> / <span className="text-primary">{service.name}</span>
            </nav>
                <h1 className="t-h1 text-primary">{service.title}</h1>
                <p className="t-lead text-muted-foreground mt-5 mb-7"><Text>{service.desc}</Text></p>
                <div className="flex flex-wrap gap-3">
                  <Link to={quoteLink(service.id)} className="btn-primary">Cere o ofertă <ArrowUpRight className="w-4 h-4" /></Link>
                  <a href={service.phone.href} className="btn-outline"><Phone className="w-4 h-4" /> {service.phone.display}</a>
                </div>
              </div>
              <div className="h-64 sm:h-80 lg:h-[420px] rounded-2xl overflow-hidden">
                <ServiceImage service={service} width={960} height={720} eager />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16">
            <div>
              <h2 className="t-h2 text-primary mb-8">Ce facem</h2>
              <ul className="divide-y divide-primary/15 border-y border-primary/15">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 py-4 text-primary font-medium">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5 text-accent" /> <span><Text>{f}</Text></span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="t-h2 text-primary mb-8">Când ne chemi</h2>
              <ul className="divide-y divide-primary/15 border-y border-primary/15">
                {service.when.map((w) => (
                  <li key={w} className="py-4 text-primary font-medium"><Text>{w}</Text></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-primary text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h2 className="t-h2">Ce ne ajută să știm</h2>
              <p className="t-lead text-white/75 mt-5 mb-8 max-w-md">Cu detaliile astea îți putem face o ofertă fără zece telefoane.</p>
              <Link to={quoteLink(service.id)} className="btn-lime">Cere o ofertă <ArrowUpRight className="w-4 h-4" /></Link>
            </div>
            <ol className="space-y-6">
              {service.brief.map((b, i) => (
                <li key={b} className="flex items-baseline gap-5 border-t border-white/25 pt-5">
                  <span className="t-h2-sm text-lime w-6 flex-shrink-0">{i + 1}</span>
                  <span className="t-lead"><Text>{b}</Text></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-background py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="t-h3 text-primary mb-6">Te mai putem ajuta cu</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SERVICES.filter((s) => s.id !== service.id).map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="flex items-center justify-between rounded-2xl bg-white px-6 py-5 font-semibold text-primary hover:text-accent transition-colors">
                    {s.name} <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
