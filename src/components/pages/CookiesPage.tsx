import { Link } from 'react-router';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Text from '@/components/Text';
import { EMAIL } from '@/lib/contact';

// Verificat pe site-ul publicat la 30 decembrie 2026. De reverificat când se adaugă
// statistici, hărți, video sau reclame: acelea cer acordul vizitatorului înainte.
const COOKIES = [
  { name: 'server-session-bind', role: 'Protejează legătura dintre browserul tău și server.', time: 'Până închizi browserul' },
  { name: 'client-session-bind', role: 'Protejează cererile trimise din browserul tău.', time: 'Până închizi browserul' },
  { name: 'wixSession', role: 'Ține sesiunea de vizitator, ca paginile și formularul să meargă.', time: 'Până închizi browserul' },
  { name: 'bSession', role: 'Ajută platforma Wix să țină site-ul funcțional în timpul vizitei.', time: '30 de minute' },
  { name: 'member-store', role: 'Nu e cookie, ci o notă în memoria browserului: spune dacă ești conectat la un cont.', time: 'Până o ștergi din browser' },
];

export default function CookiesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        <section className="page-top bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <nav aria-label="Unde ești" className="text-sm text-muted-foreground mb-5">
              <Link to="/" className="hover:text-accent">Acasă</Link> / <span className="text-primary">Politica de cookies</span>
            </nav>
            <h1 className="t-h1 text-primary mb-5">Politica de cookies</h1>
            <p className="t-lead text-muted-foreground max-w-3xl">
              <Text>Folosim doar cookie-uri tehnice, fără de care site-ul nu merge cum trebuie. Nu avem cookie-uri de statistică, de reclame sau de rețele sociale.</Text>
            </p>
            <p className="text-sm text-muted-foreground mt-5">Ultima actualizare: 30 decembrie 2026</p>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="t-h2 text-primary mb-8">Ce se salvează în browserul tău</h2>
            <dl className="border-y border-primary/15 divide-y divide-primary/15">
              {COOKIES.map(({ name, role, time }) => (
                <div key={name} className="py-5 grid grid-cols-1 md:grid-cols-[3fr_6fr_3fr] gap-x-8 gap-y-1.5">
                  <dt className="font-semibold text-primary break-words">{name}</dt>
                  <dd className="text-muted-foreground leading-relaxed"><Text>{role}</Text></dd>
                  <dd className="text-primary">{time}</dd>
                </div>
              ))}
            </dl>
            <p className="text-muted-foreground leading-relaxed mt-6 max-w-3xl">
              <Text>Sunt puse de Wix, platforma pe care e făcut site-ul.</Text>{' '}
              <a href="https://support.wix.com/en/article/cookies-and-your-wix-site" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-accent">Vezi explicațiile Wix, în engleză</a>.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="t-h2 text-primary mb-5">De ce nu îți cerem acordul</h2>
              <p className="text-muted-foreground leading-relaxed">
                <Text>Legea 506/2004 cere acordul tău pentru cookie-urile care nu sunt strict necesare. Pe cele tehnice trebuie doar să ți le explicăm. Dacă adăugăm vreodată statistici sau reclame, te întrebăm înainte și poți refuza.</Text>
              </p>
            </div>
            <div>
              <h2 className="t-h2 text-primary mb-5">Cum le ștergi</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <Text>Din setările browserului, la confidențialitate, poți șterge sau bloca oricând cookie-urile. Dacă le blochezi pe toate, unele părți, cum e formularul, s-ar putea să nu mai meargă.</Text>
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Ai o întrebare? Scrie-ne la <a href={`mailto:${EMAIL}`} className="whitespace-nowrap text-primary underline underline-offset-4 hover:text-accent">{EMAIL}</a> sau citește <Link to="/politica-confidentialitate" className="text-primary underline underline-offset-4 hover:text-accent">politica de confidențialitate</Link>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
