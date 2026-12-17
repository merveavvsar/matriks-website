import { Line, type Pt } from "@/components/kurumsal/blueprint-kit";
import { Bars, IC, ICON, IconTag, IGX, IGY, IllustrationFrame, Panel } from "@/components/kurumsal/illustration-kit";

// Kurum markalı uygulamalar sayfasında "Mobil SDK Çözümleri" bölümünün yatay illüstrasyonu (kullanıcı isteği,
// 2026-12-09; İçerik yönetim sistemi görseliyle aynı dil, illustration-kit). Konsept (eski sitedeki metinden): Mobil SDK,
// Matriks Analist veri yayını servislerine entegrasyonu kolaylaştıran bir backend hizmeti; mobil borsa uygulamasının
// ihtiyaç duyduğu modülleri sağlar. Solda veri yayını kartı (Matriks Analist), ortada katmanlı kod kütüphanesi penceresi
// (Mobil SDK; yanıp sönen imleçli metinsiz kod satırları), sağında SDK ile sağlanan içeriklerden dört modül ve bunların
// birleştiği telefon (mum grafiği ve piyasa listesi). Etiketler eski sitedeki adlar (cümle düzeninde).

const SRC = { x: 80, y: 92, w: 146, h: 108 };
const SDK = { x: 300, y: 84, w: 168, h: 152 };
const HEAD = 22;
const SPLIT_X = 504;
const MOD = { x: 540, w: 136, h: 24 };
const MODULES = [
  { label: "Derinlik", d: ICON.depth },
  { label: "Emir defteri", d: ICON.list },
  { label: "Haberler", d: ICON.news },
  { label: "Takas analizi", d: ICON.pie },
];
const MOD_Y = [84, 124, 164, 204];
const MERGE_X = 700;
const PHONE = { x: 724, y: 60, w: 88, h: 200 };
const HUB_Y = 160;
const SRC_Y = SRC.y + 48;

const BROADCAST = "M4.5 9.5a10.5 10.5 0 0 1 15 0M7.5 12.5a6.3 6.3 0 0 1 9 0M12 15v6M10.5 15.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0";

// Kod satırları: girinti ve genişlik; vurgulu satır mavi
const CODE: { indent: number; w: number; tone: string }[] = [
  { indent: 0, w: 64, tone: IC.mid },
  { indent: 12, w: 80, tone: IC.strong },
  { indent: 12, w: 52, tone: IC.mid },
  { indent: 24, w: 70, tone: IC.soft },
  { indent: 24, w: 46, tone: IC.mid },
  { indent: 12, w: 36, tone: IC.mid },
];

// Telefondaki mum grafiği: [açılış, kapanış, en yüksek, en düşük] (0 alt, 1 üst)
const CANDLES = [
  [0.3, 0.5, 0.58, 0.22],
  [0.5, 0.42, 0.6, 0.36],
  [0.42, 0.62, 0.7, 0.38],
  [0.62, 0.55, 0.72, 0.5],
  [0.55, 0.74, 0.82, 0.5],
  [0.74, 0.66, 0.8, 0.6],
  [0.66, 0.86, 0.94, 0.62],
  [0.86, 0.8, 0.96, 0.74],
];

function Phone() {
  const { x, y, w, h } = PHONE;
  const chart = { x: x + 10, y: y + 30, w: w - 20, h: 56 };
  const cw = chart.w / CANDLES.length;
  const py = (v: number) => chart.y + chart.h * (1 - v);
  return (
    <g>
      <Panel x={x} y={y} w={w} h={h} rx={10} />
      <rect x={x + w / 2 - 11} y={y + 7} width={22} height={3} rx={1.5} className={IC.soft} />
      <rect x={x + 10} y={y + 18} width={34} height={4} className={IC.mid} />
      {CANDLES.map(([o, c, hi, lo], i) => {
        const cx = chart.x + i * cw + cw / 2;
        const up = c > o;
        return (
          <g key={i} className={up ? IC.strong : IC.mid}>
            <rect x={cx - 0.5} y={py(hi)} width={1} height={py(lo) - py(hi)} />
            <rect x={cx - 2.5} y={py(Math.max(o, c))} width={5} height={Math.max(2, Math.abs(py(o) - py(c)))} />
          </g>
        );
      })}
      <path d={`M${chart.x} ${chart.y + chart.h + 0.5}H${chart.x + chart.w}`} strokeWidth={1} className={IC.frame} />
      {/* Piyasa listesi */}
      {[0, 1, 2, 3].map((i) => {
        const ry = y + 104 + i * 20;
        return (
          <g key={i}>
            <rect x={x + 10} y={ry} width={10} height={10} className={IC.soft} />
            <rect x={x + 26} y={ry + 1} width={[26, 20, 30, 22][i]} height={3} className={IC.mid} />
            <rect x={x + 26} y={ry + 7} width={14} height={2.5} className={IC.soft} />
            <rect x={x + w - 28} y={ry + 2} width={18} height={6} className={i % 2 ? IC.mid : IC.strong} />
          </g>
        );
      })}
      {/* Alt sekme çubuğu */}
      <path d={`M${x} ${y + h - 22.5}H${x + w}`} strokeWidth={1} className={IC.frame} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 14 + i * 18} y={y + h - 14} width={6} height={6} className={i === 0 ? IC.strong : IC.soft} />
      ))}
    </g>
  );
}

export function SdkIllustration() {
  const fan = (yc: number): Pt[] => [
    [SDK.x + SDK.w, HUB_Y],
    [SPLIT_X, HUB_Y],
    [SPLIT_X, yc],
    [MOD.x, yc],
  ];
  const merge = (yc: number): Pt[] => [
    [MOD.x + MOD.w, yc],
    [MERGE_X, yc],
    [MERGE_X, HUB_Y],
    [PHONE.x, HUB_Y],
  ];
  return (
    <IllustrationFrame label="Mobil SDK: Matriks Analist veri yayınından gelen veri, kod kütüphanesi üzerinden derinlik, emir defteri, haberler ve takas analizi gibi modüllerle mobil borsa uygulamasına ulaşır">
      {/* Kılavuz çizgilere yaslanan dolgu blokları */}
      <rect x={IGX[0] - 36} y={IGY[0] - 36} width={36} height={36} className={IC.block} />
      <rect x={IGX[1] - 40} y={IGY[1]} width={40} height={40} className={IC.block} />

      {/* Hatlar: veri yayını → SDK; SDK → modüller → telefon */}
      <Line points={[[SRC.x + SRC.w, SRC_Y], [SDK.x, SRC_Y]]} tone="accent" dashed flow />
      {MOD_Y.map((y, i) => (
        <Line key={`f${i}`} points={fan(y + MOD.h / 2)} flow delay={0.4 + i * 0.3} />
      ))}
      {MOD_Y.map((y, i) => (
        <Line key={`m${i}`} points={merge(y + MOD.h / 2)} />
      ))}
      <Line points={[[MERGE_X, HUB_Y], [PHONE.x, HUB_Y]]} tone="accent" flow delay={1.6} />

      {/* Veri yayını kartı ve Matriks Analist etiketi */}
      <g>
        <Panel {...SRC} />
        <rect x={SRC.x + 1} y={SRC.y + 1} width={SRC.w - 2} height={HEAD - 1} className="fill-sky-6/60" />
        <path d={`M${SRC.x} ${SRC.y + HEAD + 0.5}H${SRC.x + SRC.w}`} strokeWidth={1} className={IC.frame} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={SRC.x + 12 + i * 10} cy={SRC.y + HEAD / 2} r={3} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
        ))}
        {[56, 40, 64, 48, 34].map((w, i) => (
          <g key={i}>
            <rect x={SRC.x + 12} y={SRC.y + 32 + i * 14} width={6} height={6} className={i === 1 ? IC.strong : IC.pixel} />
            <rect x={SRC.x + 24} y={SRC.y + 33 + i * 14} width={w} height={4} className={i === 1 ? IC.strong : IC.mid} />
            <rect x={SRC.x + SRC.w - 34} y={SRC.y + 33 + i * 14} width={22} height={4} className={IC.soft} />
          </g>
        ))}
        <IconTag x={SRC.x} y={SRC.y + SRC.h} label="Matriks Analist" d={BROADCAST} w={SRC.w} />
      </g>

      {/* Mobil SDK: arkada iki katman, önde kod penceresi */}
      <g>
        <Panel x={SDK.x + 24} y={SDK.y - 16} w={SDK.w} h={SDK.h} className={`fill-sky-6/50 ${IC.frame}`} />
        <Panel x={SDK.x + 12} y={SDK.y - 8} w={SDK.w} h={SDK.h} className={`fill-sky-6 ${IC.frame}`} />
        <Panel {...SDK} />
        <rect x={SDK.x + 1} y={SDK.y + 1} width={SDK.w - 2} height={HEAD - 1} className="fill-sky-6/60" />
        <path d={`M${SDK.x} ${SDK.y + HEAD + 0.5}H${SDK.x + SDK.w}`} strokeWidth={1} className={IC.frame} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={SDK.x + 12 + i * 10} cy={SDK.y + HEAD / 2} r={3} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
        ))}
        <rect x={SDK.x + 48.5} y={SDK.y + 6.5} width={64} height={9} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
        {/* Satır numaraları ve kod */}
        {CODE.map((l, i) => (
          <g key={i}>
            <rect x={SDK.x + 12} y={SDK.y + 36 + i * 15} width={6} height={4} className={IC.soft} />
            <rect x={SDK.x + 28 + l.indent} y={SDK.y + 36 + i * 15} width={l.w} height={4} className={l.tone} />
          </g>
        ))}
        <rect x={SDK.x + 28 + 12 + 36 + 4} y={SDK.y + 33 + 5 * 15} width={1.5} height={10} className={IC.dark}>
          <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.5;0.5;1" dur="1.1s" repeatCount="indefinite" />
        </rect>
        <IconTag x={SDK.x + 12} y={SDK.y + SDK.h - 12} label="Mobil SDK" d={ICON.code} />
      </g>

      {/* SDK ile sağlanan içeriklerden dört modül */}
      {MODULES.map((m, i) => (
        <IconTag key={m.label} x={MOD.x} y={MOD_Y[i]} label={m.label} d={m.d} w={MOD.w} />
      ))}

      <Phone />
    </IllustrationFrame>
  );
}
