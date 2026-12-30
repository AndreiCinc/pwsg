import Footer from '@/components/Footer';
import Text from '@/components/Text';
import Header from '@/components/Header';
import AreaMap from '@/components/AreaMap';
import FaqList from '@/components/FaqList';
import PhoneStrip from '@/components/PhoneStrip';
import Reviews from '@/components/Reviews';
import RequestBuilder from '@/components/RequestBuilder';
import ServiceArt from '@/components/ServiceArt';
import { AREA_TEXT, quoteLink } from '@/lib/contact';
import { SERVICES } from '@/lib/services';
import { ArrowUpRight } from 'lucide-react';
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

// Cerul fiecărei scene: pe telefon titlul stă deasupra desenului, pe aceeași culoare.
const SKY: Record<string, string> = {
  'curatenie': '#B9CDBB',
  'administrare': '#C9D3C4',
  'spalatorie': '#B9CDBB',
  'spatii-verzi': '#C9DBD0',
  'deszapezire': '#A9C0C9',
};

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

          <nav aria-label="Servicii" className="max-w-[100rem] mx-auto px-4 sm:px-6 pb-10 lg:pb-24">
            {/* Telefon: două coloane, ultimul pe tot rândul. Tabletă: 3 + 2. Desktop: cinci coloane egale. */}
            <ul className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-5 gap-3">
              {SERVICES.map((service, i) => (
                <li
                  key={service.id}
                  className={`panel h-[190px] md:h-[384px] lg:h-[440px] ${i === SERVICES.length - 1 ? 'col-span-2' : ''} ${i < 3 ? 'md:col-span-2' : 'md:col-span-3'} lg:col-span-1`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <Link to={service.path} className="group relative block h-full overflow-hidden rounded-2xl text-primary" style={{ backgroundColor: SKY[service.id] }}>
                    <ServiceArt id={service.id} eager className="absolute bottom-0 left-0 w-full max-md:!h-[calc(100%-40px)]" />
                    <span className="absolute top-0 left-0 w-full p-3.5 md:p-5 flex items-start justify-between gap-2">
                      <span>
                        <span className="block text-base md:text-xl font-bold tracking-tight whitespace-nowrap lg:text-lg xl:text-2xl">{service.name}</span>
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

        <section className="bg-primary text-white py-11 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="t-h2 max-w-3xl">Trei pași și scapi de o grijă.</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 mt-8 lg:mt-12">
              {steps.map(({ title, desc }, i) => (
                <li key={title} className="border-t border-white/25 pt-5 md:pt-6 flex md:block gap-5">
                  <span className="t-h2 text-lime w-6 md:w-auto flex-shrink-0">{i + 1}</span>
                  <div>
                    <h3 className="t-h3 mt-1 md:mt-4 mb-2">{title}</h3>
                    <p className="text-white/75 leading-relaxed"><Text>{desc}</Text></p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-11 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
            <h2 className="t-h2 text-primary">Tu ai casa. <span className="block">Noi avem grijă de ea.</span></h2>
            <FaqList items={promises.map(({ title, desc }) => ({ q: title, a: desc }))} />
          </div>
        </section>

        <Reviews />

        <AreaMap />

        <section className="bg-white py-11 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
            <h2 className="t-h2 text-primary">Întrebări frecvente</h2>
            <FaqList items={faqs} />
          </div>
        </section>

        {/* Pe telefon numerele sunt deja în footer și la butonul „Sună”. */}
        <div className="hidden md:block">
          <PhoneStrip title="Sună direct unde trebuie." text="Fiecare număr are serviciile lui, așa că vorbești din prima cu cine se pricepe." />
        </div>
      </main>
      <Footer />
    </div>
  );
}
