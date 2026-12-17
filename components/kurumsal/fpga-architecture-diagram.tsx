import { DiagramFrame } from "@/components/kurumsal/diagram-kit";
import { BP, Box, Card, Chip, chipW, Group, Label, Line, Note, Panel, type LineProps } from "@/components/kurumsal/blueprint-kit";

// HFT sayfasının tanım bölümündeki şema. Eski sitedeki full-fpga-mimari.webp'nin içeriği aynen korunur: Trader monitor ↔
// Server; Server içinde HOST / CPU ile FPGA (PCIe) arasında Configs ve Monitoring; FPGA içinde Market data feeder → LOB
// engine (Max 1024 instrument) → Strategy engine (SSF, Calendar spread, Custom algos, MM, Basket & index, ETFs) → TCP
// engine; Risk management engine ↔ Strategy engine (Order lifecycle); borsalar (BIST, NASDAQ, CME Group, others) →
// Market data feeder (ITCH / GLIMPSE); TCP engine → borsalar (OUCH, < 200ns latency t2T).
// Görsel dil blueprint-kit'te (kullanıcı isteği, 2026-12-08; Matriks Analist ve FinALGO şemalarıyla aynı stil): kılavuz
// çizgili panel, ince çerçeveli kutular, mono etiketler (cümle düzeninde; kısaltmalar ve özel adlar korunur). Server ve
// FPGA köşesi etiketli grup çerçeveleri; Strategy engine ve piyasa verisi / emir yolu marka mavisinde.
// İçerik sütununun tam genişliğinde, yatay yerleşim (kullanıcı isteği, 2026-12-09): veri soldan girer, üst sırada
// feeder → LOB → Strategy engine; emirler alt sırada geri döner (Strategy → TCP → borsalar), Risk LOB'un altında.

const W = 872;
const H = 448;

const LEFT = { x: 64, w: 96 }; // Trader monitor, borsalar
const LR = LEFT.x + LEFT.w;
const NOTE_X = (LR + 208) / 2;
const SERVER = { x: 208, y: 48, w: 604, h: 352 };
const HOST = { x: 224, y: 72, w: 572, h: 36 };
const HOST_MID = HOST.y + HOST.h / 2;
const FPGA = { x: 224, y: 148, w: 572, h: 240 };
const PCIE = { x: 240, y: 168, w: 540, h: 22 };
const CONFIGS_X = 300;
const MONITOR_X = 696;

const FEED = { x: 240, w: 88 }; // Market data feeder; altında TCP engine
const LOB = { x: 400, w: 116 }; // LOB engine; altında Risk
const SE = { x: 612, y: 224, w: 168, h: 112 }; // Strategy engine
const ROW_A = { y: 224, h: 52 };
const ROW_B = 300;
const TCP_H = 40;
const RISK_H = 44;
const ITCH_Y = ROW_A.y + ROW_A.h / 2;
const OUCH_Y = ROW_B + TCP_H / 2;
const RISK_Y = ROW_B + RISK_H / 2;
const RET_Y = 372; // Strategy → TCP dönüş hattı
const SE_OUT = SE.x + SE.w / 2;
const TCP_C = FEED.x + FEED.w / 2;
const GAP_AB = (LOB.x + LOB.w + SE.x) / 2; // LOB ile Strategy arasındaki boşluğun ortası
const IO = { y: ROW_A.y, h: ROW_B + TCP_H - ROW_A.y }; // borsalar kutusu

const EXCHANGES = ["BIST", "NASDAQ", "CME Group", "others"];
const LATENCY = "< 200ns latency t2T";
const LAT_CX = LOB.x + LOB.w / 2;

const WIRES: LineProps[] = [
  { points: [[LR, HOST_MID], [HOST.x, HOST_MID]], flow: "both" }, // Trader monitor ↔ Server
  { points: [[CONFIGS_X, HOST.y + HOST.h], [CONFIGS_X, PCIE.y]], flow: true, delay: 0.4 }, // HOST / CPU → FPGA
  { points: [[MONITOR_X, PCIE.y], [MONITOR_X, HOST.y + HOST.h]], flow: true, delay: 1.2 }, // FPGA → HOST / CPU
  { points: [[LR, ITCH_Y], [FEED.x, ITCH_Y]], tone: "accent", flow: true }, // Borsalar → Market data feeder
  { points: [[FEED.x + FEED.w, ITCH_Y], [LOB.x, ITCH_Y]], tone: "accent", flow: true, delay: 0.5 }, // → LOB engine
  { points: [[LOB.x + LOB.w, ITCH_Y], [SE.x, ITCH_Y]], tone: "accent", flow: true, delay: 1 }, // LOB → Strategy
  { points: [[LOB.x + LOB.w, RISK_Y], [SE.x, RISK_Y]], flow: "both", delay: 0.6 }, // Risk ↔ Strategy
  {
    points: [[SE_OUT, SE.y + SE.h], [SE_OUT, RET_Y], [TCP_C, RET_Y], [TCP_C, ROW_B + TCP_H]],
    tone: "accent",
    flow: true,
    delay: 1.5,
  }, // Strategy → TCP
  { points: [[FEED.x, OUCH_Y], [LR, OUCH_Y]], tone: "accent", flow: true, delay: 2.4 }, // TCP → borsalar
];

export function FpgaArchitectureDiagram() {
  return (
    <DiagramFrame>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="fpga-diagram-title"
        className="mx-auto block h-auto w-full max-w-[872px] min-w-[640px]"
      >
        <title id="fpga-diagram-title">
          Matriks Full FPGA HFT mimarisi: piyasa verisi borsalardan ITCH / GLIMPSE ile Market Data Feeder&apos;a, oradan
          LOB Engine ve Strategy Engine&apos;e akar; Risk Management Engine emir yaşam döngüsünü denetler; emirler TCP
          Engine ile OUCH üzerinden 200 nanosaniyenin altında borsaya gider. HOST / CPU, PCIe üzerinden yapılandırma ve
          izleme sağlar; Trader Monitor sunucuya bağlıdır
        </title>

        <Panel w={W} h={H} gx={[44, W - 44]} gy={[36, H - 36]} />
        <Group {...SERVER} label="Server" />
        <Group {...FPGA} label="FPGA" accent />

        {WIRES.map((w, i) => (
          <Line key={i} {...w} />
        ))}

        {/* Hat açıklamaları */}
        <Note x={CONFIGS_X + 6} y={142} anchor="start">Configs</Note>
        <Note x={MONITOR_X + 6} y={142} anchor="start">Monitoring</Note>
        <Note x={NOTE_X} y={ITCH_Y + 15}>ITCH</Note>
        <Note x={NOTE_X} y={ITCH_Y + 27}>GLIMPSE</Note>
        <Note x={(FEED.x + FEED.w + LOB.x) / 2} y={ITCH_Y - 7}>Market data</Note>
        <Note x={GAP_AB} y={ITCH_Y - 19}>Price, quantity</Note>
        <Note x={GAP_AB} y={ITCH_Y - 7}>&amp; features</Note>
        <Note x={GAP_AB} y={RISK_Y - 7}>Order lifecycle</Note>
        <Note x={SE_OUT + 6} y={RET_Y - 14} anchor="start">Orders</Note>
        <Note x={NOTE_X} y={OUCH_Y - 7}>OUCH</Note>
        <rect x={LAT_CX - chipW(LATENCY) / 2} y={RET_Y - 9} width={chipW(LATENCY)} height={18} className="fill-background-secondary" />
        <Chip x={LAT_CX - chipW(LATENCY) / 2} y={RET_Y - 9} label={LATENCY} accent />

        {/* Sol sütun: Trader monitor ve borsalar (Matriks dışı: kesikli) */}
        <Box x={LEFT.x} y={HOST_MID - 22} w={LEFT.w} h={44} lines={["Trader", "monitor"]} />
        <rect
          x={LEFT.x + 0.5}
          y={IO.y + 0.5}
          width={LEFT.w - 1}
          height={IO.h - 1}
          rx={2}
          strokeWidth={1}
          strokeDasharray="3 3"
          className={BP.box}
        />
        {EXCHANGES.map((e, i) => (
          <Label key={e} x={LEFT.x + LEFT.w / 2} y={IO.y + (IO.h * (i + 1)) / 5 + 4} anchor="middle">
            {e}
          </Label>
        ))}

        <Box {...HOST} lines={["HOST / CPU"]} icon="server" />
        <Box {...PCIE} lines={["PCIe"]} accent />

        <Box x={FEED.x} y={ROW_A.y} w={FEED.w} h={ROW_A.h} lines={["Market data", "feeder"]} />
        <rect x={LOB.x + 0.5} y={ROW_A.y + 0.5} width={LOB.w - 1} height={ROW_A.h - 1} rx={2} strokeWidth={1} className={BP.box} />
        <Label x={LOB.x + LOB.w / 2} y={ROW_A.y + 22} anchor="middle">
          LOB engine
        </Label>
        <Label x={LOB.x + LOB.w / 2} y={ROW_A.y + 38} anchor="middle" size={9} className={BP.muted}>
          Max 1024 instrument
        </Label>

        <Card
          {...SE}
          title="Strategy engine"
          icon="activity"
          chips={[
            ["SSF", "Calendar spread"],
            ["Custom algos", "MM"],
            ["Basket & index", "ETFs"],
          ]}
          accent
          center
        />

        <Box x={FEED.x} y={ROW_B} w={FEED.w} h={TCP_H} lines={["TCP engine"]} />
        <Box x={LOB.x} y={ROW_B} w={LOB.w} h={RISK_H} lines={["Risk management", "engine"]} />
      </svg>
    </DiagramFrame>
  );
}
