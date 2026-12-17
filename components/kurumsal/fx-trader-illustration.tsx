import { Line } from "@/components/kurumsal/blueprint-kit";
import { Bars, IC, IconTag, IGX, IGY, IllustrationFrame, Panel } from "@/components/kurumsal/illustration-kit";

// FX Trader sayfasının tanım bölümündeki yatay illüstrasyon (kullanıcı isteği, 2026-12-09; önceki: kullanıcının verdiği
// fx-trader-gorsel.webp). İçerik yönetim sistemi, Mobil SDK, Ürün geliştirme ve Veri hesaplama görselleriyle aynı dil
// (illustration-kit), koyu temada. Konsept (eski sitedeki metinden: likidite sağlayıcı firmalarla entegrasyonlardan
// müşterilerin kullandığı işlem platformlarına uçtan uca FX emir ve risk yönetim sistemi): solda alış/satış fiyatı veren
// likidite sağlayıcılar, ortada emir penceresi (Döviz, Emtia, Kıymetli maden sekmeleri; satış/alış; kaldıraç ve teminat),
// sağda işlem platformları: web penceresi, masaüstü ekranında anlık kar/zarar, mobil uygulama.

const LP = { x: 64, w: 168, h: 40, ys: [76, 124, 172] };
const CEN = { x: 304, y: 64, w: 240, h: 192 };
const WEB = { x: 620, y: 44, w: 196, h: 112 };
const DESK = { x: 596, y: 76, w: 196, h: 124 };
const PH = { x: 764, y: 116, w: 76, h: 144 };
const HEAD = 22;
const MID_Y = 144;

const WAVE = "M3 17l5-6 4 4 8-9M15 6h5v5";
const SLIDERS = "M4 7h10M18 7h2M4 17h4M12 17h8M16 4.5v5M10 14.5v5";
const LAYERS = "M3 6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM8 20h8M12 16v4";

// Anlık kar/zarar eğrisi (0 alt, 1 üst)
const PNL = [0.3, 0.36, 0.32, 0.44, 0.4, 0.52, 0.48, 0.6, 0.56, 0.68, 0.64, 0.78];
// Mobilde kar/zarar çubukları (pozitif yukarı)
const PH_BARS = [6, -4, 9, 5, -7, 11, 8];

function WindowHead({ x, y, w, head: h = HEAD }: { x: number; y: number; w: number; head?: number }) {
  return (
    <>
      <rect x={x + 1} y={y + 1} width={w - 2} height={h - 1} className={IC.tint} />
      <path d={`M${x} ${y + h + 0.5}H${x + w}`} strokeWidth={1} className={IC.frame} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 12 + i * 10} cy={y + h / 2} r={3} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
      ))}
    </>
  );
}

function spark(x: number, y: number, w: number, h: number, v: number[]) {
  return v.map((p, i) => `${i ? "L" : "M"}${x + (i * w) / (v.length - 1)} ${y + h * (1 - p)}`).join("");
}

export function FxTraderIllustration() {
  // Emir penceresi
  const tabs = [
    { label: "Döviz", active: true },
    { label: "Emtia" },
    { label: "Kıymetli maden" },
  ];
  let tx = CEN.x + 12;
  const tabRects = tabs.map((t) => {
    const w = Math.round(t.label.length * 5.44 + 16);
    const r = { ...t, x: tx, w };
    tx += w + 6;
    return r;
  });
  const btnW = (CEN.w - 24 - 8) / 2;
  const btnY = CEN.y + 62;
  const lev = { x: CEN.x + 12, y: CEN.y + 132, w: CEN.w - 24, at: 0.6 };
  const seg = { x: CEN.x + 12, y: CEN.y + 158, n: 12, gap: 3 };
  const segW = (CEN.w - 24 - (seg.n - 1) * seg.gap) / seg.n;

  // Masaüstü: kar/zarar grafiği
  const chart = { x: DESK.x + 12, y: DESK.y + 34, w: 104, h: 52 };
  const pnl = spark(chart.x, chart.y, chart.w, chart.h, PNL);
  const last = { x: chart.x + chart.w, y: chart.y + chart.h * (1 - PNL[PNL.length - 1]) };

  return (
    <IllustrationFrame label="FX Trader: likidite sağlayıcı firmalardan gelen fiyatlarla döviz, emtia ve kıymetli madenlerde kaldıraçlı emirler, teminat ve risk yönetiminden geçerek web, masaüstü ve mobil işlem platformlarına ulaşır; kar/zarar anlık izlenir">
      {/* Kılavuz çizgilere yaslanan dolgu blokları */}
      <rect x={IGX[0] - 36} y={IGY[0] - 32} width={36} height={32} className={IC.block} />
      <rect x={IGX[1]} y={IGY[1]} width={40} height={36} className={IC.block} />

      {/* Likidite sağlayıcılar → emir penceresi → işlem platformları */}
      {LP.ys.map((y, i) => (
        <Line
          key={y}
          points={[
            [LP.x + LP.w, y + LP.h / 2],
            [268, y + LP.h / 2],
            [268, MID_Y],
            [CEN.x, MID_Y],
          ]}
          tone="accent"
          dashed={i !== 1}
          flow={i === 1 ? "both" : undefined}
        />
      ))}
      <Line points={[[CEN.x + CEN.w, MID_Y], [DESK.x, MID_Y]]} tone="accent" flow="both" delay={0.6} />

      {/* Likidite sağlayıcılar: alış / satış fiyatları */}
      <g>
        {LP.ys.map((y, i) => (
          <g key={y}>
            <Panel x={LP.x} y={y} w={LP.w} h={LP.h} />
            <rect x={LP.x + 10.5} y={y + 10.5} width={19} height={19} strokeWidth={1} className={`${IC.tint} ${IC.frame}`} />
            <rect x={LP.x + 16} y={y + 16} width={8} height={8} className={i === 1 ? IC.strong : IC.mid} />
            <Bars x={LP.x + 38} y={y + 13} widths={[[44, 36, 40][i], [26, 32, 22][i]]} gap={9} h={4} tone={IC.mid} />
            <rect x={LP.x + 98.5} y={y + 12.5} width={28} height={15} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
            <rect x={LP.x + 104} y={y + 18} width={17} height={4} className={IC.mid} />
            <rect x={LP.x + 130} y={y + 12} width={28} height={16} className={IC.strong} />
            <rect x={LP.x + 135.5} y={y + 18} width={17} height={4} className="fill-(--color-white)">
              {i === 1 && <animate attributeName="opacity" values="1;0.35;1" dur="2.2s" repeatCount="indefinite" />}
            </rect>
          </g>
        ))}
        <IconTag x={LP.x} y={220} label="Likidite sağlayıcı" d={WAVE} w={LP.w} />
      </g>

      {/* Emir penceresi */}
      <g>
        <Panel {...CEN} />
        <WindowHead x={CEN.x} y={CEN.y} w={CEN.w} />
        <rect x={CEN.x + 52.5} y={CEN.y + 6.5} width={80} height={9} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
        {/* Varlık sekmeleri (eski sitedeki terimler) */}
        {tabRects.map((t) => (
          <g key={t.label}>
            <rect
              x={t.x + 0.5}
              y={CEN.y + 32.5}
              width={t.w - 1}
              height={17}
              strokeWidth={1}
              className={t.active ? "fill-blue-500/15 stroke-blue-500" : `${IC.white} ${IC.frame}`}
            />
            <text x={t.x + t.w / 2} y={CEN.y + 44.5} textAnchor="middle" fontSize={9} className={`font-mono ${IC.label}`}>
              {t.label}
            </text>
          </g>
        ))}
        {/* Satış / alış */}
        <Panel x={CEN.x + 12} y={btnY} w={btnW} h={40} />
        <rect x={CEN.x + 22} y={btnY + 10} width={22} height={3} className={IC.mid} />
        <rect x={CEN.x + 22} y={btnY + 20} width={48} height={9} className={IC.mid} />
        <rect x={CEN.x + 20 + btnW} y={btnY} width={btnW} height={40} className={IC.strong} />
        <rect x={CEN.x + 30 + btnW} y={btnY + 10} width={22} height={3} className="fill-(--color-white)" opacity={0.6} />
        <rect x={CEN.x + 30 + btnW} y={btnY + 20} width={48} height={9} className="fill-(--color-white)" />
        <path d={`M${CEN.x + 8 + btnW * 2} ${btnY + 28}l5-6 5 6Z`} className="fill-(--color-white)" />
        {/* Kaldıraç */}
        <text x={lev.x} y={lev.y - 8} fontSize={9} className={`font-mono ${IC.label}`}>
          Kaldıraç
        </text>
        <rect x={lev.x + lev.w - 26} y={lev.y - 15} width={26} height={8} className={IC.strong} />
        <rect x={lev.x} y={lev.y} width={lev.w} height={3} className={IC.soft} />
        <rect x={lev.x} y={lev.y} width={lev.w * lev.at} height={3} className={IC.strong} />
        {[0, 0.25, 0.5, 0.75, 1].map((p) => (
          <rect key={p} x={lev.x + lev.w * p - (p === 1 ? 1 : p === 0 ? 0 : 0.5)} y={lev.y + 7} width={1} height={4} className={IC.mid} />
        ))}
        <circle cx={lev.x + lev.w * lev.at} cy={lev.y + 1.5} r={5.5} strokeWidth={1.5} className={`${IC.white} stroke-blue-500`} />
        {/* Teminat */}
        <text x={seg.x} y={seg.y - 8} fontSize={9} className={`font-mono ${IC.label}`}>
          Teminat
        </text>
        {Array.from({ length: seg.n }, (_, i) => (
          <rect key={i} x={seg.x + i * (segW + seg.gap)} y={seg.y} width={segW} height={8} className={i < 6 ? IC.strong : i === 6 ? IC.pixel : IC.soft}>
            {i === 6 && <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />}
          </rect>
        ))}
        <IconTag x={CEN.x + 12} y={CEN.y + CEN.h - 12} label="Emir ve risk yönetimi" d={SLIDERS} />
      </g>

      {/* İşlem platformları: web penceresi (arkada) */}
      <g>
        <Panel {...WEB} />
        <WindowHead x={WEB.x} y={WEB.y} w={WEB.w} head={18} />
        <rect x={WEB.x + 48.5} y={WEB.y + 4.5} width={96} height={9} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
        <Bars x={WEB.x + 140} y={WEB.y + 26} widths={[40, 32]} gap={8} h={3} tone={IC.soft} />
      </g>

      {/* Masaüstü: anlık kar/zarar */}
      <g>
        <Panel {...DESK} />
        <WindowHead x={DESK.x} y={DESK.y} w={DESK.w} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${chart.x} ${chart.y + 0.5 + (i * chart.h) / 2}H${chart.x + chart.w}`} strokeWidth={1} className={IC.frame} opacity={0.35} />
        ))}
        <path d={`${pnl}L${chart.x + chart.w} ${chart.y + chart.h}L${chart.x} ${chart.y + chart.h}Z`} className={IC.soft} />
        <path d={pnl} fill="none" strokeWidth={1.5} strokeLinejoin="round" className="stroke-blue-500" />
        <circle cx={last.x} cy={last.y} r={3} className={IC.dark}>
          <animate attributeName="opacity" values="1;0.3;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
        {/* Pozisyonlar */}
        {[0, 1, 2, 3].map((i) => {
          const ry = DESK.y + 34 + i * 14;
          return (
            <g key={i}>
              <rect x={DESK.x + 130} y={ry} width={[22, 18, 24, 16][i]} height={4} className={IC.mid} />
              <rect x={DESK.x + 168} y={ry} width={[16, 12, 18, 10][i]} height={4} className={i === 1 ? IC.pixel : IC.strong} />
            </g>
          );
        })}
        <rect x={DESK.x + 12} y={DESK.y + 98} width={DESK.w - 24} height={14} className={IC.tint} />
        <rect x={DESK.x + 18} y={DESK.y + 103} width={40} height={4} className={IC.mid} />
        <rect x={DESK.x + DESK.w - 50} y={DESK.y + 102} width={32} height={6} className={IC.strong} />
        {/* Ayak */}
        <path d={`M${DESK.x + 90} ${DESK.y + DESK.h}v12M${DESK.x + 106} ${DESK.y + DESK.h}v12`} strokeWidth={1} className={IC.frame} />
        <Panel x={DESK.x + 70} y={DESK.y + DESK.h + 12} w={56} h={6} />
      </g>

      {/* Mobil */}
      <g>
        <Panel {...PH} rx={10} />
        <rect x={PH.x + PH.w / 2 - 10} y={PH.y + 8} width={20} height={4} rx={2} className={IC.soft} />
        <rect x={PH.x + 10} y={PH.y + 22} width={28} height={3} className={IC.mid} />
        <rect x={PH.x + 10} y={PH.y + 30} width={40} height={9} className={IC.strong} />
        <path d={`M${PH.x + 56} ${PH.y + 38}l4-5 4 5Z`} className={IC.strong} />
        <path d={`M${PH.x + 10} ${PH.y + 78.5}H${PH.x + PH.w - 10}`} strokeWidth={1} className={IC.frame} opacity={0.5} />
        {PH_BARS.map((v, i) => (
          <rect
            key={i}
            x={PH.x + 12 + i * 8}
            y={v > 0 ? PH.y + 78 - v * 2 : PH.y + 79}
            width={5}
            height={Math.abs(v) * 2}
            className={v > 0 ? (i === PH_BARS.length - 1 ? IC.strong : IC.pixel) : IC.mid}
          >
            {i === PH_BARS.length - 1 && <animate attributeName="opacity" values="1;0.4;1" dur="1.8s" repeatCount="indefinite" />}
          </rect>
        ))}
        <Bars x={PH.x + 10} y={PH.y + 104} widths={[44, 34, 50]} gap={9} h={3} tone={IC.soft} />
        <rect x={PH.x + 10} y={PH.y + PH.h - 18} width={(PH.w - 24) / 2} height={8} className={IC.mid} />
        <rect x={PH.x + 14 + (PH.w - 24) / 2} y={PH.y + PH.h - 18} width={(PH.w - 24) / 2} height={8} className={IC.strong} />
      </g>

      <IconTag x={DESK.x} y={236} label="İşlem platformları" d={LAYERS} />
    </IllustrationFrame>
  );
}
