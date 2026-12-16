import { DiagramFrame } from "@/components/kurumsal/diagram-kit";
import { Box, Group, Line, Note, Panel, type LineProps } from "@/components/kurumsal/blueprint-kit";

// HFT sayfasında Hibrit HFT "Genel Bakış" şeması. Eski sitedeki hibrit-mimari.webp'nin içeriği aynen korunur: Borsa
// İstanbul ↔ Layer1 / Layer2 switch; switch ↔ UDP/TCP katmanı (OUCH) ve switch → UDP/TCP katmanı (ITCH); NIC içinde
// PCIe IP ve FPGA (UDP/TCP katmanı → Ayrıştırma & süzme → Emir defteri oluşturma); PCIe IP ↔ Sürücü; HOST / CPU içinde
// Sürücü → Trading stratejisi (Emir defteri) ve Trading stratejisi ↔ Sürücü (Emirler ve cevapları).
// Görsel dil blueprint-kit'te (kullanıcı isteği, 2026-12-08; Full FPGA, Matriks Analist ve FinALGO şemalarıyla aynı
// stil): kılavuz çizgili panel, köşesi etiketli grup çerçeveleri (HOST, CPU, NIC, FPGA), ince çerçeveli kutular, mono
// etiketler (cümle düzeninde). Trading stratejisi ve piyasa verisinin yolu marka mavisinde; hat üzerinde ilerleyen
// kareler akış yönünü gösterir. İçerik sütununun tam genişliğinde, yatay yerleşim (kullanıcı isteği, 2026-12-09):
// soldan sağa borsa / switch → NIC → HOST.

const W = 872;
const H = 320;

const LEFT = { x: 64, w: 96 }; // Borsa İstanbul, switch
const LR = LEFT.x + LEFT.w;
const NOTE_X = (LR + 208) / 2;
const BORSA = { y: 80, h: 52 };
const SWITCH = { y: 176, h: 64 };

const NIC = { x: 208, y: 56, w: 332, h: 216 };
const PCIE = { x: 232, y: 104, w: 284, h: 28 };
const FPGA = { x: 220, y: 156, w: 308, h: 100 };
const ROW = { y: 180, h: 56 }; // FPGA içindeki kutular
const BW = 80;
const BX = [232, 334, 436]; // UDP/TCP katmanı, Ayrıştırma & süzme, Emir defteri oluşturma
const MID = ROW.y + ROW.h / 2;
const OUCH_Y = 194;
const ITCH_Y = 222;

const HOST = { x: 588, y: 56, w: 220, h: 216 };
const CPU = { x: 600, y: 80, w: 196, h: 180 };
const DRIVER = { x: 612, y: 104, w: 172, h: 28 }; // Sürücü
const TRADING = { x: 612, y: 208, w: 172, h: 40 };
const BOOK_X = 648; // Sürücü → Trading stratejisi
const ORDERS_X = 752; // Trading stratejisi ↔ Sürücü
const LINK_Y = PCIE.y + PCIE.h / 2;

const WIRES: LineProps[] = [
  // Borsa İstanbul ↔ switch: emirler yukarı, piyasa verisi aşağı
  { points: [[100, SWITCH.y], [100, BORSA.y + BORSA.h]], flow: true, delay: 0.8 },
  { points: [[124, BORSA.y + BORSA.h], [124, SWITCH.y]], tone: "accent", flow: true },
  // Switch ↔ UDP/TCP katmanı (OUCH), switch → UDP/TCP katmanı (ITCH)
  { points: [[LR, OUCH_Y], [BX[0], OUCH_Y]], flow: "both", delay: 0.3 },
  { points: [[LR, ITCH_Y], [BX[0], ITCH_Y]], tone: "accent", flow: true, delay: 0.5 },
  // FPGA içi: UDP/TCP → Ayrıştırma & süzme → Emir defteri oluşturma
  { points: [[BX[0] + BW, MID], [BX[1], MID]], tone: "accent", flow: true, delay: 0.9 },
  { points: [[BX[1] + BW, MID], [BX[2], MID]], tone: "accent", flow: true, delay: 1.2 },
  // Emir defteri oluşturma → PCIe IP; PCIe IP → UDP/TCP katmanı
  { points: [[BX[2] + BW / 2, ROW.y], [BX[2] + BW / 2, PCIE.y + PCIE.h]], tone: "accent", flow: true, delay: 1.5 },
  { points: [[BX[0] + BW / 2, PCIE.y + PCIE.h], [BX[0] + BW / 2, ROW.y]], flow: true, delay: 2 },
  // PCIe IP ↔ Sürücü
  { points: [[PCIE.x + PCIE.w, LINK_Y], [DRIVER.x, LINK_Y]], tone: "accent", flow: "both", delay: 1.8 },
  // Sürücü → Trading stratejisi (Emir defteri); Trading stratejisi ↔ Sürücü (Emirler ve cevapları)
  { points: [[BOOK_X, DRIVER.y + DRIVER.h], [BOOK_X, TRADING.y]], tone: "accent", flow: true, delay: 2.2 },
  { points: [[ORDERS_X, TRADING.y], [ORDERS_X, DRIVER.y + DRIVER.h]], flow: "both", delay: 1 },
];

export function HybridArchitectureDiagram() {
  return (
    <DiagramFrame>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="hybrid-diagram-title"
        className="mx-auto block h-auto w-full max-w-[872px] min-w-[640px]"
      >
        <title id="hybrid-diagram-title">
          Matriks Hibrit HFT mimarisi: Borsa İstanbul ile Layer1 / Layer2 Switch arasında veri ve emir akışı; ITCH
          piyasa verisi ağ kartındaki (NIC) FPGA&apos;da UDP/TCP katmanından geçer, ayrıştırılıp süzülür ve emir defteri
          oluşturulur; emir defteri PCIe IP ve sürücü üzerinden CPU&apos;daki trading stratejisine ulaşır; emirler ve
          cevapları aynı yoldan OUCH ile borsaya gider
        </title>

        <Panel w={W} h={H} gx={[44, W - 44]} gy={[36, H - 36]} />
        <Group {...NIC} label="NIC" />
        <Group {...FPGA} label="FPGA" accent />
        <Group {...HOST} label="HOST" />
        <Group {...CPU} label="CPU" />

        {WIRES.map((w, i) => (
          <Line key={i} {...w} />
        ))}

        {/* Hat açıklamaları */}
        <Note x={NOTE_X} y={OUCH_Y - 7}>OUCH</Note>
        <Note x={NOTE_X} y={ITCH_Y + 15}>ITCH</Note>
        <Note x={BOOK_X + 6} y={DRIVER.y + DRIVER.h + 22} anchor="start">Emir defteri</Note>
        <Note x={ORDERS_X - 6} y={TRADING.y - 28} anchor="end">Emirler</Note>
        <Note x={ORDERS_X - 6} y={TRADING.y - 16} anchor="end">ve cevapları</Note>

        <Box x={LEFT.x} y={BORSA.y} w={LEFT.w} h={BORSA.h} lines={["Borsa", "İstanbul"]} dashed />
        <Box x={LEFT.x} y={SWITCH.y} w={LEFT.w} h={SWITCH.h} lines={["Layer1 /", "Layer2", "switch"]} />

        <Box {...PCIE} lines={["PCIe IP"]} />
        <Box x={BX[0]} y={ROW.y} w={BW} h={ROW.h} lines={["UDP/TCP", "katmanı"]} />
        <Box x={BX[1]} y={ROW.y} w={BW} h={ROW.h} lines={["Ayrıştırma", "& süzme"]} />
        <Box x={BX[2]} y={ROW.y} w={BW} h={ROW.h} lines={["Emir", "defteri", "oluşturma"]} />

        <Box {...DRIVER} lines={["Sürücü"]} />
        <Box {...TRADING} lines={["Trading stratejisi"]} icon="activity" accent />
      </svg>
    </DiagramFrame>
  );
}
