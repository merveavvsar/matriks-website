// Piksel (kare kare) çizimler için ortak gürültü yardımcıları: iletişim bölümündeki manzara ve footer'daki "matriks"
// yazısı aynı lekeli doku ve renk eşikleriyle çizilir (kullanıcı isteği, 2026-12-08)

/** Tamsayı koordinattan sabit rastgele değer (0–1) */
export function pixelHash(x: number, y: number) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

/** 2B değer gürültüsü (0–1) */
export function pixelNoise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smooth(x - xi);
  const v = smooth(y - yi);
  const a = pixelHash(xi, yi);
  const b = pixelHash(xi + 1, yi);
  const c = pixelHash(xi, yi + 1);
  const d = pixelHash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** Üç katmanlı gürültü (0–1): büyük lekeler ve içlerinde küçük ayrıntı */
export function pixelFbm(x: number, y: number) {
  return (
    pixelNoise(x, y) * 0.6 +
    pixelNoise(x * 2.1 + 17, y * 2.1 + 5) * 0.3 +
    pixelNoise(x * 4.3 + 3, y * 4.3 + 11) * 0.1
  );
}

/** Piksel renk sırası: koyu, ana, orta, açık, vurgu, parlak */
export const PIXEL_TONES = ["deep", "base", "mid", "light", "accent", "spark"] as const;

/** Gövde pikselinin ton sırası (PIXEL_TONES içinde), lekelerin gürültü değerine göre */
export function pixelTone(n: number) {
  if (n < 0.34) return 0;
  if (n < 0.62) return 1;
  if (n < 0.72) return 2;
  if (n < 0.79) return 3;
  return 4;
}
