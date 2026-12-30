import Footer from '@/components/Footer';
import Text from '@/components/Text';
import Header from '@/components/Header';
import AreaMap from '@/components/AreaMap';
import FaqList from '@/components/FaqList';
import PhoneStrip from '@/components/PhoneStrip';
import RequestBuilder from '@/components/RequestBuilder';
import ServiceArt from '@/components/ServiceArt';
import { AREA_TEXT, quoteLink } from '@/lib/contact';
import { SERVICES } from '@/lib/services';
import { ArrowUpRight, Star } from 'lucide-react';
import { Link } from 'react-router';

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

const faqs = [
  { q: 'Ce servicii oferă PWSG Group?', a: 'Cinci: curățenie, administrare în regim hotelier, spălătorie pentru lenjerii și textile, amenajări de spații verzi și deszăpezire. Poți alege unul singur sau mai multe.' },
  { q: 'În ce zone lucrați?', a: `${AREA_TEXT} Când ceri oferta, spune-ne și unde e locul.` },
  { q: 'Lucrați și cu firme?', a: 'Da. Lucrăm pentru locuințe, birouri, magazine, hale și cazări.' },
  { q: 'Cum cer o ofertă?', a: 'Sună la numărul serviciului, scrie-ne pe WhatsApp sau completează formularul. Spune-ne ce ai de făcut, unde și cam cât de mare e locul. Câteva poze ajută mult.' },
  { q: 'Cât costă?', a: 'Prețul depinde de serviciu, de suprafață și de cât e de lucru. Îți spunem ce include oferta și cât costă înainte să ne apucăm.' },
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
              Casa, afacerea și curtea ta, <span className="text-accent block">pe mâini bune.</span>
            </h1>
            <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <p className="t-lead text-muted-foreground max-w-2xl">
                <Text>Curățenie, administrare în regim hotelier, spălătorie, spații verzi și deszăpezire în Cluj-Napoca și împrejurimi. Ne spui ce ai de făcut și ne apucăm de treabă.</Text>
              </p>
              <Link to={quoteLink()} className="btn-primary flex-shrink-0 self-start lg:self-auto">Cere o ofertă <ArrowUpRight className="w-4 h-4" /></Link>
            </div>
          </div>

          <nav aria-label="Servicii" className="max-w-[100rem] mx-auto px-4 sm:px-6 pb-16 lg:pb-24">
            {/* Telefon: text în stânga, scena în dreapta. Tabletă: 3 + 2. Desktop: cinci coloane egale. */}
            <ul className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 gap-3">
              {SERVICES.map((service, i) => (
                <li
                  key={service.id}
                  className={`panel h-44 md:h-[384px] lg:h-[440px] ${i < 3 ? 'md:col-span-2' : 'md:col-span-3'} lg:col-span-1`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <Link to={service.path} className="group relative block h-full overflow-hidden rounded-2xl bg-[#B9CDBB] text-primary">
                    <ServiceArt id={service.id} eager className="absolute top-0 left-0 w-[155%] md:w-full" />
                    <span className="absolute top-0 left-0 w-[52%] md:w-full p-4 md:p-5 flex items-start justify-between gap-2">
                      <span>
                        <span className="block text-xl font-bold tracking-tight md:whitespace-nowrap lg:text-lg xl:text-2xl">{service.name}</span>
                        <span className="md:hidden block mt-1.5 text-sm leading-snug">{service.tag}</span>
                      </span>
                      <ArrowUpRight className="hidden md:block w-5 h-5 flex-shrink-0 mt-1 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <RequestBuilder />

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
            <h2 className="t-h2 text-primary">Tu ai casa. <span className="block">Noi avem grijă de ea.</span></h2>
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

        <AreaMap />

        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <h2 className="t-h2 text-primary">Întrebări frecvente</h2>
            <FaqList items={faqs} />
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
