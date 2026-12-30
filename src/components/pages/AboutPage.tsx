import { Image } from '@/components/ui/image';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Text from '@/components/Text';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PhoneStrip from '@/components/PhoneStrip';
import { wixImage } from '@/lib/services';

const ABOUT_IMG = wixImage('d99169_52d1d64a2a084379a42689b9cb93866d~mv2_d_4608_3072_s_4_2.jpg', 960, 760);
const STORY_IMG = wixImage('88f881_9e1900345be841f28538fbde439dab08~mv2.jpg', 960, 720);

const values = [
  {
    title: 'Ce vrem',
    desc: 'Să nu-ți mai pierzi sâmbăta cu treburile casei sau ale curții.',
  },
  {
    title: 'Unde vrem să ajungem',
    desc: 'Să fim primul număr pe care îl suni în Cluj când ai ceva de rezolvat acasă sau la birou.',
  },
  {
    title: 'Vorbim deschis',
    desc: 'Îți spunem de la început ce putem face și ce nu.',
  },
  {
    title: 'Dacă nu e bine, reparăm',
    desc: 'Ne spui ce nu ți-a plăcut și revenim să rezolvăm.',
  },
];

export default function Despre() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        {/* Hero */}
        <section className="page-top bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start">
            <div>
              <h1 className="t-h1 text-primary mb-6">
                Suntem <span className="whitespace-nowrap">PWSG Group,</span> din <span className="whitespace-nowrap">Cluj-Napoca</span>
              </h1>
              <p className="t-lead text-muted-foreground mb-5">
                Facem curățenie, administrăm locuințe în regim hotelier, spălăm lenjerii și textile, îngrijim curți și deszăpezim.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                <Text>Am pornit cu două servicii și le-am adăugat pe celelalte când ni le-au cerut clienții.</Text>
              </p>
              <Link
                to="/contact"
                className="btn-primary"
              >
                Scrie-ne <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <Image src={ABOUT_IMG} alt="Tunderea gazonului cu un tractoraș" className="block rounded-2xl w-full object-cover h-64 sm:h-80 md:h-[420px]" />
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-28 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="t-h2 mb-12">La ce ținem</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-14 gap-y-10">
              {values.map(({ title, desc }) => (
                <div key={title} className="border-t border-white/25 pt-6">
                  <dt className="t-h3 mb-2">{title}</dt>
                  <dd className="text-white/75 leading-relaxed"><Text>{desc}</Text></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Povestea */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <Image src={STORY_IMG} loading="lazy" alt="Pavaj spălat sub presiune" className="rounded-2xl w-full object-cover h-72 md:h-[420px]" />
            </div>
            <div>
              <h2 className="t-h2 mb-5" style={{ color: '#12372A' }}>Cum am ajuns la cinci servicii</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <Text>Am început cu curățenie și spații verzi, în Cluj-Napoca. În timp, clienții ne-au întrebat dacă îi putem ajuta și cu altele.</Text>
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Așa am adăugat, pe rând, administrarea în regim hotelier, spălătoria și deszăpezirea.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Azi facem cinci lucruri și poți să ne chemi pentru unul singur sau pentru toate.
              </p>
            </div>
          </div>
        </section>

        <PhoneStrip title="Ai ceva de rezolvat?" text="Povestește-ne pe scurt și îți spunem cum te putem ajuta." />
      </main>
      <Footer />
    </div>
  );
}
