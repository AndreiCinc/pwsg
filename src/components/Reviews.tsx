import { ArrowUpRight, Star } from 'lucide-react';
import Text from '@/components/Text';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, REVIEWS } from '@/lib/reviews';

const Stars = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <span role="img" aria-label="5 din 5 stele" className="flex gap-0.5">
    {[0, 1, 2, 3, 4].map((i) => <Star key={i} aria-hidden="true" className={`${className} fill-[#D9A441] text-[#D9A441]`} />)}
  </span>
);

export default function Reviews() {
  if (REVIEWS.length === 0) return null;
  const [first, ...rest] = REVIEWS;

  return (
    <section className="bg-[#E3ECDD] py-11 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8 lg:mb-12">
          <div>
            <h2 className="t-h2 text-primary">Ce spun clienții</h2>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-4 text-lg text-primary">
              <Stars className="w-5 h-5" />
              <span><strong>{GOOGLE_RATING.value} din 5</strong> pe Google, din {GOOGLE_RATING.count} recenzii</span>
            </p>
          </div>
          <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline self-start lg:self-auto">
            Vezi toate recenziile pe Google <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Pe telefon recenziile se trag într-o parte, ca să nu lungească pagina. */}
        <div className="reviews flex lg:grid lg:grid-cols-2 gap-3 lg:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0" role="group" aria-label="Recenzii" tabIndex={0}>
          <figure className="bg-primary text-white rounded-2xl p-6 lg:p-10 w-[86%] sm:w-[60%] lg:w-auto flex-shrink-0 snap-center flex flex-col justify-between gap-8">
            <blockquote className="text-base lg:text-2xl !font-medium leading-relaxed whitespace-pre-line"><Text>{`„${first.text}”`}</Text></blockquote>
            <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Stars /> <span><strong>{first.name}</strong>, recenzie Google, {first.date}</span>
            </figcaption>
          </figure>
          <div className="contents lg:grid lg:gap-4">
            {rest.map(({ name, text, date }) => (
              <figure key={name} className="bg-white rounded-2xl p-6 lg:p-7 w-[86%] sm:w-[60%] lg:w-auto flex-shrink-0 snap-center flex flex-col justify-between gap-5">
                <blockquote className="text-primary leading-relaxed"><Text>{`„${text}”`}</Text></blockquote>
                <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                  <Stars /> <span><strong className="text-primary">{name}</strong>, recenzie Google, {date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-6 max-w-3xl">Am ales câteva recenzii și le-am copiat exact cum au fost scrise pe Google. Pe toate le găsești pe profilul nostru.</p>
      </div>
    </section>
  );
}
