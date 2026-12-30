import Footer from '@/components/Footer';
import Text from '@/components/Text';
import Header from '@/components/Header';
import PhoneStrip from '@/components/PhoneStrip';
import ServiceImage from '@/components/ServiceImage';
import { quoteLink } from '@/lib/contact';
import { SERVICES } from '@/lib/services';
import { ArrowUpRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  { title: 'Ne spui ce ai de făcut', desc: 'La telefon, pe WhatsApp sau prin formular. Câteva poze ajută mult.' },
  { title: 'Îți facem o ofertă', desc: 'Îți spunem ce include și cât costă, ca să știi la ce să te aștepți.' },
  { title: 'Stabilim ziua și ne apucăm', desc: 'Fixăm împreună ziua și ora și ne ținem de ele.' },
];

const promises = [
  { title: 'Un singur loc unde suni', desc: 'Ai nevoie și de curățenie, și de cineva pentru curte? Vorbești tot cu noi.' },
  { title: 'Cu acte în regulă', desc: 'Lucrăm legal și îți dăm documentele de care ai nevoie.' },
  { title: 'Oameni verificați', desc: 'Știm pe cine trimitem la tine acasă.' },
];

// Se completează doar cu recenzii reale, cu sursa lor; cât timp lista e goală, secțiunea nu apare.
const testimonials: { text: string; name: string; source: string; rating: number }[] = [];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        <section className="bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 lg:pt-8 pb-8">
            <h1 className="t-hero text-primary">
              De la praf la zăpadă, <span className="text-accent block">ne ocupăm noi.</span>
            </h1>
            <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <p className="t-lead text-muted-foreground max-w-2xl">
                <Text>Curățenie, administrare în regim hotelier, spălătorie, spații verzi și deszăpezire în Cluj-Napoca. Ne spui ce ai de făcut și ne apucăm de treabă.</Text>
              </p>
              <Link to={quoteLink()} className="btn-primary flex-shrink-0 self-start lg:self-auto">Cere o ofertă <ArrowUpRight className="w-4 h-4" /></Link>
            </div>
          </div>

          <nav aria-label="Servicii" className="max-w-[100rem] mx-auto px-4 sm:px-6 pb-16 lg:pb-24">
            <ul className="flex flex-col md:flex-row gap-2 md:gap-3 md:h-[460px]">
              {SERVICES.map((service, i) => (
                <li key={service.id} className="panel h-28 md:h-full md:w-0 md:min-w-0 grow md:transition-[flex-grow] md:duration-300 md:hover:grow-[1.45] md:focus-within:grow-[1.45]" style={{ animationDelay: `${i * 70}ms` }}>
                  <Link to={service.path} className="group relative block h-full overflow-hidden rounded-2xl bg-[#B9CDBB]">
                    <ServiceImage service={service} width={640} height={720} eager className="absolute inset-0" />
                    <span className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-b from-primary/90 via-primary/20 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 md:bottom-auto md:top-0 p-4 md:p-5 flex items-end justify-between gap-2 text-white">
                      <span className="text-xl font-bold tracking-tight whitespace-nowrap md:text-base lg:text-xl xl:text-2xl">{service.name}</span>
                      <ArrowUpRight className="w-5 h-5 flex-shrink-0 mb-1 md:hidden lg:block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <section className="bg-primary text-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="t-h2 max-w-3xl">Trei pași și scapi de o grijă.</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
              {steps.map(({ title, desc }, i) => (
                <li key={title} className="border-t border-white/25 pt-6">
                  <span className="t-h2 text-lime">{i + 1}</span>
                  <h3 className="t-h3 mt-4 mb-2">{title}</h3>
                  <p className="text-white/75 leading-relaxed"><Text>{desc}</Text></p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <h2 className="t-h2 text-primary">Tu ai casa. Noi avem grijă de ea.</h2>
            <dl className="divide-y divide-primary/15">
              {promises.map(({ title, desc }) => (
                <div key={title} className="py-6 first:pt-0">
                  <dt className="t-h3 text-primary mb-2">{title}</dt>
                  <dd className="text-muted-foreground leading-relaxed"><Text>{desc}</Text></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className="bg-white pb-20 lg:pb-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="t-h2 text-primary mb-12">Ce spun clienții</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map(({ text, name, source, rating }) => (
                  <figure key={name} className="bg-background rounded-2xl p-7">
                    <div className="flex gap-1 mb-5" role="img" aria-label={`${rating} din 5 stele`}>
                      {Array.from({ length: rating }).map((_, i) => <Star key={i} className="w-5 h-5 fill-accent text-accent" />)}
                    </div>
                    <blockquote className="text-primary leading-relaxed mb-6">„{text}”</blockquote>
                    <figcaption className="text-sm text-muted-foreground"><strong className="text-primary">{name}</strong>, {source}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <PhoneStrip title="Sună direct unde trebuie." text="Fiecare număr are serviciile lui, așa că vorbești din prima cu cine se pricepe." />
      </main>
      <Footer />
    </div>
  );
}
