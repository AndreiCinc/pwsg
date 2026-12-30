import Text from '@/components/Text';
import { AREA_TEXT } from '@/lib/contact';

// Hartă simbolică, cu poziții aproximative față de oraș.
const AROUND = [
  { name: 'Florești', x: 118, y: 262, labelY: 296 },
  { name: 'Baciu', x: 226, y: 122, labelY: 72 },
  { name: 'Dezmir', x: 560, y: 176, labelY: 126 },
  { name: 'Borhanci', x: 520, y: 330, labelY: 364 },
];
const HOME = { x: 356, y: 226 };
const ROADS = ['M118 262 Q230 268 356 226', 'M226 122 Q270 190 356 226', 'M356 226 Q470 224 560 176', 'M356 226 Q400 300 520 330'];
const TRIP = 'M118 262 Q230 268 356 226 Q470 224 560 176 Q470 224 356 226 Q400 300 520 330 Q400 300 356 226 Q270 190 226 122 Q270 190 356 226 Q230 268 118 262';

const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 V-12" stroke="#7A5230" strokeWidth="4" strokeLinecap="round" />
    <circle cy="-22" r="13" fill="#1E7A46" />
    <circle cx="6" cy="-18" r="9" fill="#17623A" />
  </g>
);
const House = ({ x, y, roof = '#12372A' }: { x: number; y: number; roof?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-11 0 V-15 H11 V0 Z" fill="#F6F4EC" />
    <path d="M-15 -14 L0 -27 L15 -14 Z" fill={roof} />
    <path d="M-3 0 V-9 H3 V0 Z" fill="#D9A441" />
  </g>
);

export default function AreaMap() {
  return (
    <section className="bg-background py-11 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-7 lg:gap-16 items-center">
        <div>
          <h2 className="t-h2 text-primary">Unde ajungem</h2>
          <p className="t-lead text-muted-foreground mt-4 lg:mt-5"><Text>{AREA_TEXT}</Text></p>
          <p className="text-muted-foreground leading-relaxed mt-4">Când ceri oferta, spune-ne și unde e locul.</p>
        </div>
        <svg viewBox="0 0 680 400" role="img" aria-label="Hartă desenată: Cluj-Napoca, cu Florești, Baciu, Dezmir și Borhanci în jur" className="w-full h-auto rounded-2xl bg-[#C9DBD0]">
          <path d="M0 96 Q120 40 260 84 T520 66 T680 92 V0 H0 Z" fill="#B9CDBB" />
          <path d="M0 330 Q140 286 300 330 T680 300 V400 H0 Z" fill="#B3CBB4" />
          <path d="M-10 296 Q90 302 176 290 T336 256 T500 214 T690 226" fill="none" stroke="#CFDDE0" strokeWidth="20" strokeLinecap="round" />
          <path d="M-10 296 Q90 302 176 290 T336 256 T500 214 T690 226" fill="none" stroke="#E7EFF0" strokeWidth="3" strokeDasharray="22 34" strokeLinecap="round" />
          {ROADS.map((d) => <path key={d} d={d} fill="none" stroke="#F6F4EC" strokeWidth="9" strokeLinecap="round" />)}
          <Tree x={52} y={214} /><Tree x={82} y={226} s={0.8} /><Tree x={318} y={110} s={0.9} /><Tree x={468} y={132} /><Tree x={498} y={142} s={0.75} />
          <Tree x={620} y={318} s={1.2} /><Tree x={640} y={372} /><Tree x={236} y={352} s={1.1} /><Tree x={424} y={358} s={0.9} /><Tree x={640} y={150} s={0.8} />
          <House x={86} y={252} /><House x={150} y={246} roof="#1E7A46" /><House x={196} y={112} /><House x={256} y={104} roof="#1E7A46" /><House x={530} y={164} roof="#1E7A46" /><House x={594} y={162} />
          <House x={486} y={318} /><House x={552} y={316} roof="#1E7A46" />
          <House x={318} y={206} /><House x={402} y={204} roof="#1E7A46" /><House x={316} y={262} roof="#1E7A46" /><House x={420} y={258} />
          <path d="M351 208 V176 H366 V208 Z" fill="#F6F4EC" /><path d="M347 177 L358.500 146 L370 177 Z" fill="#12372A" />
          {AROUND.map(({ name, x, y, labelY }) => (
            <g key={name}>
              <circle cx={x} cy={y} r="9" fill="#12372A" /><circle cx={x} cy={y} r="4" fill="#D8F26E" />
              <text x={x} y={labelY} textAnchor="middle" className="area-label">{name}</text>
            </g>
          ))}
          <circle cx={HOME.x} cy={HOME.y} r="13" fill="#12372A" /><circle cx={HOME.x} cy={HOME.y} r="6" fill="#D8F26E" />
          <text x={300} y={306} textAnchor="middle" className="area-label area-label-main">Cluj-Napoca</text>
          <g className="area-van" style={{ offsetPath: `path('${TRIP}')` }}>
            <ellipse cy="3" rx="24" ry="4" fill="#12372A" opacity=".18" />
            <path d="M-23 -3 V-24 Q-23 -28 -19 -28 H7 L18 -17 H21 Q24 -17 24 -13 V-3 Z" fill="#1E7A46" />
            <path d="M6 -24 L14 -16 H6 Z" fill="#CFDDE0" />
            <path d="M-13 -11 Q-16 -21 -4 -21 Q-3 -9 -13 -11 Z" fill="#D8F26E" />
            <circle cx="-12" cy="-2" r="5.500" fill="#12372A" /><circle cx="13" cy="-2" r="5.500" fill="#12372A" /><circle cx="-12" cy="-2" r="2" fill="#F6F4EC" /><circle cx="13" cy="-2" r="2" fill="#F6F4EC" />
          </g>
        </svg>
      </div>
    </section>
  );
}
