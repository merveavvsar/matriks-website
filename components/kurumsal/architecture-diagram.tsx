import { Card, Line, Panel } from "@/components/kurumsal/blueprint-kit";

// "Teknoloji" bölümünün sağ görseli (eski sitedeki "Bileşen görünümü"): üç katmanlı basit mimari şeması. Uygulamalar →
// işlem ve varlık ← dış servisler. İçerik aynı; görsel dil blueprint-kit'te (kullanıcı isteği, 2026-12-08; Matriks
// Analist ve FinALGO şemalarıyla aynı stil): kılavuz çizgili panel, ince çerçeveli kartlar, mono etiketler. İşlem ve
// varlık katmanı marka mavisinde, dış servisler kesikli çerçeveli (Matriks dışı); katmanın bileşenleri küçük çipler.
// Hat üzerinde ilerleyen kareler akış yönünü gösterir.

const W = 340;
const H = 328;
const X = 28;
const CW = W - 2 * X;
const CH = 64;
const Y = [28, 124, 236];

export function ArchitectureDiagram() {
  return (
    <figure className="m-0 flex w-full flex-col gap-4 sm:w-[340px]" aria-label="Bileşen görünümü: mimari katmanlar">
      <p className="text-[10px] leading-4 font-bold tracking-[0.08em] text-foreground-secondary uppercase">
        Bileşen görünümü
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="block h-auto w-full">
        <Panel w={W} h={H} gx={[14, W - 14]} gy={[14, H - 14]} />

        {/* Uygulamalar → işlem ve varlık; dış servisler → işlem ve varlık */}
        <Line points={[[W / 2, Y[0] + CH], [W / 2, Y[1]]]} tone="accent" flow />
        <Line points={[[W / 2, Y[2]], [W / 2, Y[1] + CH]]} tone="accent" flow delay={0.8} />

        <Card x={X} y={Y[0]} w={CW} h={CH} title="Uygulamalar" icon="laptop" chips={["Web", "Mobil", "Backoffice"]} />
        <Card x={X} y={Y[1]} w={CW} h={CH} title="İşlem ve varlık" icon="layers" chips={["OMS", "Eşleştirme", "Ledger"]} accent />
        <Card
          x={X}
          y={Y[2]}
          w={CW}
          h={CH}
          title="Dış servisler"
          icon="globe"
          chips={["KYC", "Banka", "Saklama", "Likidite"]}
          dashed
        />
      </svg>
    </figure>
  );
}
