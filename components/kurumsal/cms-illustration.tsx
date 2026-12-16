import type { ReactNode } from "react";
import { Line } from "@/components/kurumsal/blueprint-kit";
import { Bars, hash, IC as C, IGX as GX, IGY as GY, IllustrationFrame } from "@/components/kurumsal/illustration-kit";

// İçerik yönetim sistemi sayfasının tanım bölümündeki yatay illüstrasyon (kullanıcı isteği, 2026-12-09; referans:
// Browserbase'in çizgisel ürün illüstrasyonları). Konsept: ortada yönetim paneli penceresi (yan menü; model portföy
// grafiği, rapor, video ve podcast kartları), solunda içerik düzenleme kartı ve altında maker-checker onayı, sağda
// içeriğin ve push mesajların ulaştığı iki telefon. Kılavuz çizgili açık zemin, gökyüzü ve mavi tonların kombinasyonu (aşağıda C), metinsiz
// çizgiler; yalnızca eski sitedeki iki terim etiket olarak ("Maker-checker", "Push mesaj"). Video kartında sitenin
// pikselli dağ dokusu. Ortak parçalar ve renkler illustration-kit'te.

const WIN = { x: 232, y: 72, w: 368, h: 184 };
const HEAD = 24;
const SIDE = 80;
const CARD = { w: 124, h: 64 };
const CX = [WIN.x + SIDE + 12, WIN.x + SIDE + 12 + CARD.w + 16];
const CY = [WIN.y + HEAD + 12, WIN.y + HEAD + 12 + CARD.h + 10];

const PHONES = [
  { x: 664, y: 72, w: 64, h: 120 },
  { x: 752, y: 128, w: 64, h: 120 },
];
const LINK_Y = [120, 220];

// Video kartı için pikselli dağ: sırt çizgisi altındaki hücreler, derinliğe göre üç ton; kenarda seyrek
const PX = 3;
const PCOLS = Math.floor(CARD.w / PX);
const PROWS = Math.floor((CARD.h - 14) / PX);
const PIXELS: { c: number; r: number; tone: string }[] = [];
for (let c = 0; c < PCOLS; c++) {
  const t = c / PCOLS;
  const ridge = PROWS * (0.44 - 0.16 * Math.sin(t * 5.2 + 0.6) - 0.08 * Math.sin(t * 11.3 + 2) + 0.03 * Math.sin(t * 23));
  for (let r = 0; r < PROWS; r++) {
    const d = r - ridge;
    const n = hash(c, r);
    // Sırtın üstünde seyrek, sırtta kırık, altında dolu
    if (d < -1.5 || (d < 0 && n > 0.35) || (d < 1 && n > 0.8)) continue;
    const depth = Math.max(0, d) / (PROWS - ridge + 1);
    const tone = depth < 0.25 ? (n > 0.45 ? C.pixel : C.mid) : depth < 0.6 ? (n > 0.8 ? C.pixel : C.mid) : n > 0.5 ? C.mid : C.soft;
    PIXELS.push({ c, r, tone });
  }
}

const BELL = "M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20.5a2 2 0 0 0 4 0";

function Card({ x, y, children }: { x: number; y: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x + 0.5} y={y + 0.5} width={CARD.w - 1} height={CARD.h - 1} strokeWidth={1} className={`${C.white} ${C.frame}`} />
      <rect x={x + 8} y={y + 7} width={44} height={4} className={C.soft} />
      {children}
    </g>
  );
}

function Phone({ x, y, w, h, i }: { x: number; y: number; w: number; h: number; i: number }) {
  return (
    <g>
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={8} strokeWidth={1} className={`${C.white} ${C.frame}`} />
      <rect x={x + w / 2 - 9} y={y + 6} width={18} height={3} rx={1.5} className={C.soft} />
      {/* Bildirim kartı */}
      <rect x={x + 5.5} y={y + 16.5} width={w - 11} height={24} strokeWidth={1} className={`${C.white} ${C.frame}`} />
      <rect x={x + 9} y={y + 21} width={14} height={14} className={C.strong} />
      <path d={BELL} transform={`translate(${x + 10} ${y + 22}) scale(0.5)`} fill="none" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className="stroke-(--color-white)" />
      <Bars x={x + 27} y={y + 23} widths={[24, 16]} gap={7} h={3} tone={C.mid} />
      {/* Bildirim noktası: yanıp söner */}
      <circle cx={x + w - 8} cy={y + 18} r={3} className={C.dark}>
        <animate attributeName="opacity" values="1;0.25;1" dur="2.4s" begin={`${i * 1.2}s`} repeatCount="indefinite" />
      </circle>
      {/* İçerik listesi */}
      <rect x={x + 6} y={y + 48} width={w - 12} height={30} className={C.soft} />
      <Bars x={x + 6} y={y + 86} widths={[w - 12, w - 24, w - 18]} gap={9} h={4} />
    </g>
  );
}

export function CmsIllustration() {
  return (
    <IllustrationFrame label="İçerik yönetim sistemi: yönetim panelinde hazırlanan grafik, rapor, video ve podcast içerikleri maker-checker onayından geçerek push mesajlarla telefonlara ulaşır">
        {/* Kılavuz çizgilere yaslanan dolgu blokları */}
        <rect x={GX[0] - 32} y={96} width={32} height={GY[1] - 96 - 112} className={C.block} />
        <rect x={GX[1]} y={GY[1] - 60} width={40} height={60} className={C.block} />

        {/* Panel → telefonlar */}
        {LINK_Y.map((y, i) => (
          <Line
            key={y}
            points={[
              [WIN.x + WIN.w, y],
              [PHONES[i].x, y],
            ]}
            tone="accent"
            dashed
            flow
            delay={i * 0.9}
          />
        ))}

        {/* Yönetim paneli */}
        <g>
          <rect x={WIN.x + 0.5} y={WIN.y + 0.5} width={WIN.w - 1} height={WIN.h - 1} strokeWidth={1} className={`${C.white} ${C.frame}`} />
          <rect x={WIN.x + 1} y={WIN.y + 1} width={WIN.w - 2} height={HEAD - 1} className="fill-sky-6/60" />
          <path d={`M${WIN.x} ${WIN.y + HEAD + 0.5}H${WIN.x + WIN.w}`} strokeWidth={1} className={C.frame} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={WIN.x + 13 + i * 11} cy={WIN.y + HEAD / 2} r={3.5} strokeWidth={1} className={`${C.white} ${C.frame}`} />
          ))}
          <rect x={WIN.x + 56.5} y={WIN.y + 7.5} width={120} height={10} strokeWidth={1} className={`${C.white} ${C.frame}`} />
          {/* Yan menü */}
          <rect x={WIN.x + 1} y={WIN.y + HEAD + 1} width={SIDE - 1} height={WIN.h - HEAD - 2} className="fill-sky-6/50" />
          <path d={`M${WIN.x + SIDE + 0.5} ${WIN.y + HEAD}V${WIN.y + WIN.h}`} strokeWidth={1} className={C.frame} />
          <rect x={WIN.x + 6} y={WIN.y + HEAD + 26} width={SIDE - 12} height={14} className="fill-blue-100" />
          {[48, 40, 52, 36, 44, 30].map((w, i) => (
            <rect key={i} x={WIN.x + 12} y={WIN.y + HEAD + 15 + i * 16} width={w} height={4} className={i === 1 ? C.strong : C.mid} />
          ))}

          {/* Model portföy grafiği */}
          <Card x={CX[0]} y={CY[0]}>
            {[14, 22, 18, 30, 26, 38].map((h, i) => (
              <rect key={i} x={CX[0] + 12 + i * 17} y={CY[0] + CARD.h - 8 - h} width={9} height={h} className={i === 5 ? C.strong : C.mid} />
            ))}
          </Card>
          {/* Rapor */}
          <Card x={CX[1]} y={CY[0]}>
            <Bars x={CX[1] + 8} y={CY[0] + 20} widths={[56, 64, 48, 60, 40]} gap={8} h={3} tone={C.mid} />
            <circle cx={CX[1] + 98} cy={CY[0] + 38} r={14} className={C.soft} />
            <path d={`M${CX[1] + 98} ${CY[0] + 38}V${CY[0] + 24}A14 14 0 0 1 ${CX[1] + 111.3} ${CY[0] + 42.3}Z`} className={C.strong} />
          </Card>
          {/* Video: pikselli dağ ve oynat düğmesi */}
          <Card x={CX[0]} y={CY[1]}>
            <g>
              {PIXELS.map((p, i) => (
                <rect key={i} x={CX[0] + p.c * PX + 0.5} y={CY[1] + 14 + p.r * PX} width={PX - 0.6} height={PX - 0.6} className={p.tone} />
              ))}
            </g>
            <circle cx={CX[0] + CARD.w / 2} cy={CY[1] + 36} r={11} strokeWidth={1} className={`${C.white} ${C.frame}`} />
            <path d={`M${CX[0] + CARD.w / 2 - 3} ${CY[1] + 31}l8 5-8 5Z`} className={C.dark} />
          </Card>
          {/* Podcast: ses dalgası */}
          <Card x={CX[1]} y={CY[1]}>
            {[6, 12, 20, 10, 26, 16, 30, 18, 24, 12, 20, 8, 14, 6].map((h, i) => (
              <rect key={i} x={CX[1] + 12 + i * 7.4} y={CY[1] + 38 - h / 2} width={3.4} height={h} className={i > 3 && i < 9 ? C.strong : C.mid} />
            ))}
          </Card>
          {/* İmleç */}
          <path
            d="M0 0L0 23L6 17L10.5 26L14.5 24L10 15.5L18 15.5Z"
            transform={`translate(${CX[1] + 92} ${CY[1] + 26})`}
            strokeWidth={1}
            strokeLinejoin="round"
            className="fill-blue-700 stroke-(--color-white)"
          />
        </g>

        {/* İçerik düzenleme kartı ve maker-checker onayı */}
        <g>
          <rect x={112.5} y={148.5} width={167} height={83} strokeWidth={1} className={`${C.white} ${C.frame}`} />
          <rect x={126} y={162} width={140} height={7} className={C.soft} />
          <rect x={126} y={180} width={80} height={7} className={C.mid} />
          <rect x={214} y={180} width={52} height={7} className={C.soft} />
          <rect x={126} y={196} width={140} height={7} className={C.mid} />
          <rect x={126} y={212} width={52} height={7} className={C.soft} />
          <rect x={186} y={212} width={80} height={7} className={C.soft} />
          <rect x={112.5} y={231.5} width={139} height={27} strokeWidth={1} className={`${C.white} ${C.frame}`} />
          <text x={182} y={249} textAnchor="middle" fontSize={11} className={`font-mono ${C.label}`}>
            Maker-checker
          </text>
          <rect x={252} y={231} width={28} height={28} className={C.strong} />
          <path d="M259 245.5l4.5 4.5 9-10" fill="none" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="stroke-(--color-white)" />
        </g>

        {/* Telefonlar ve push mesaj etiketi */}
        {PHONES.map((p, i) => (
          <Phone key={i} {...p} i={i} />
        ))}
        <g>
          <rect x={628} y={208} width={24} height={24} className={C.strong} />
          <path d={BELL} transform="translate(632 212) scale(0.667)" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="stroke-(--color-white)" />
          <rect x={652.5} y={208.5} width={83} height={23} strokeWidth={1} className={`${C.white} ${C.frame}`} />
          <text x={694} y={224} textAnchor="middle" fontSize={11} className={`font-mono ${C.label}`}>
            Push mesaj
          </text>
        </g>
    </IllustrationFrame>
  );
}
