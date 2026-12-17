import { DiagramFrame } from "@/components/kurumsal/diagram-kit";
import { BP, Box, Card, Chip, chipW, Line, Note, Panel, Window, type LineProps } from "@/components/kurumsal/blueprint-kit";

// DB Matriks sayfasındaki şema (eski sitedeki uygulama ekran görüntüsünün yerine; kullanıcı isteği, 2026-12-07).
// İçerik yalnızca sayfadaki metinden: Matriks Veri Terminali'nin verileri DB Matriks (Finansal Veri Aktarım
// uygulaması) ile veritabanına aktarılır; aktarım dört şekilde (gerçek zamanlı, gecikmeli, periyot bazlı, belirli
// saatlerde); aktarım durumu, hata ve uyarı mesajları uygulama arayüzünden izlenir; performans ölçümleri dahil log
// kayıtları günlük dosyalarda saklanır. Microsoft Message Queue ve veritabanı türleri (MS SQL, ORACLE, SYBASE) yazılım
// gereksinimlerinden.
// Görsel dil blueprint-kit'te (kullanıcı isteği, 2026-12-09; FinALGO, Kripto ve HFT şemalarıyla aynı stil; önceki
// diagram-kit sürümü yerine): kılavuz çizgili panel, ince çerçeveli kutular, mono etiketler (cümle düzeninde). DB
// Matriks marka mavisinde bir pencere (gövdede mesaj kuyruğu çizimi); veritabanı Matriks dışı olduğu için kesikli.
// Dört aktarım şekli hatların üzerindeki notlarda; hat üzerinde ilerleyen kareler akış yönünü gösterir. İçerik
// sütununun tam genişliğinde, yatay yerleşim: soldan sağa Matriks Veri Terminali → DB Matriks → Database Server; altta
// uygulama arayüzü ve log kayıtları.

const W = 872;
const H = 320;

const TERM = { x: 64, y: 96, w: 128, h: 48 };
const CORE = { x: 256, y: 56, w: 232, h: 128 };
const DB = { x: 660, y: 56, w: 148, h: 128 };
const MODES = ["Gerçek zamanlı", "Gecikmeli", "Periyot bazlı", "Belirli saatlerde"];
const MODE_Y = [92, 118, 144, 170];
const MODE_X = (CORE.x + CORE.w + DB.x) / 2;
const BOTTOM = { y: 228, h: 56, w: 360, xs: [64, 448] };
const DROP_Y = 206;
const CORE_MID = CORE.y + CORE.h / 2;

// Mesaj kuyruğu hücreleri
const CELLS = 8;
const CELL = { w: 20, h: 18, gap: 6, y: CORE.y + 36 };
const QUEUE = "Microsoft Message Queue";

const WIRES: LineProps[] = [
  // Matriks Veri Terminali → DB Matriks
  { points: [[TERM.x + TERM.w, CORE_MID], [CORE.x, CORE_MID]], tone: "accent", flow: true },
  // DB Matriks → veritabanı: dört aktarım şekli
  ...MODE_Y.map((y, i): LineProps => ({
    points: [[CORE.x + CORE.w, y], [DB.x, y]],
    tone: "accent",
    flow: true,
    delay: 0.6 + i * 0.45,
  })),
  // DB Matriks → uygulama arayüzü ve log kayıtları
  {
    points: [[CORE.x + 48, CORE.y + CORE.h], [CORE.x + 48, DROP_Y], [BOTTOM.xs[0] + BOTTOM.w / 2, DROP_Y], [BOTTOM.xs[0] + BOTTOM.w / 2, BOTTOM.y]],
    flow: true,
    delay: 1.2,
  },
  {
    points: [[CORE.x + CORE.w - 48, CORE.y + CORE.h], [CORE.x + CORE.w - 48, DROP_Y], [BOTTOM.xs[1] + BOTTOM.w / 2, DROP_Y], [BOTTOM.xs[1] + BOTTOM.w / 2, BOTTOM.y]],
    flow: true,
    delay: 1.6,
  },
];

export function DbMatriksDiagram() {
  const cellsX = CORE.x + 12;
  return (
    <DiagramFrame>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="db-matriks-diagram-title"
        className="mx-auto block h-auto w-full max-w-[872px] min-w-[640px]"
      >
        <title id="db-matriks-diagram-title">
          DB Matriks şeması: Matriks Veri Terminali verileri DB Matriks ile gerçek zamanlı, gecikmeli, periyot bazlı veya
          belirli saatlerde veritabanına (MS SQL, ORACLE, SYBASE) aktarılır; aktarım durumu, hata ve uyarı mesajları
          uygulama arayüzünden izlenir, performans ölçümleri dahil log kayıtları günlük dosyalarda saklanır
        </title>

        <Panel w={W} h={H} gx={[44, W - 44]} gy={[36, H - 36]} />

        {WIRES.map((w, i) => (
          <Line key={i} {...w} />
        ))}

        {/* Aktarım şekilleri */}
        {MODES.map((m, i) => (
          <Note key={m} x={MODE_X} y={MODE_Y[i] - 6}>
            {m}
          </Note>
        ))}

        <Box {...TERM} lines={["Matriks Veri", "Terminali"]} icon="laptop" />

        <Window {...CORE} title="DB Matriks" tech="Finansal Veri Aktarım" accent>
          {/* Mesaj kuyruğu */}
          {Array.from({ length: CELLS }, (_, i) => (
            <rect
              key={i}
              x={cellsX + i * (CELL.w + CELL.gap) + 0.5}
              y={CELL.y + 0.5}
              width={CELL.w - 1}
              height={CELL.h - 1}
              rx={1.5}
              strokeWidth={1}
              className={i < 5 ? "fill-blue-500/30 stroke-blue-500/60" : `fill-none ${BP.faint}`}
            >
              {i === 4 && <animate attributeName="opacity" values="1;0.35;1" dur="1.8s" repeatCount="indefinite" />}
            </rect>
          ))}
          <Chip x={CORE.x + (CORE.w - chipW(QUEUE)) / 2} y={CELL.y + CELL.h + 14} label={QUEUE} accent />
        </Window>

        <Card {...DB} title="Database Server" icon="cache" chips={[["MS SQL"], ["ORACLE"], ["SYBASE"]]} dashed center />

        <Card
          x={BOTTOM.xs[0]}
          y={BOTTOM.y}
          w={BOTTOM.w}
          h={BOTTOM.h}
          title="Uygulama arayüzü"
          icon="layout"
          notes={["Aktarım durumu, hata ve uyarı mesajları"]}
        />
        <Card
          x={BOTTOM.xs[1]}
          y={BOTTOM.y}
          w={BOTTOM.w}
          h={BOTTOM.h}
          title="Log kayıtları"
          icon="fileText"
          notes={["Performans ölçümleri dahil, günlük dosyalarda"]}
        />
      </svg>
    </DiagramFrame>
  );
}
