import { DiagramFrame } from "@/components/kurumsal/diagram-kit";
import { BP, Box, Label, Line, LogArt, Panel, User, Window, type LineProps } from "@/components/kurumsal/blueprint-kit";

// Matriks Analist sayfasındaki "MQTT Servisleri" şeması. Eski sitedeki mqtt.png'nin içeriği aynen korunur: aynı kutular,
// etiketler (Cassandra, Elastic Search, Redis, Saska) ve aynı veri akışı. Katmanlar: kaynaklar → işleme → depolama ve
// servisler → REST API → son kullanıcılar.
// Görsel dil blueprint-kit'te (kullanıcı isteği, 2026-12-08; referans: Browserbase'in çizgisel ürün illüstrasyonları):
// kılavuz çizgili panel, ince çerçeveli kutular, mono etiketler (cümle düzeninde; özel adlar ve kısaltmalar olduğu
// gibi), pencere başlıklı kartlar (○○○ ve sağda teknoloji adı) ve içlerinde metinsiz küçük çizimler. Matriks'in yayın,
// servis ve MQTT hattı marka mavisi; diğerleri gökyüzü tonlarında

const W = 872;
const H = 476;

// Kılavuz çizgiler ve içerik alanı
const GX = [44, W - 44];
const GY = [36, H - 36];
// 4 sütun × 170px, 16px ara; içerik 72–800
const CW = 170;
const COL = [72, 258, 444, 630];
const C = (i: number) => COL[i] + CW / 2;
const SPAN = (from: number, to: number) => COL[to] + CW - COL[from];

const R1 = { y: 64, h: 40 }; // External Data Sources, Real-Time Data Broadcast
const R2 = { y: 136, h: 48 }; // Access, Analysis & Storage Mgmt.; Analysis & Storage Services
const R3 = { y: 216, h: 108 }; // Cassandra, Elastic Search, Redis, MQTT
const R4 = { y: 368, h: 40 }; // REST API, End Users

const BROADCAST_X = COL[2] + SPAN(2, 3) / 2;
const REST_W = SPAN(0, 2);
const USERS_Y = R4.y + R4.h / 2;
const USERS_X = [C(3) - 42, C(3), C(3) + 42];
const AVATAR_R = 14;

// Kartların içindeki küçük çizimler (yer tutucu çubuklar; metin yok)
const BODY = R3.y + 32;

function TableArt({ x }: { x: number }) {
  const widths = [96, 70, 84];
  return (
    <g>
      {widths.map((w, i) => (
        <g key={i}>
          <rect x={x + 12.5} y={BODY + i * 14 + 0.5} width={7} height={7} strokeWidth={1} fill="none" className={BP.dot} />
          <rect x={x + 26} y={BODY + i * 14 + 1.5} width={w} height={i === 0 ? 5 : 4} rx={1} className={i === 0 ? BP.bar : BP.thin} />
        </g>
      ))}
    </g>
  );
}

function SearchArt({ x }: { x: number }) {
  return (
    <g>
      <rect x={x + 12.5} y={BODY + 0.5} width={CW - 25} height={15} rx={2} strokeWidth={1} fill="none" className={BP.dot} />
      <circle cx={x + 22} cy={BODY + 7.5} r={3} fill="none" strokeWidth={1} className={BP.dot} />
      <path d={`M${x + 24.2} ${BODY + 9.7}L${x + 26.5} ${BODY + 12}`} strokeWidth={1} strokeLinecap="round" className={BP.dot} />
      <rect x={x + 32} y={BODY + 6} width={56} height={3.5} rx={1} className={BP.thin} />
      <rect x={x + 12} y={BODY + 24} width={84} height={5} rx={1} className={BP.bar} />
      <rect x={x + 12} y={BODY + 34} width={112} height={4} rx={1} className={BP.thin} />
    </g>
  );
}

function GridArt({ x }: { x: number }) {
  const S = 13;
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const cx = x + 12 + (i % 4) * (S + 5);
        const cy = BODY + Math.floor(i / 4) * (S + 5);
        const hot = i === 2 || i === 5;
        return (
          <rect
            key={i}
            x={cx + 0.5}
            y={cy + 0.5}
            width={S}
            height={S}
            rx={1.5}
            strokeWidth={1}
            className={hot ? "fill-sky-4/40 stroke-sky-4 in-data-[theme=inverse]:fill-sky-6" : `fill-none ${BP.dot}`}
          />
        );
      })}
    </g>
  );
}

const WIRES: LineProps[] = [
  { points: [[C(0), R1.y + R1.h], [C(0), R2.y]], flow: true }, // External Data Sources → Access Mgmt.
  { points: [[BROADCAST_X, R1.y + R1.h], [BROADCAST_X, R2.y]], tone: "accent", flow: true, delay: 0.4 }, // Broadcast → Services
  { points: [[C(0), R2.y + R2.h], [C(0), R3.y]], flow: true, delay: 1.2 }, // Access Mgmt. → Financial Big Data
  // Analysis & Storage Services → Financial Big Data
  { points: [[COL[1] + 24, R2.y + R2.h], [COL[1] + 24, R2.y + R2.h + 16], [C(0) + 44, R2.y + R2.h + 16], [C(0) + 44, R3.y]] },
  { points: [[C(1), R2.y + R2.h], [C(1), R3.y]] }, // Services → Search Engine
  { points: [[C(2), R2.y + R2.h], [C(2), R3.y]] }, // Services → Cache
  { points: [[C(3), R2.y + R2.h], [C(3), R3.y]], tone: "accent", flow: true, delay: 1.4 }, // Services → MQTT
  { points: [[C(0), R3.y + R3.h], [C(0), R4.y]], flow: "both", delay: 0.2 }, // Financial Big Data ↔ REST API
  { points: [[C(1), R3.y + R3.h], [C(1), R4.y]] }, // Search Engine ↔ REST API
  { points: [[C(2), R3.y + R3.h], [C(2), R4.y]] }, // Cache ↔ REST API
  { points: [[COL[0] + REST_W, USERS_Y], [USERS_X[0] - AVATAR_R, USERS_Y]], flow: "both", delay: 0.6 }, // REST API ↔ End Users
  { points: [[C(3), R3.y + R3.h], [C(3), USERS_Y - AVATAR_R]], tone: "accent", flow: "both", delay: 2 }, // MQTT ↔ End Users
];

export function MqttArchitectureDiagram() {
  return (
    <DiagramFrame>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="mqtt-diagram-title"
        className="mx-auto block h-auto w-full max-w-[872px] min-w-[640px]"
      >
        <title id="mqtt-diagram-title">
          MQTT servis mimarisi: dış veri kaynakları ve Matriks gerçek zamanlı veri yayını; analiz ve depolama
          servisleri; Cassandra, Elastic Search, Redis ve MQTT; REST API ve son kullanıcılar arasındaki veri akışı
        </title>

        <Panel w={W} h={H} gx={GX} gy={GY} />

        {WIRES.map((w, i) => (
          <Line key={i} {...w} />
        ))}
        {/* Son kullanıcıları birbirine bağlayan kesikli çizgi */}
        <path
          d={`M${USERS_X[0] + AVATAR_R} ${USERS_Y}H${USERS_X[1] - AVATAR_R}M${USERS_X[1] + AVATAR_R} ${USERS_Y}H${USERS_X[2] - AVATAR_R}`}
          strokeWidth={1}
          strokeDasharray="2 3"
          className={BP.line}
        />

        <Box x={COL[0]} y={R1.y} w={CW} h={R1.h} lines={["External data sources"]} icon="globe" />
        <Box x={COL[2]} y={R1.y} w={SPAN(2, 3)} h={R1.h} lines={["Real-time data broadcast"]} icon="activity" accent />
        <Box x={COL[0]} y={R2.y} w={CW} h={R2.h} lines={["Access, analysis", "& storage mgmt."]} icon="server" />
        <Box x={COL[1]} y={R2.y} w={SPAN(1, 3)} h={R2.h} lines={["Analysis & storage services"]} icon="layers" accent />

        <Window x={COL[0]} y={R3.y} w={CW} h={R3.h} title="Financial big data" tech="Cassandra">
          <TableArt x={COL[0]} />
        </Window>
        <Window x={COL[1]} y={R3.y} w={CW} h={R3.h} title="Search engine" tech="Elastic Search">
          <SearchArt x={COL[1]} />
        </Window>
        <Window x={COL[2]} y={R3.y} w={CW} h={R3.h} title="Cache" tech="Redis">
          <GridArt x={COL[2]} />
        </Window>
        <Window x={COL[3]} y={R3.y} w={CW} h={R3.h} title="MQTT" tech="Saska" accent>
          <LogArt x={COL[3] + 12} y={BODY} widths={[88, 64, 100]} />
        </Window>

        <Box x={COL[0]} y={R4.y} w={REST_W} h={R4.h} lines={["REST API"]} icon="code" />

        {USERS_X.map((x) => (
          <User key={x} cx={x} cy={USERS_Y} r={AVATAR_R} />
        ))}
        <Label x={C(3)} y={USERS_Y + AVATAR_R + 18} anchor="middle">
          End users
        </Label>
      </svg>
    </DiagramFrame>
  );
}
