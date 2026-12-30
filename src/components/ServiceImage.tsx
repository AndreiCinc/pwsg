import { Image } from '@/components/ui/image';
import { wixImage, type Service } from '@/lib/services';

interface Props {
  service: Service;
  width: number;
  height: number;
  /** Pentru imaginile vizibile imediat la deschiderea paginii. */
  eager?: boolean;
  className?: string;
}

export default function ServiceImage({ service, width, height, eager = false, className = '' }: Props) {
  if (!service.imageId) return <LaundryArt label={service.imageAlt} className={className} />;
  return (
    <Image
      src={wixImage(service.imageId, width, height)}
      alt={service.imageAlt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

/** Ține locul pozei de la spălătorie până primim una reală. */
function LaundryArt({ label, className }: { label: string; className: string }) {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className={`w-full h-full block ${className}`}>
      <rect width="400" height="400" fill="#B9CDBB" />
      <circle cx="292" cy="88" r="46" fill="#F6F4EC" opacity=".75" />
      <path d="M-20 122 Q200 158 420 118" fill="none" stroke="#12372A" strokeWidth="3" />
      {/* prosop */}
      <path d="M62 133 L128 140 L124 268 L58 261 Z" fill="#F6F4EC" />
      <path d="M60 232 L125 239 L124.500 250 L59.500 243 Z" fill="#1E7A46" />
      {/* cearșaf */}
      <path d="M150 142 L254 141 L258 300 Q230 290 204 300 T148 300 Z" fill="#1E7A46" />
      <path d="M185 142 L183 296 M220 142 L223 294" fill="none" stroke="#12372A" strokeWidth="2" opacity=".35" />
      {/* prosop */}
      <path d="M284 138 L344 131 L352 246 L288 253 Z" fill="#12372A" />
      <path d="M286.500 219 L350 212 L351 224 L287.200 231 Z" fill="#D8F26E" />
      <g fill="#D9A441">
        <rect x="70" y="125" width="6" height="18" rx="2" /><rect x="114" y="129" width="6" height="18" rx="2" />
        <rect x="160" y="133" width="6" height="18" rx="2" /><rect x="238" y="133" width="6" height="18" rx="2" />
        <rect x="290" y="127" width="6" height="18" rx="2" /><rect x="332" y="122" width="6" height="18" rx="2" />
      </g>
    </svg>
  );
}
