import type { ReactNode } from "react";

// Kurumsal ürün sayfalarındaki çizgisel illüstrasyonların ortak parçaları (kullanıcı isteği, 2026-12-09; referans:
// Browserbase'in çizgisel ürün illüstrasyonları; ilk örnek İçerik yönetim sistemi görseli). 872 × 320'lik yatay tuval,
// kılavuz çizgili zemin, metinsiz çizgiler, birkaç etiket (yalnızca eski sitedeki terimler, cümle düzeninde).
// Renkler token; gökyüzü tonları ile kütüphanedeki mavi tonların kombinasyonu: yapı (kılavuz, çerçeve, açık dolgular)
// gökyüzü tonlarında, vurgular (onay, bildirim, öne çıkan çubuklar, imleç, hatlar, etiketler) marka mavisinde. Koyu
// ve açık temada çalışır (aşağıda IC).

export const IW = 872;
export const IH = 320;
export const IGX = [168, 704];
export const IGY = [56, 264];

// Koyu tema varsayılan (Ürün geliştirme sayfası), açık temada (data-theme="inverse": İçerik yönetim sistemi, Kurum
// markalı uygulamalar) açık tonlar
export const IC = {
  bg: "fill-background-secondary",
  guide: "stroke-primary-border in-data-[theme=inverse]:stroke-sky-6",
  block: "fill-sky-4/10 in-data-[theme=inverse]:fill-sky-6",
  /** Kart gövdesi */
  white: "fill-background in-data-[theme=inverse]:fill-(--color-white)",
  /** Pencere başlığı ve yan menü gibi hafif dolgular */
  tint: "fill-sky-4/10 in-data-[theme=inverse]:fill-sky-6/60",
  frame: "stroke-sky-4/60 in-data-[theme=inverse]:stroke-sky-5",
  soft: "fill-sky-4/20 in-data-[theme=inverse]:fill-sky-6",
  mid: "fill-sky-4/50 in-data-[theme=inverse]:fill-sky-5",
  strong: "fill-blue-500",
  dark: "fill-blue-300 in-data-[theme=inverse]:fill-blue-700",
  label: "fill-blue-300 in-data-[theme=inverse]:fill-blue-600",
  pixel: "fill-blue-400",
  onStrong: "stroke-(--color-white)",
};

/** Kararlı sözde rastgele sayı (0–1), piksel dokuları için */
export function hash(a: number, b: number) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Alt alta metinsiz çubuklar (yazı satırı yerine) */
export function Bars({
  x,
  y,
  widths,
  gap = 8,
  h = 4,
  tone = IC.soft,
}: {
  x: number;
  y: number;
  widths: number[];
  gap?: number;
  h?: number;
  tone?: string;
}) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} className={tone} />
      ))}
    </>
  );
}

/** Beyaz, ince çerçeveli kutu */
export function Panel({ x, y, w, h, rx = 0, className }: { x: number; y: number; w: number; h: number; rx?: number; className?: string }) {
  return (
    <rect
      x={x + 0.5}
      y={y + 0.5}
      width={w - 1}
      height={h - 1}
      rx={rx}
      strokeWidth={1}
      className={className ?? `${IC.white} ${IC.frame}`}
    />
  );
}

/** Mavi kare içinde beyaz çizgi ikon (24'lük ikon yolunu size'a ölçekler) */
export function GlyphSquare({ x, y, size, d, stroke = 1.6 }: { x: number; y: number; size: number; d: string; stroke?: number }) {
  const inner = size * 0.64;
  const k = inner / 24;
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} className={IC.strong} />
      <path
        d={d}
        transform={`translate(${x + (size - inner) / 2} ${y + (size - inner) / 2}) scale(${k})`}
        fill="none"
        strokeWidth={stroke / k}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={IC.onStrong}
      />
    </g>
  );
}

/** 11px mono etiketin genişliği */
export const tagTextW = (label: string) => label.length * 6.65;

/** Solda ikonlu mavi kare, sağda çerçeveli mono etiket ("Push mesaj" gibi). Genişliği döndürmek için tagW */
export const tagW = (label: string, size = 24) => size + Math.round(tagTextW(label) + 22);
export function IconTag({ x, y, label, d, size = 24, w }: { x: number; y: number; label: string; d: string; size?: number; /** Toplam genişlik (verilmezse etikete göre) */ w?: number }) {
  const lw = w ? w - size : Math.round(tagTextW(label) + 22);
  return (
    <g>
      <rect x={x + size} y={y} width={lw} height={size} className={IC.white} />
      <Panel x={x + size} y={y} w={lw} h={size} />
      <GlyphSquare x={x} y={y} size={size} d={d} />
      <text x={x + size + lw / 2} y={y + size / 2 + 4} textAnchor="middle" fontSize={11} className={`font-mono ${IC.label}`}>
        {label}
      </text>
    </g>
  );
}

export const ICON = {
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20.5a2 2 0 0 0 4 0",
  check: "M5 12.5l4.5 4.5L19 7",
  code: "M9 7l-5 5 5 5M15 7l5 5-5 5",
  depth: "M4 7h16M4 12h11M4 17h6",
  list: "M9 7h11M9 12h11M9 17h11M4.5 7h.01M4.5 12h.01M4.5 17h.01",
  news: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5ZM14 3v5h5M9 13h6M9 17h6",
  pie: "M12 3v9h9M21 12a9 9 0 1 1-9-9",
};

/** Dış kutu ve tuval: yuvarlak köşeli çerçeve, açık zemin, kılavuz çizgiler; children üstüne çizilir */
export function IllustrationFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-secondary-border">
      <svg viewBox={`0 0 ${IW} ${IH}`} role="img" aria-label={label} className="block h-auto w-full">
        <rect width={IW} height={IH} className={IC.bg} />
        <g strokeWidth={1} className={IC.guide}>
          {IGX.map((x) => (
            <path key={x} d={`M${x + 0.5} 0V${IH}`} />
          ))}
          {IGY.map((y) => (
            <path key={y} d={`M0 ${y + 0.5}H${IW}`} />
          ))}
        </g>
        {children}
      </svg>
    </div>
  );
}
