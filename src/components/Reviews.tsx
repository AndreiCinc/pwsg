import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Star } from 'lucide-react';
import Text from '@/components/Text';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, REVIEWS } from '@/lib/reviews';

const Stars = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <span role="img" aria-label="5 din 5 stele" className="flex gap-0.5 flex-shrink-0">
    {[0, 1, 2, 3, 4].map((i) => <Star key={i} aria-hidden="true" className={`${className} fill-[#D9A441] text-[#D9A441]`} />)}
  </span>
);

export default function Reviews() {
  // Pe telefon se vede prima recenzie, iar restul se deschid la apăsare. Pe desktop se văd toate.
  const [open, setOpen] = useState(false);
  if (REVIEWS.length === 0) return null;
  const [first, ...rest] = REVIEWS;

  return (
    <section className="bg-[#E3ECDD] py-11 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="lg:mb-8">
          <h2 className="t-h2 text-primary">Ce spun clienții</h2>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-3 lg:mt-4 mb-2 lg:mb-0 lg:text-lg text-primary">
            <Stars className="w-[18px] h-[18px] lg:w-5 lg:h-5" />
            <span><strong>{GOOGLE_RATING.value} din 5</strong> pe Google, din {GOOGLE_RATING.count} recenzii</span>
          </p>
        </div>
        <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline order-last lg:order-none justify-self-stretch lg:justify-self-end lg:self-end lg:mb-8">
          Vezi toate recenziile pe Google <ArrowUpRight className="w-4 h-4" />
        </a>

        <figure className="bg-primary text-white rounded-2xl p-6 lg:p-10 flex flex-col justify-between gap-6 lg:gap-8">
          <blockquote className="text-[17px] lg:text-2xl !font-medium leading-relaxed whitespace-pre-line"><Text>{`„${first.text}”`}</Text></blockquote>
          <figcaption className="flex flex-col lg:flex-row lg:items-center gap-x-4 gap-y-2">
            <Stars /> <span><strong>{first.name}</strong>, recenzie Google, {first.date}</span>
          </figcaption>
        </figure>

        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="alte-recenzii"
          className="lg:hidden flex items-center justify-between gap-4 rounded-2xl bg-white px-6 py-4 font-semibold text-primary text-left">
          {open ? 'Ascunde recenziile' : `Încă ${rest.length} recenzii`}
          <ChevronDown aria-hidden="true" className={`w-5 h-5 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
        </button>

        <div id="alte-recenzii" className={`${open ? 'grid' : 'hidden'} lg:grid gap-3 lg:gap-4`}>
          {rest.map(({ name, text, date }) => (
            <figure key={name} className="bg-white rounded-2xl p-6 lg:p-7 flex flex-col justify-between gap-4 lg:gap-5">
              <blockquote className="text-primary leading-relaxed"><Text>{`„${text}”`}</Text></blockquote>
              <figcaption className="flex flex-col lg:flex-row lg:items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                <Stars /> <span><strong className="text-primary">{name}</strong>, recenzie Google, {date}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="text-sm text-muted-foreground lg:col-span-2 lg:mt-2 max-w-3xl">Câteva recenzii, copiate exact cum au fost scrise pe Google. Pe toate le găsești pe profilul nostru.</p>
      </div>
    </section>
  );
}
