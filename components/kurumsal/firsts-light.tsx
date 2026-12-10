"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import type { OverviewFirst } from "@/lib/matrikse-bakis";

// Türkiye'nin ilkleri: "tek ışık, altı ilk". Kartlar buzlu cam; arkalarında tek bir ışık var. Kaydırdıkça ışık
// kartların arkasından geçer ve önüne gelen kartın konusuna göre şekil ve renk değiştirir: telefon (mobil platform),
// eşiği kesen fiyat ve otomatik işlem oku (algoritmik işlem), alış–satış arasında salınım (piyasa yapıcılık), işlemci (elektronik altyapı), şimşek
// (enerji), rotaların birleştiği biniş kartı (biletleme). Şekiller arasında geçiş, kaydırmaya bağlı bulanık çapraz geçişle olur; renk de
// birlikte döner. Renkler token paletinden (styles/tokens.css)

export const FIRST_COLORS: Record<OverviewFirst["motif"], string> = {
  mobile: "var(--color-blue-500)",
  algo: "var(--color-lavender-400)",
  market: "var(--color-green-400)",
  infra: "var(--color-yellow-400)",
  flight: "var(--color-sky-4)",
};

// Şekiller 200 × 200'lük alanda, ince çizgi. draw (0–1): ışık geldikçe şekil kendini çizer, giderken geri siler.
// Kesikli çizgilerde (pathLength kesiği bozacağı için) çizim yerine belirme kullanılır
function Glyph({ motif, draw }: { motif: OverviewFirst["motif"]; draw: MotionValue<number> }) {
  const d = { pathLength: draw };
  const fade = { opacity: draw };
  switch (motif) {
    case "mobile":
      return (
        <>
          <motion.rect x={62} y={18} width={76} height={164} rx={16} style={d} />
          <motion.path d="M90 32 H110" style={d} />
          <motion.path d="M76 140 L92 118 L104 128 L124 96" style={d} />
        </>
      );
    case "algo":
      // Fiyat çizgisi kesikli eşiği yukarı keser; kesişimde işaret ve yukarı ok: kural sağlandı, işlem kendiliğinden
      // gerçekleşti
      return (
        <>
          <motion.path d="M16 100 H184" strokeDasharray="6 10" strokeOpacity={0.5} style={fade} />
          <motion.path d="M16 150 L50 128 L78 140 L108 104 L132 112 L160 64 L184 52" style={d} />
          <motion.circle cx={139} cy={100} r={7} fill="currentColor" style={fade} />
          <motion.path d="M139 82 V50 M128 61 L139 50 L150 61" style={d} />
        </>
      );
    case "market":
      return (
        <>
          <motion.path d="M24 62 H176 M24 138 H176" strokeOpacity={0.45} style={d} />
          <motion.path d="M24 100 C 44 46, 64 46, 76 100 S 108 154, 124 100 S 156 46, 176 100" style={d} />
        </>
      );
    case "infra":
      return (
        <>
          <motion.rect x={58} y={58} width={84} height={84} rx={12} style={d} />
          <motion.rect x={82} y={82} width={36} height={36} rx={6} style={d} />
          <motion.path
            d="M80 58 V30 M100 58 V30 M120 58 V30 M80 142 V170 M100 142 V170 M120 142 V170 M58 80 H30 M58 100 H30 M58 120 H30 M142 80 H170 M142 100 H170 M142 120 H170"
            style={d}
          />
        </>
      );
    case "flight":
      // Biniş kartı (kenarında yarım daire çentikler, ortasında kesikli koparma çizgisi); farklı şehirlerden gelen üç
      // rota bu bilette birleşir: birden çok havayolu, tek mobil bilet
      return (
        <>
          <motion.path d="M14 40 Q30 92 50 100 M186 34 Q176 84 150 96 M30 186 Q40 150 70 134" style={d} />
          <motion.circle cx={14} cy={40} r={5} style={d} />
          <motion.circle cx={186} cy={34} r={5} style={d} />
          <motion.circle cx={30} cy={186} r={5} style={d} />
          <motion.path
            d="M58 70 H104 A8 8 0 0 0 120 70 H142 Q150 70 150 78 V126 Q150 134 142 134 H120 A8 8 0 0 0 104 134 H58 Q50 134 50 126 V78 Q50 70 58 70 Z"
            style={d}
          />
          <motion.path d="M112 84 V120" strokeDasharray="3 6" style={fade} />
          <motion.path d="M64 94 H94 M64 110 H86" style={d} />
        </>
      );
  }
}

/**
 * Tek bir şekil: sahneyi boyayan çok geniş renk yansıması + kartın arkasındaki ortam ışığı + kendini çizen parlak
 * çizim + çizimin bulanık kopyası (hale)
 */
function LightShape({
  motif,
  intensity,
  size = 240,
}: {
  motif: OverviewFirst["motif"];
  intensity: MotionValue<number>;
  size?: number;
}) {
  const opacity = useTransform(intensity, [0, 0.15], [0, 1]);
  const scale = useTransform(intensity, [0, 1], [0.85, 1]);
  const draw = useTransform(intensity, [0.15, 0.85], [0, 1]);
  const sceneTint = useTransform(intensity, [0, 1], [0, 0.22]);
  const ambient = useTransform(intensity, [0, 1], [0, 0.7]);
  // Gelirken ve giderken bulanık: şekiller birbirine erir gibi geçer
  const filter = useTransform(intensity, [0, 0.6, 1], ["blur(14px)", "blur(3px)", "blur(0px)"]);
  const color = FIRST_COLORS[motif];

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-1/2"
      style={{ opacity, scale, width: size, height: size, color }}
    >
      {/* Sahneye yansıyan renk: bütün bölüm o ilkin rengine hafifçe boyanır */}
      <motion.div
        className="absolute -inset-[220%] rounded-full blur-3xl"
        style={{ opacity: sceneTint, background: `radial-gradient(closest-side, ${color}, transparent)` }}
      />
      {/* Ortam ışığı */}
      <motion.div
        className="absolute -inset-1/2 rounded-full blur-3xl"
        style={{ opacity: ambient, background: `radial-gradient(closest-side, ${color}, transparent)` }}
      />
      {/* Hale */}
      <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" className="absolute inset-0 size-full blur-lg">
        <Glyph motif={motif} draw={draw} />
      </svg>
      <motion.svg
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute inset-0 size-full"
        style={{ filter }}
      >
        <Glyph motif={motif} draw={draw} />
      </motion.svg>
    </motion.div>
  );
}

/** Bir şeklin yakınlığı odak değerinden (kesirli kart sırası) hesaplanır */
function FocusedShape({ motif, index, focus }: { motif: OverviewFirst["motif"]; index: number; focus: MotionValue<number> }) {
  const intensity = useTransform(focus, (f) => Math.max(0, 1 - Math.abs(f - index) * 1.6));
  return <LightShape motif={motif} intensity={intensity} />;
}

/**
 * Yatay akıştaki tek ışık: x (ekran konumu) kaydırmayla sağa doğru ilerler; önündeki kartın şekline bürünür.
 * Kartların arkasında durur (kartların üst yarısının ortasına denk gelir)
 */
export function TravellingLight({
  items,
  x,
  focus,
}: {
  items: OverviewFirst[];
  x: MotionValue<number>;
  focus: MotionValue<number>;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute top-[calc(50%-70px)] left-0 size-0"
      style={{ x }}
    >
      {items.map((item, i) => (
        <FocusedShape key={item.motif} motif={item.motif} index={i} focus={focus} />
      ))}
    </motion.div>
  );
}

/** Dikey düzende (mobil) her kartın kendi ışığı, kartın içinde ve camın arkasında */
export function CardLight({ motif, intensity }: { motif: OverviewFirst["motif"]; intensity: MotionValue<number> }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-16 h-[240px]">
      <LightShape motif={motif} intensity={intensity} size={180} />
    </div>
  );
}
