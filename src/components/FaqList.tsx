import Text from '@/components/Text';

/** Întrebări și răspunsuri vizibile direct în pagină, nu ascunse într-un meniu. */
export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-primary/15">
      {items.map(({ q, a }) => (
        <div key={q} className="py-6 first:pt-0">
          <h3 className="t-h3 text-primary mb-2"><Text>{q}</Text></h3>
          <p className="text-muted-foreground leading-relaxed"><Text>{a}</Text></p>
        </div>
      ))}
    </div>
  );
}
