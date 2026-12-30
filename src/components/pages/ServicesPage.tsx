import { CheckCircle, ChevronRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceImage from '@/components/ServiceImage';
import { PHONE_LIST } from '@/lib/contact';
import { SERVICES } from '@/lib/services';

const outlineButton =
  'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm border-2 border-primary text-primary transition-all hover:bg-primary/5';

export default function Servicii() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        <section className="py-16 bg-white text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Serviciile noastre</h1>
            <p className="text-gray-600 leading-relaxed text-lg">
              Curățenie, administrare în regim hotelier, spălătorie și curățătorie haine, amenajări spații verzi și deszăpezire. O singură echipă de încredere pentru toate nevoile proprietății tale.
            </p>
          </div>
        </section>

        {SERVICES.map((service, i) => (
          <section key={service.id} id={service.id} className={`scroll-mt-20 py-16 lg:py-20 ${i % 2 === 0 ? 'bg-[#F5F7F8]' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center">
              <div className={`h-64 md:h-[380px] rounded-2xl overflow-hidden shadow-xl ${i % 2 !== 0 ? 'md:order-2' : ''}`}>
                <ServiceImage service={service} />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-5 text-primary">{service.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 flex-shrink-0 text-accent" />
                      <span className="text-gray-600 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <Link to="/contact#formular" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white text-sm bg-accent border-2 border-accent transition-all hover:brightness-110">
                    Solicită ofertă gratuită <ChevronRight className="w-4 h-4" />
                  </Link>
                  <a href={service.phone.href} className={outlineButton}>
                    <Phone className="w-4 h-4" /> {service.phone.display}
                  </a>
                </div>
                {service.detailsPath && (
                  <Link to={service.detailsPath} className="inline-flex items-center gap-1 mt-5 text-sm font-semibold text-accent hover:underline">
                    Vezi toate detaliile <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        ))}

        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Hai să discutăm despre proprietatea ta</h2>
            <p className="text-gray-600 mb-10">Sună direct la numărul serviciului de care ai nevoie sau trimite-ne un mesaj.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {PHONE_LIST.map(({ label, display, href }) => (
                <a key={href} href={href} className="rounded-2xl border border-gray-200 p-6 hover:border-accent hover:shadow-lg transition-all">
                  <Phone className="w-6 h-6 text-accent mx-auto mb-3" />
                  <p className="text-xl font-bold text-primary">{display}</p>
                  <p className="text-gray-600 text-sm mt-1">{label}</p>
                </a>
              ))}
            </div>
            <Link to="/contact#formular" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-white bg-accent transition-all hover:brightness-110">
              Trimite un mesaj <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
