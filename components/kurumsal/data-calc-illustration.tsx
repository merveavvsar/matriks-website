import { Line } from "@/components/kurumsal/blueprint-kit";
import { Bars, GlyphSquare, IC, IconTag, IGX, IGY, IllustrationFrame, Panel } from "@/components/kurumsal/illustration-kit";

// Veri hesaplama ve yayınlama hizmetleri sayfasının tanım bölümündeki yatay illüstrasyon (kullanıcı isteği, 2026-12-09;
// önceki: kullanıcının verdiği veri-yayin-gorsel.webp). İçerik yönetim sistemi, Mobil SDK ve Ürün geliştirme görselleriyle
// aynı dil (illustration-kit), koyu temada. Konsept (eski sitedeki metinden: ham verilerden türetilmiş verileri hesaplayıp
// istenen formatlarda hazırlama ve ulaştırma): solda enstrüman gruplarından gelen ham veri (Döviz, Emtia, Hisse senedi,
// VİOP), ortada hesaplama penceresi (portföydeki enstrümanlar Σ ile tek değere iner; altında periyodik hesaplanan
// değerler), sağda yayın: endeks grafiği ve istenen dosya formatlarında raporlar.

const SRC = { x: 72, y: 84, w: 160, h: 128 };
const CALC = { x: 304, y: 72, w: 224, h: 168 };
const OUT = { x: 584, w: 160, h: 84 };
const CHART_Y = 64;
const FILES_Y = 164;
const HEAD = 22;

const SIGMA = "M17 5H7l6 7-6 7h10";
const WAVE = "M3 12h3l3-7 4 14 3-7h5";
const CALC_ICON = "M5 4h14v16H5zM8 8h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2";
const BROADCAST = "M4.5 9.5a10.5 10.5 0 0 1 15 0M7.5 12.5a6.3 6.3 0 0 1 9 0M12 15v6M10.5 15.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0";

// Ham veri satırları: enstrüman grubu (eski sitedeki etiketler) ve küçük fiyat çizgisi (0 alt, 1 üst)
const FEED = [
  { label: "Döviz", spark: [0.4, 0.55, 0.45, 0.7, 0.6, 0.8], up: true },
  { label: "Emtia", spark: [0.7, 0.6, 0.65, 0.45, 0.5, 0.35], up: false },
  { label: "Hisse senedi", spark: [0.3, 0.45, 0.4, 0.6, 0.75, 0.7], up: true },
  { label: "VİOP", spark: [0.55, 0.5, 0.65, 0.6, 0.72, 0.85], up: true },
];

// Endeks grafiği (0 alt, 1 üst)
const INDEX = [0.2, 0.28, 0.24, 0.36, 0.32, 0.44, 0.5, 0.46, 0.58, 0.55, 0.68, 0.64, 0.76, 0.82];
// Periyodik hesaplanan değerler
const HIST = [10, 14, 12, 18, 16, 22, 20, 26, 24, 30, 27, 33, 31, 36];

function WindowHead({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <>
      <rect x={x + 1} y={y + 1} width={w - 2} height={HEAD - 1} className={IC.tint} />
      <path d={`M${x} ${y + HEAD + 0.5}H${x + w}`} strokeWidth={1} className={IC.frame} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 12 + i * 10} cy={y + HEAD / 2} r={3} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
      ))}
    </>
  );
}

function spark(x: number, y: number, w: number, h: number, v: number[]) {
  return v.map((p, i) => `${i ? "L" : "M"}${x + (i * w) / (v.length - 1)} ${y + h * (1 - p)}`).join("");
}

export function DataCalcIllustration() {
  const sig = { x: CALC.x + 108, y: CALC.y + 50, s: 32 };
  const sigC = { x: sig.x + sig.s / 2, y: sig.y + sig.s / 2 };
  const val = { x: CALC.x + 156, y: CALC.y + 50, w: 56, h: 32 };
  const chart = { x: OUT.x + 12, y: CHART_Y + 28, w: OUT.w - 24, h: 44 };
  const idx = spark(chart.x, chart.y, chart.w, chart.h, INDEX);
  const last = { x: chart.x + chart.w, y: chart.y + chart.h * (1 - INDEX[INDEX.length - 1]) };
  return (
    <IllustrationFrame label="Veri hesaplama ve yayınlama: döviz, emtia, hisse senedi ve VİOP gibi enstrümanların ham verileri hesaplanır; türetilen endeks değerleri ve raporlar istenen formatlarda yayınlanır">
      {/* Kılavuz çizgilere yaslanan dolgu blokları */}
      <rect x={IGX[0] - 36} y={IGY[0] - 32} width={36} height={32} className={IC.block} />
      <rect x={IGX[1]} y={IGY[1]} width={40} height={36} className={IC.block} />

      {/* Ham veri → hesaplama → yayın */}
      <Line points={[[SRC.x + SRC.w, 140], [CALC.x, 140]]} tone="accent" dashed flow />
      <Line points={[[CALC.x + CALC.w, CHART_Y + 42], [OUT.x, CHART_Y + 42]]} tone="accent" flow delay={0.9} />
      <Line points={[[CALC.x + CALC.w, FILES_Y + 42], [OUT.x, FILES_Y + 42]]} tone="accent" flow delay={1.4} />

      {/* Ham veri */}
      <g>
        <Panel {...SRC} />
        <WindowHead {...SRC} />
        {FEED.map((f, i) => {
          const ry = SRC.y + HEAD + 12 + i * 23;
          return (
            <g key={f.label}>
              <text x={SRC.x + 12} y={ry + 10} fontSize={10} className={`font-mono ${IC.label}`}>
                {f.label}
              </text>
              <path
                d={spark(SRC.x + 94, ry + 1, 40, 12, f.spark)}
                fill="none"
                strokeWidth={1.25}
                strokeLinejoin="round"
                className={f.up ? "stroke-blue-500" : "stroke-sky-4/70 in-data-[theme=inverse]:stroke-sky-4"}
              />
              <rect x={SRC.x + 142} y={ry + 4} width={6} height={6} className={f.up ? IC.strong : IC.mid} />
              {i < FEED.length - 1 && <path d={`M${SRC.x + 10} ${ry + 17.5}H${SRC.x + SRC.w - 10}`} strokeWidth={1} className={IC.frame} opacity={0.4} />}
            </g>
          );
        })}
        <IconTag x={SRC.x} y={SRC.y + SRC.h} label="Ham veri" d={WAVE} w={SRC.w} />
      </g>

      {/* Hesaplama */}
      <g>
        <Panel {...CALC} />
        <WindowHead {...CALC} />
        <rect x={CALC.x + 48.5} y={CALC.y + 6.5} width={72} height={9} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
        {/* Portföydeki enstrümanlar → Σ */}
        {[0, 1, 2, 3, 4].map((i) => {
          const ry = CALC.y + HEAD + 14 + i * 14;
          const end = CALC.x + 14 + 18 + [40, 30, 46, 26, 36][i];
          return (
            <g key={i}>
              <path
                d={`M${end + 4} ${ry + 3}C${sig.x - 14} ${ry + 3} ${sig.x - 18} ${sigC.y} ${sig.x} ${sigC.y}`}
                fill="none"
                strokeWidth={1}
                className="stroke-sky-4/50 in-data-[theme=inverse]:stroke-sky-5"
              />
              <rect x={CALC.x + 14} y={ry} width={6} height={6} className={i === 2 ? IC.strong : IC.pixel} />
              <rect x={CALC.x + 26} y={ry + 1} width={end - CALC.x - 26} height={4} className={i === 2 ? IC.strong : IC.mid} />
            </g>
          );
        })}
        <GlyphSquare x={sig.x} y={sig.y} size={sig.s} d={SIGMA} stroke={1.8} />
        <path d={`M${sig.x + sig.s} ${sigC.y + 0.5}H${val.x}`} strokeWidth={1} className="stroke-blue-500" />
        {/* Hesaplanan değer */}
        <Panel x={val.x} y={val.y} w={val.w} h={val.h} className={`${IC.white} stroke-blue-500`} />
        <rect x={val.x + 8} y={val.y + 9} width={30} height={6} className={IC.strong} />
        <rect x={val.x + 8} y={val.y + 20} width={18} height={3} className={IC.mid} />
        <path d={`M${val.x + 44} ${val.y + 16}l4-5 4 5Z`} className={IC.strong} />
        {/* Periyodik hesaplanan değerler */}
        <path d={`M${CALC.x + 14} ${CALC.y + 144.5}H${CALC.x + CALC.w - 14}`} strokeWidth={1} className={IC.frame} />
        {HIST.map((h, i) => (
          <rect key={i} x={CALC.x + 16 + i * 14} y={CALC.y + 144 - h} width={8} height={h} className={i === HIST.length - 1 ? IC.strong : IC.mid}>
            {i === HIST.length - 1 && <animate attributeName="opacity" values="1;0.4;1" dur="1.8s" repeatCount="indefinite" />}
          </rect>
        ))}
        <IconTag x={CALC.x + 12} y={CALC.y + CALC.h - 12} label="Hesaplama" d={CALC_ICON} />
      </g>

      {/* Yayın: endeks grafiği */}
      <g>
        <Panel x={OUT.x} y={CHART_Y} w={OUT.w} h={OUT.h} />
        <rect x={OUT.x + 12} y={CHART_Y + 10} width={40} height={4} className={IC.mid} />
        <rect x={OUT.x + OUT.w - 46} y={CHART_Y + 8} width={34} height={8} className={IC.strong} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${chart.x} ${chart.y + 0.5 + (i * chart.h) / 2}H${chart.x + chart.w}`} strokeWidth={1} className={IC.frame} opacity={0.35} />
        ))}
        <path d={`${idx}L${chart.x + chart.w} ${chart.y + chart.h}L${chart.x} ${chart.y + chart.h}Z`} className={IC.soft} />
        <path d={idx} fill="none" strokeWidth={1.5} strokeLinejoin="round" className="stroke-blue-500" />
        <circle cx={last.x} cy={last.y} r={3} className={IC.dark}>
          <animate attributeName="opacity" values="1;0.3;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Yayın: istenen dosya formatlarında raporlar */}
      <g>
        <Panel x={OUT.x} y={FILES_Y} w={OUT.w} h={OUT.h} />
        {[0, 1, 2].map((i) => {
          const fx = OUT.x + 16 + i * 46;
          const fy = FILES_Y + 14;
          return (
            <g key={i}>
              <path
                d={`M${fx + 0.5} ${fy + 0.5}H${fx + 26.5}L${fx + 35.5} ${fy + 9.5}V${fy + 55.5}H${fx + 0.5}Z`}
                strokeWidth={1}
                className={`${IC.white} ${IC.frame}`}
              />
              <path d={`M${fx + 26.5} ${fy + 0.5}V${fy + 9.5}H${fx + 35.5}`} fill="none" strokeWidth={1} className={IC.frame} />
              <Bars x={fx + 6} y={fy + 16} widths={[22, 16, 20]} gap={6} h={2.5} tone={IC.mid} />
              <rect x={fx + 6} y={fy + 40} width={20} height={9} className={[IC.strong, IC.pixel, IC.mid][i]} />
            </g>
          );
        })}
        <IconTag x={OUT.x} y={FILES_Y + OUT.h} label="Yayın" d={BROADCAST} />
      </g>
    </IllustrationFrame>
  );
}
