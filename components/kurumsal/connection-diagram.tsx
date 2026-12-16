import { Box, Card, Line, Panel } from "@/components/kurumsal/blueprint-kit";
import type { IconName } from "@/components/kurumsal/diagram-kit";

// "API ve Entegrasyonlar" bölümünün sağ görseli (eski sitedeki "Bağlantı görünümü"): ortada ürün (REST API · WebSocket),
// çevresinde dış servisler (KYC, banka, saklama, borsalar / LP). İçerik aynı; görsel dil blueprint-kit'te (kullanıcı
// isteği, 2026-12-08; Matriks Analist ve FinALGO şemalarıyla aynı stil): ürün marka mavisinde kart, dış servisler kesikli
// çerçeveli (Matriks dışı), ürüne ince hatlarla bağlı; hatlarda iki yönde ilerleyen kareler veri alışverişini gösterir.

const W = 340;
const H = 288;
const X = 28;
const CW = 136;
const COL = [X, W - X - CW];
const C = COL.map((x) => x + CW / 2);
const SH = 48;
const CORE = { y: 112, h: 64 };
const BOTTOM_Y = 212;

const TOP: { label: string; icon: IconName }[] = [
  { label: "KYC", icon: "userCheck" },
  { label: "Banka", icon: "bank" },
];
const BOTTOM: { label: string; icon: IconName }[] = [
  { label: "Saklama", icon: "wallet" },
  { label: "Borsalar / LP", icon: "coins" },
];

export function ConnectionDiagram() {
  return (
    <figure className="m-0 flex w-full flex-col gap-4 sm:w-[340px]" aria-label="Bağlantı görünümü: dış servislerle entegrasyon">
      <p className="text-[10px] leading-4 font-bold tracking-[0.08em] text-foreground-secondary uppercase">
        Bağlantı görünümü
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="block h-auto w-full">
        <Panel w={W} h={H} gx={[14, W - 14]} gy={[14, H - 14]} />

        {C.map((x, i) => (
          <Line key={`t${i}`} points={[[x, 28 + SH], [x, CORE.y]]} flow="both" delay={i * 0.6} />
        ))}
        {C.map((x, i) => (
          <Line key={`b${i}`} points={[[x, CORE.y + CORE.h], [x, BOTTOM_Y]]} flow="both" delay={0.3 + i * 0.6} />
        ))}

        {TOP.map((s, i) => (
          <Box key={s.label} x={COL[i]} y={28} w={CW} h={SH} lines={[s.label]} icon={s.icon} dashed />
        ))}
        <Card
          x={X}
          y={CORE.y}
          w={W - 2 * X}
          h={CORE.h}
          title="Matriks Kripto Borsa Altyapısı"
          icon="layers"
          chips={["REST API", "WebSocket"]}
          accent
          center
        />
        {BOTTOM.map((s, i) => (
          <Box key={s.label} x={COL[i]} y={BOTTOM_Y} w={CW} h={SH} lines={[s.label]} icon={s.icon} dashed />
        ))}
      </svg>
    </figure>
  );
}
