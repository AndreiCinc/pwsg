import { Image } from '@/components/ui/image';
import type { Service } from '@/lib/services';

export default function ServiceImage({ service, className = '' }: { service: Service; className?: string }) {
  if (service.img) {
    return <Image src={service.img} alt={service.title} className={`w-full h-full object-cover ${className}`} />;
  }
  const Icon = service.icon;
  return (
    <div
      role="img"
      aria-label={service.title}
      className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-primary to-[#2d5475] ${className}`}
    >
      <Icon className="w-20 h-20 text-white/90" strokeWidth={1.25} />
    </div>
  );
}
