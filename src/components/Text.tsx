/** Text în care cuvintele cu cratimă („Cluj-Napoca”, „spune-ne”) nu se rup pe două rânduri. */
export default function Text({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\S+-\S+)/).map((part, i) =>
        i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part,
      )}
    </>
  );
}
