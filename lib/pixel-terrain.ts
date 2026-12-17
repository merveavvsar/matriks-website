import { pixelFbm, pixelHash, pixelNoise } from "@/lib/pixel-noise";

// Işık-gölgeli piksel dağ gövdesi (kullanıcı isteği, 2026-12-08; referans: Browserbase iletişim sayfası). İletişim
// bölümündeki ve IQx indirme bölümündeki mavi manzara ile ana sayfa ürünler bölümündeki bej dağ aynı çizimi kullanır;
// yalnızca siluet (sütun başına sırt satırı) ve renkler farklıdır.
// Sırtın altı bir yükseklik alanı olarak ele alınır: siluetin yüksekliği (derine indikçe daha geniş yumuşatılarak) +
// kaya dokusu. Sol üstten gelen ışığa göre her hücrenin yamaç eğimi hesaplanır: ışığa bakan yamaçlar açık, arkada kalan
// yamaçlar ve yarıklar koyu; aşağı indikçe genel olarak kararır. Tonlar arasındaki geçiş sabit rastgele titreşimle
// kırılır (karışık, dokulu pikseller). Sırtın üstünde ve kenarında dağınık noktalar. Doku hafif tutulur: ışık-gölgeyi
// çoğunlukla dağın büyük şekli belirler, kaya dokusu fazla topografik görünmesin (kullanıcı isteği, 2026-12-08)

export type TerrainPalette = {
  /** Koyudan açığa 10 ton (BAND_STEPS eşikleriyle) */
  bands: string[];
  /** Işık alan yamaçlardaki lekeler (orta-açık ve en açık tonlar için) */
  accent: string;
  accentLight: string;
  /** Gövdede çok seyrek parlak nokta */
  spark: string;
};

// Ton eşikleri (gölge → ışık); son bant eşiksiz
const BAND_STEPS = [0.1, 0.17, 0.25, 0.33, 0.43, 0.54, 0.65, 0.76, 0.87];

function band(shade: number) {
  let i = 0;
  while (i < BAND_STEPS.length && shade >= BAND_STEPS[i]) i++;
  return i;
}

/** Kaya dokusu: sırtlı (ridged) gürültü, 0–1; keskin sırtlar ve aralarında yarıklar */
function rock(x: number, y: number) {
  let sum = 0;
  let norm = 0;
  let f = 1;
  let a = 1;
  for (let o = 0; o < 3; o++) {
    const n = 1 - Math.abs(2 * pixelNoise(x * f + o * 31, y * f + o * 17) - 1);
    sum += n * n * a;
    norm += a;
    f *= 2.1;
    a *= 0.5;
  }
  return sum / norm;
}

// Işık yönü: sol üst, hafif önden (birim vektör)
const LX = -0.62;
const LY = -0.5;
const LZ = 0.6;

/**
 * `tops[c]`: c. sütunda sırtın başladığı satır (rows = boş sütun). `random`: kenar noktaları için 0–1 üreteci
 * (verilmezse hücre koordinatından sabit değer).
 */
export function drawTerrain(
  ctx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  tops: ArrayLike<number>,
  CELL: number,
  palette: TerrainPalette,
  random?: () => number
) {
  const DOT = CELL - 1;
  // Doku boyutu piksel aralığından bağımsız (6px'lik ızgaradaki gibi)
  const k = CELL / 6;

  // Siluet yüksekliğinin önek toplamı: derinliğe göre değişen genişlikte hızlı kutu bulanıklığı
  const prefix = new Float64Array(cols + 1);
  for (let c = 0; c < cols; c++) prefix[c + 1] = prefix[c] + Math.max(0, rows - tops[c]);
  const blur = (c: number, rad: number) => {
    const a = Math.max(0, c - rad);
    const b = Math.min(cols - 1, c + rad);
    return (prefix[b + 1] - prefix[a]) / (b - a + 1);
  };
  let minTop = rows;
  for (let c = 0; c < cols; c++) minTop = Math.min(minTop, tops[c]);
  const body = Math.max(1, rows - minTop);

  // Yükseklik alanı (satır cinsinden)
  const z = new Float32Array(cols * rows);
  const crease = new Float32Array(cols * rows);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const depth = Math.max(0, r - tops[c]);
      // Bulanıklık yarıçapı derinlikle kesintisiz büyür (tamsayı adımları satır satır yatay çizgi bırakırdı)
      const rad = Math.min(60, 1 + depth * 0.7);
      const lo = Math.floor(rad);
      const soft = blur(c, lo) + (blur(c, lo + 1) - blur(c, lo)) * (rad - lo);
      const tex = rock(c * 0.06 * k, r * 0.08 * k);
      crease[r * cols + c] = tex;
      z[r * cols + c] = soft * 0.8 + tex * 5 + depth * 0.25;
    }
  }
  const Z = (c: number, r: number) =>
    z[Math.min(rows - 1, Math.max(0, r)) * cols + Math.min(cols - 1, Math.max(0, c))];

  for (let c = 0; c < cols; c++) {
    const top = tops[c];
    if (top >= rows) continue;
    for (let r = Math.max(0, top - 2); r < rows; r++) {
      const depth = r - top;
      const rand = random ? random() : pixelHash(c, r);
      // Sırtın üstünde ve kenarında dağınık noktalar
      if (depth === -2 && rand > 0.08) continue;
      if (depth === -1 && rand > 0.3) continue;
      if (depth >= 0 && depth < 2 && rand < 0.15) continue;

      const dzx = (Z(c + 1, r) - Z(c - 1, r)) / 2;
      const dzy = (Z(c, r + 1) - Z(c, r - 1)) / 2;
      const len = Math.hypot(dzx, dzy, 1);
      const lambert = Math.max(0, (dzx * -LX + dzy * -LY + LZ) / len);
      const i = r * cols + c;
      // Yarıklar ve aşağısı karanlık; sırt kenarı ışık alır
      const occlusion = 0.82 + 0.18 * crease[i];
      const fall = 1 - 0.55 * Math.min(1, Math.max(0, depth) / (body * 0.85));
      const rim = depth < 3 ? 0.14 : 0;
      const shade = 0.05 + lambert * occlusion * fall + rim + (pixelHash(c * 3 + 1, r * 7 + 2) - 0.5) * 0.14;
      // Işık ile gölge arasındaki fark yumuşatılır (orta tonlara doğru sıkıştırma)
      const b = band(0.48 + (shade - 0.48) * 0.8);
      let color = palette.bands[b];
      // Işık alan yamaçlarda vurgu lekeleri
      if (b >= 6 && pixelFbm(c * 0.035 * k + 40, r * 0.05 * k) > 0.66) {
        color = b >= 8 ? palette.accentLight : palette.accent;
      }
      // Çok seyrek parlak nokta
      if (depth >= 2 && rand > 0.9985) color = palette.spark;
      ctx.fillStyle = color;
      ctx.fillRect(c * CELL, r * CELL, DOT, DOT);
    }
  }
}
