import { DiagramFrame } from "@/components/kurumsal/diagram-kit";
import { BP, Box, Line, LogArt, Panel, Window, type LineProps } from "@/components/kurumsal/blueprint-kit";

// FinALGO sayfasının tanım bölümündeki şema. Eski sitedeki ekran.webp'nin içeriği aynen korunur: aynı kutular (BIST
// Pay, BIST VIOP, iki "Diğer" piyasa, iki aracı kurum, veri sağlayıcı, algoritmik işlem sunucu platformu, tüm
// cihazlardan erişim) ve aynı bağlantılar:
// - Aracı kurumlar → dört piyasa (birinci kurum kesikli, ikinci kurum düz çizgi; eski şemadaki gibi)
// - Piyasalar — veri sağlayıcı (üstten dolaşan hat, soluk)
// - Aracı kurumlar — veri sağlayıcı (soluk)
// - Platform → iki aracı kurum; veri sağlayıcı → platform; platform ↔ tüm cihazlar
// Görsel dil blueprint-kit'te (kullanıcı isteği, 2026-12-08; Matriks Analist'teki MQTT şemasıyla aynı stil): kılavuz
// çizgili panel, ince çerçeveli kutular, mono etiketler (cümle düzeninde). Piyasalar renkli kare işaretli kutular,
// platform mavi pencere kart (içinde metinsiz satırlar ve küçük fiyat çizgisi), veri sağlayıcı ve onun platforma giden
// hattı marka mavisi. Çizgi kesişimlerinde üstteki çizginin altı panel zemini rengiyle açılır.

const W = 872;
const H = 536;
const GX = [44, W - 44];
const GY = [36, H - 36];

// Piyasalar: 4 kutu × 160px, 16px ara; sağda veri sağlayıcıya inen hat için boşluk
const MX = [72, 248, 424, 600];
const MW = 160;
const MC = MX.map((x) => x + MW / 2);
const MARKETS = [
  { label: "BIST Pay", marker: "fill-lavender-400" },
  { label: "BIST VIOP", marker: "fill-orange-400" },
  { label: "Diğer", marker: "fill-blue-400" },
  { label: "Diğer", marker: "fill-red-300" },
];
const M = { y: 64, h: 40 };
const LOOP_Y = 50;
const LOOP_X = 784;
const BUS_DASHED = 132; // birinci aracı kurum → piyasalar
const BUS_SOLID = 154; // ikinci aracı kurum → piyasalar

// Aracı kurumlar ve veri sağlayıcı
const R2 = { y: 184, h: 48 };
const RW = 224;
const RX = [72, 324, 576];
const RC = RX.map((x) => x + RW / 2);
const R2B = R2.y + R2.h;
const LINK_Y = 252; // birinci aracı kurum — veri sağlayıcı (alttan)
const ELBOW_Y = 272; // platformdan çıkan hatların kırıldığı satır

// Platform ve erişim
const P = { x: 256, y: 296, w: 360, h: 104 };
const PC = P.x + P.w / 2;
const D = { w: 320, y: 432, h: 40 };

const WIRES: LineProps[] = [
  // Piyasalar — veri sağlayıcı: her piyasanın üstünden ortak hatta, sağdan veri sağlayıcıya
  ...MC.map((x): LineProps => ({ points: [[x, M.y], [x, LOOP_Y]], tone: "faint" })),
  { points: [[MC[0], LOOP_Y], [LOOP_X, LOOP_Y], [LOOP_X, R2.y]], tone: "faint" },
  // Aracı kurumlar — veri sağlayıcı
  { points: [[RX[1] + RW, R2.y + R2.h / 2], [RX[2], R2.y + R2.h / 2]], tone: "faint" },
  { points: [[RX[0] + 24, R2B], [RX[0] + 24, LINK_Y], [RX[2] + 24, LINK_Y], [RX[2] + 24, R2B]], tone: "faint" },
  // Birinci aracı kurum → piyasalar (kesikli)
  { points: [[RX[0] + 24, R2.y], [RX[0] + 24, BUS_DASHED], [MC[3] - 10, BUS_DASHED]], dashed: true },
  ...MC.map((x): LineProps => ({ points: [[x - 10, BUS_DASHED], [x - 10, M.y + M.h]], dashed: true })),
  // İkinci aracı kurum → piyasalar (düz); kesikli hattı keserken altı açılır
  { points: [[RC[1], R2.y], [RC[1], BUS_SOLID]] },
  { points: [[MC[0] + 10, BUS_SOLID], [MC[3] + 10, BUS_SOLID]] },
  ...MC.map((x, i): LineProps => ({ points: [[x + 10, BUS_SOLID], [x + 10, M.y + M.h]], halo: true, flow: true, delay: 0.5 * i })),
  // Platform → aracı kurumlar
  { points: [[P.x + 60, P.y], [P.x + 60, ELBOW_Y], [RC[0], ELBOW_Y], [RC[0], R2B]], halo: true, flow: true, delay: 0.3 },
  { points: [[PC, P.y], [PC, R2B]], halo: true, flow: true, delay: 1.1 },
  // Veri sağlayıcı → platform
  { points: [[RC[2] + 32, R2B], [RC[2] + 32, ELBOW_Y], [P.x + P.w - 60, ELBOW_Y], [P.x + P.w - 60, P.y]], tone: "accent", flow: true },
  // Platform ↔ tüm cihazlar
  { points: [[PC, P.y + P.h], [PC, D.y]], tone: "accent", flow: "both", delay: 0.5 },
];

// Platform kartının sağındaki küçük fiyat çizgisi (metinsiz)
const SPARK = [0, 6, 3, 10, 8, 16, 12, 22, 18, 28, 24, 32];
const SPARK_X = P.x + P.w - 124;
const SPARK_Y = P.y + 70;
const sparkPath = SPARK.map((v, i) => `${i ? "L" : "M"}${SPARK_X + i * 10} ${SPARK_Y - v}`).join("");

export function AlgoPlatformDiagram() {
  return (
    <DiagramFrame>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="algo-diagram-title"
        className="mx-auto block h-auto w-full max-w-[872px] min-w-[640px]"
      >
        <title id="algo-diagram-title">
          FinALGO şeması: algoritmik işlem sunucu platformu, aracı kurumlar üzerinden BIST Pay, BIST VIOP ve diğer
          piyasalara bağlanır; veriyi veri sağlayıcıdan alır; tüm cihazlardan erişilir
        </title>

        <Panel w={W} h={H} gx={GX} gy={GY} />

        {WIRES.map((w, i) => (
          <Line key={i} {...w} />
        ))}

        {MARKETS.map((m, i) => (
          <Box key={i} x={MX[i]} y={M.y} w={MW} h={M.h} lines={[m.label]} marker={m.marker} />
        ))}
        <Box x={RX[0]} y={R2.y} w={RW} h={R2.h} lines={["Aracı kurumlar"]} icon="bank" />
        <Box x={RX[1]} y={R2.y} w={RW} h={R2.h} lines={["Aracı kurumlar"]} icon="bank" />
        <Box x={RX[2]} y={R2.y} w={RW} h={R2.h} lines={["Veri sağlayıcı"]} icon="data" accent />

        <Window x={P.x} y={P.y} w={P.w} h={P.h} title="Algoritmik işlem sunucu platformu" accent>
          <LogArt x={P.x + 12} y={P.y + 32} widths={[150, 104, 176]} />
          <path d={sparkPath} fill="none" strokeWidth={1.25} strokeLinejoin="round" className={BP.accent} />
          <circle cx={SPARK_X + (SPARK.length - 1) * 10} cy={SPARK_Y - SPARK[SPARK.length - 1]} r={2.5} className={BP.accentFill} />
        </Window>

        <Box x={PC - D.w / 2} y={D.y} w={D.w} h={D.h} lines={["Tüm cihazlardan kolay ve hızlı erişim"]} icon="laptop" />
      </svg>
    </DiagramFrame>
  );
}
