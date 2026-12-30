import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { logoImage } from '@/lib/services';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="PWSG Group – Acasă">
      <Image src={logoImage(144)} alt="" width={48} height={48} className="w-12 h-12" />
      <span className={`text-xl font-display font-bold whitespace-nowrap ${light ? 'text-white' : 'text-navy'}`}>
        PWSG Group
      </span>
    </Link>
  );
}
