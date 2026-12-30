import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ServiceImage from '@/components/ServiceImage';
import { Image } from '@/components/ui/image';
import { WHATSAPP_URL } from '@/lib/contact';
import { SERVICES } from '@/lib/services';
import { ChevronRight, Clock, Layers, MessageCircle, Shield, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const HERO_IMG = "https://static.wixstatic.com/media/88f881_a3a976e03c9544239af781068a3bbde1~mv2.jpg/v1/fill/w_1760,h_1080,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/88f881_a3a976e03c9544239af781068a3bbde1~mv2.jpg";

const stats = [
  { number: '100+', label: 'Clienți mulțumiți' },
  { number: '24/7', label: 'Disponibilitate' },
  { number: '5★', label: 'Rating mediu' },
  { number: '4+ ani', label: 'Experiență în domeniu' },
];

const whyUs = [
  { icon: Layers, title: 'Toate serviciile, o echipă', desc: 'Curățenie, administrare, spălătorie, spații verzi și deszăpezire, coordonate de aceeași firmă.' },
  { icon: Shield, title: 'Siguranță & Legalitate', desc: 'Lucrăm legal, cu documentație completă, și tratăm fiecare proprietate cu grijă.' },
  { icon: Clock, title: 'Promptitudine', desc: 'Răspundem repede și respectăm programul stabilit, la fiecare serviciu.' },
  { icon: Users, title: 'Echipă Profesionistă', desc: 'Personal calificat și verificat, atent la fiecare detaliu.' },
];

// Se completează doar cu recenzii reale; cât timp lista e goală, secțiunea nu apare.
const testimonials: { text: string; name: string; role: string; rating: number }[] = [];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        {/* Hero */}
        <section className="relative flex items-center min-h-[600px] lg:min-h-[calc(100vh-80px)] py-16">
          <Image src={HERO_IMG} alt="Proprietate îngrijită de PWSG Group" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(10,22,38,0.85)] via-[rgba(10,22,38,0.6)] to-[rgba(10,22,38,0.25)]" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
            <div className="max-w-3xl">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-6 tracking-wider uppercase bg-accent text-white">
                Proprietatea ta, prioritatea noastră
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white !leading-[1.1] mb-6">
                Servicii complete <span className="text-accent">pentru proprietatea ta</span>
              </h1>
              <p className="text-white/85 text-base lg:text-lg leading-relaxed mb-10 max-w-2xl">
                Curățenie profesională, administrare în regim hotelier, spălătorie și curățătorie haine, amenajări spații verzi și deszăpezire. O singură echipă pentru toate nevoile proprietății tale.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/servicii" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-white bg-accent transition-all hover:brightness-110 shadow-lg">
                  Vezi serviciile <ChevronRight className="w-4 h-4" />
                </Link>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-white bg-white/10 backdrop-blur-sm border border-white/40 hover:bg-white/20 transition-all">
                  <MessageCircle className="w-4 h-4" /> Scrie-ne pe WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map(({ number, label }) => (
                <div key={label}>
                  <p className="text-3xl font-bold text-accent">{number}</p>
                  <p className="text-gray-600 text-sm mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 lg:py-24 bg-[#F5F7F8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-12">
              <p className="text-accent font-medium text-sm uppercase tracking-widest mb-3">Ce oferim</p>
              <h2 className="text-3xl md:text-5xl font-bold text-primary">Serviciile noastre</h2>
              <p className="text-gray-600 mt-4 max-w-2xl leading-relaxed">Soluții profesionale adaptate nevoilor tale, pentru interior și exterior.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  to={`/servicii#${service.id}`}
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="overflow-hidden h-56">
                    <ServiceImage service={service} className="group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="font-semibold text-lg mb-3 text-primary">{service.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">{service.short}</p>
                    <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Află mai mult <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why us */}
        <section className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-12">
              <p className="text-accent font-medium text-sm uppercase tracking-widest mb-3">De ce noi</p>
              <h2 className="text-3xl md:text-5xl font-bold text-primary">De ce să alegi PWSG Group</h2>
              <p className="text-gray-600 mt-4 max-w-2xl leading-relaxed">Profesionalism și transparență, indiferent de serviciul ales.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyUs.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-[#F5F7F8] rounded-2xl p-7">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5 bg-[#E3F3E3]">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3 text-primary">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        {testimonials.length > 0 && (
          <section className="py-20 lg:py-24 bg-primary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">Ce spun clienții noștri</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map(({ text, name, role, rating }) => (
                  <div key={name} className="bg-white/10 rounded-2xl p-7">
                    <div className="flex gap-1 mb-5">
                      {Array.from({ length: rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-white/85 italic leading-relaxed mb-6">„{text}”</p>
                    <p className="font-semibold text-white">{name}</p>
                    <p className="text-white/60 text-sm mt-1">{role}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
