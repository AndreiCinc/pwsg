import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import Text from '@/components/Text';
import { quoteLink, whatsappLink } from '@/lib/contact';

const PLACES = ['un apartament', 'o casă', 'un birou', 'un magazin', 'o cazare'];
const NEEDS = [
  { id: 'curatenie', label: 'curățenie' },
  { id: 'administrare', label: 'administrare' },
  { id: 'spalatorie', label: 'spălătorie' },
  { id: 'spatii-verzi', label: 'grădinărit' },
  { id: 'deszapezire', label: 'deszăpezire' },
];
const AREAS = ['în Cluj-Napoca', 'lângă Cluj'];

const list = (words: string[]) =>
  words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} și ${words[words.length - 1]}`;

function Choice({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full px-[.5em] py-[.08em] transition-colors duration-200 ${on ? 'bg-primary text-lime' : 'bg-white text-primary hover:bg-[#D3DFCF]'}`}
    >
      {children}
    </button>
  );
}

/** Clientul își compune cererea atingând cuvintele; mesajul ajunge gata scris în WhatsApp. */
export default function RequestBuilder() {
  const [place, setPlace] = useState(0);
  const [area, setArea] = useState(0);
  const [needs, setNeeds] = useState<string[]>(['curatenie']);

  const toggle = (id: string) =>
    setNeeds((now) => (now.includes(id) ? (now.length > 1 ? now.filter((x) => x !== id) : now) : [...now, id]));

  const chosen = NEEDS.filter(({ id }) => needs.includes(id));
  const message = `Bună! Am ${PLACES[place]} ${AREAS[area]} și am nevoie de ${list(chosen.map(({ label }) => label))}.`;
  const onlyLaundry = chosen.length === 1 && chosen[0].id === 'spalatorie';

  return (
    <section className="bg-[#E3ECDD] py-11 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="t-h2 text-primary">Spune-ne din câteva atingeri.</h2>
        <p className="t-lead text-muted-foreground mt-3 mb-6 lg:mt-4 lg:mb-10">Alege cuvintele potrivite și mesajul se scrie singur.</p>
        <div className="request text-primary">
          <span>Am</span>
          {PLACES.map((label, i) => <Choice key={label} on={place === i} onClick={() => setPlace(i)}>{label}</Choice>)}
          {AREAS.map((label, i) => <Choice key={label} on={area === i} onClick={() => setArea(i)}>{label}</Choice>)}
          <span>și am nevoie de</span>
          {NEEDS.map(({ id, label }) => <Choice key={id} on={needs.includes(id)} onClick={() => toggle(id)}>{label}</Choice>)}
        </div>
        <div className="mt-7 lg:mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-t border-primary/20 pt-6 lg:pt-8">
          <p aria-live="polite" className="text-lg text-primary max-w-2xl"><Text>{`„${message}”`}</Text></p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 flex-shrink-0">
            <a href={whatsappLink(message, onlyLaundry ? '40756060613' : undefined)} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Trimite pe WhatsApp <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link to={quoteLink(chosen.length === 1 ? chosen[0].id : 'pachet')} className="py-2 font-semibold text-primary underline underline-offset-4 hover:text-accent transition-colors">
              Prin formular
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
