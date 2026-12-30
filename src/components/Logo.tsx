import { Link } from 'react-router-dom';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="PWSG Group – Acasă">
      <span
        className={`w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-lg text-white ${
          light ? 'bg-white/10 border border-white/20' : 'bg-gradient-to-br from-navy to-navy/80'
        }`}
      >
        P
      </span>
      <span className={`text-xl font-display font-bold whitespace-nowrap ${light ? 'text-white' : 'text-navy'}`}>
        PWSG Group
      </span>
    </Link>
  );
}
