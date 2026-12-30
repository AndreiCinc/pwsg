import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Text from '@/components/Text';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceArt from '@/components/ServiceArt';
import { quoteLink } from '@/lib/contact';
import { getService, SERVICES } from '@/lib/services';

const service = getService('administrare')!;

const steps = [
  { title: 'Poze și anunț', desc: 'Facem pozele, scriem anunțul și îl publicăm pe Airbnb, Booking.com și Travelminit.' },
  { title: 'Prețuri', desc: 'Urmărim piața și ajustăm prețul în funcție de sezon și cerere.' },
  { title: 'Mesajele oaspeților', desc: 'Răspundem la întrebări și ne ocupăm de problemele apărute în timpul șederii.' },
  { title: 'Sosire și plecare', desc: 'Organizăm predarea cheilor și ne asigurăm că oaspeții găsesc tot ce le trebuie.' },
  { title: 'Curățenie între cazări', desc: 'Curățăm și schimbăm lenjeria înainte de fiecare sosire.' },
  { title: 'Raport lunar', desc: 'Vezi veniturile, gradul de ocupare și recenziile.' },
];

const included = [
  'Anunțuri pe Airbnb, Booking.com, Travelminit și altele',
  'Fotografii ale locuinței',
  'Rezervări și calendar',
  'Mesaje și recenzii',
  'Check-in și check-out',
  'Curățenie la fiecare schimbare de oaspeți',
  'Spălarea lenjeriei și a prosoapelor',
  'Prețuri ajustate după cerere',
  'Ajutor cu actele necesare',
  'Raport lunar pentru proprietar',
];

const faqs = [
  { q: 'Cât pot câștiga?', a: 'Depinde de zonă, mărime și dotări. Spune-ne ce apartament ai și îți facem o estimare.' },
  { q: 'Ce comision aveți?', a: 'Lucrăm cu un comision din veniturile generate. Banii din rezervări intră în contul tău, iar noi facturăm comisionul separat.' },
  { q: 'Pot folosi locuința când vreau?', a: 'Da. Ne anunți din timp și blocăm perioada în calendar.' },
  { q: 'Lucrați și în afara Clujului?', a: 'Lucrăm în Cluj-Napoca și împrejurimi. Scrie-ne unde e locuința și îți spunem dacă ajungem.' },
];

export default function AdminAirbnbPage() {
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
                <h1 className="t-h1 text-primary">Administrare Airbnb și Booking în <span className="whitespace-nowrap">Cluj-Napoca</span></h1>
                <p className="t-lead text-muted-foreground mt-5 mb-7">
                  Ne ocupăm de locuința ta închiriată în regim hotelier: anunț, rezervări, oaspeți, chei și curățenie. Tu rămâi proprietarul și iei deciziile, noi ducem partea de zi cu zi.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to={quoteLink(service.id)} className="btn-primary">Cere o estimare <ArrowUpRight className="w-4 h-4" /></Link>
                  <a href={service.phone.href} className="btn-outline"><Phone className="w-4 h-4" /> {service.phone.display}</a>
                </div>
              </div>
              <div className="h-64 sm:h-80 lg:h-[420px] rounded-2xl overflow-hidden">
                <ServiceArt id={service.id} wide eager className="w-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="t-h2 text-primary mb-12">Cum funcționează</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {steps.map(({ title, desc }, i) => (
                <li key={title} className="border-t border-primary/20 pt-5">
                  <span className="t-h2-sm text-accent">{i + 1}</span>
                  <h3 className="t-h3 text-primary mt-3 mb-2">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed"><Text>{desc}</Text></p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-primary text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16">
            <div>
              <h2 className="t-h2">Ce include</h2>
              <p className="t-lead text-white/75 mt-5 mb-8">Nu mai răspunzi la mesaje noaptea și nu mai alergi cu cheile prin oraș.</p>
              <Link to={quoteLink(service.id)} className="btn-lime">Cere o ofertă <ArrowUpRight className="w-4 h-4" /></Link>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 border-t border-white/20 py-4">
                  <Check className="w-5 h-5 flex-shrink-0 mt-0.5 text-lime" /> <span><Text>{item}</Text></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16">
            <div>
              <h2 className="t-h2 text-primary">Ce ne întreabă proprietarii</h2>
              <div className="hidden lg:block h-80 mt-8 rounded-2xl overflow-hidden">
                <ServiceArt id="telefon" wide className="w-full" />
              </div>
            </div>
            <dl className="divide-y divide-primary/15">
              {faqs.map(({ q, a }) => (
                <div key={q} className="py-6 first:pt-0">
                  <dt className="t-h3 text-primary mb-2">{q}</dt>
                  <dd className="text-muted-foreground leading-relaxed"><Text>{a}</Text></dd>
                </div>
              ))}
            </dl>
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
