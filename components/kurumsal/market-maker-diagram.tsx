import { BP, Box, Card, Label, Line, Panel, Window } from "@/components/kurumsal/blueprint-kit";

// "Piyasa Yapıcılık ve Hazine" bölümünün sağ görseli (eski sitedeki "Modül görünümü"): borsa ve likidite sağlayıcı
// bağlantıları → piyasa yapıcı modülü → hazine yönetimi ve tahta derinliği. İçerik aynı; görsel dil blueprint-kit'te
// (kullanıcı isteği, 2026-12-08; Matriks Analist ve FinALGO şemalarıyla aynı stil): modül marka mavisinde pencere kart
// (sağında metinsiz küçük bir emir defteri çizimi), dış bağlantılar kesikli çerçeveli (Matriks dışı), çıktılar ince
// çerçeveli kartlar. Hat üzerinde ilerleyen kareler akış yönünü gösterir.

const W = 340;
const H = 344;
const X = 28;
const CW = W - 2 * X;
const TOP = { y: 28, h: 52 };
const P = { x: X, y: 108, w: CW, h: 100 };
const SPLIT_Y = 228;
const OUT = { y: 244, h: 72, w: 136 };
const OX = [X, W - X - OUT.w];
const OC = OX.map((x) => x + OUT.w / 2);

// Emir defteri: üstte satış (uzaktan yakına), altta alış (yakından uzağa) kademeleri; sağa hizalı çubuklar
const ASKS = [54, 40, 28];
const BIDS = [30, 44, 58];
const BOOK_R = P.x + P.w - 12;
const BOOK_Y = P.y + 30;

export function MarketMakerDiagram() {
  return (
    <figure className="m-0 flex w-full flex-col gap-4 sm:w-[340px]" aria-label="Modül görünümü: piyasa yapıcı">
      <p className="text-[10px] leading-4 font-bold tracking-[0.08em] text-foreground-secondary uppercase">
        Modül görünümü
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="block h-auto w-full">
        <Panel w={W} h={H} gx={[14, W - 14]} gy={[14, H - 14]} />

        {/* Bağlantılar → modül; modül → hazine yönetimi ve tahta derinliği */}
        <Line points={[[W / 2, TOP.y + TOP.h], [W / 2, P.y]]} tone="accent" flow />
        {OC.map((x, i) => (
          <Line key={i} points={[[W / 2, P.y + P.h], [W / 2, SPLIT_Y], [x, SPLIT_Y], [x, OUT.y]]} flow delay={0.9 + 0.4 * i} />
        ))}

        <Box x={X} y={TOP.y} w={CW} h={TOP.h} lines={["Borsa ve likidite", "sağlayıcı bağlantıları"]} icon="link" dashed />

        <Window x={P.x} y={P.y} w={P.w} h={P.h} title="Piyasa yapıcı modülü" accent>
          <Label x={P.x + 12} y={P.y + 44} className={BP.label}>
            Fiyat toplama ve piyasa
          </Label>
          <Label x={P.x + 12} y={P.y + 58} className={BP.label}>
            yapıcılık araçları
          </Label>
          {ASKS.map((w, i) => (
            <rect key={`a${i}`} x={BOOK_R - w} y={BOOK_Y + i * 7} width={w} height={4} rx={1} className="fill-sky-4/40" />
          ))}
          {BIDS.map((w, i) => (
            <rect key={`b${i}`} x={BOOK_R - w} y={BOOK_Y + 25 + i * 7} width={w} height={4} rx={1} className="fill-blue-500/60" />
          ))}
        </Window>

        <Card x={OX[0]} y={OUT.y} w={OUT.w} h={OUT.h} title="Hazine yönetimi" icon="wallet" notes={["Varlık ve hazine", "araçları"]} />
        <Card x={OX[1]} y={OUT.y} w={OUT.w} h={OUT.h} title="Tahta derinliği" icon="layers" notes={["Derinlik sistemi"]} />
      </svg>
      <figcaption className="text-xs leading-4 text-foreground-muted">Kavramsal modül görünümü</figcaption>
    </figure>
  );
}
