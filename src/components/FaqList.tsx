import { ChevronDown } from 'lucide-react';
import Text from '@/components/Text';

/** Întrebări care se deschid la apăsare; răspunsurile rămân în pagină pentru Google și cititoarele de ecran. */
export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-y border-primary/15 divide-y divide-primary/15">
      {items.map(({ q, a }) => (
        <details key={q} className="group">
          <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-primary hover:text-accent transition-colors">
            <h3 className="t-h3"><Text>{q}</Text></h3>
            <ChevronDown aria-hidden="true" className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <p className="text-muted-foreground leading-relaxed pb-6 pr-10"><Text>{a}</Text></p>
        </details>
      ))}
    </div>
  );
}
