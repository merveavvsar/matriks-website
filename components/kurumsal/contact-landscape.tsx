"use client";

import { useEffect, useRef } from "react";
import { pixelFbm, pixelNoise } from "@/lib/pixel-noise";
import { drawTerrain, type TerrainPalette } from "@/lib/pixel-terrain";
import { cn } from "@/lib/utils";

// İletişim bölümünün altındaki piksel (noktalı) manzara (kullanıcı isteği, 2026-12-08; referans: Browserbase iletişim
// sayfası). Sırt çizgisi bir fiyat grafiği gibi: solda yüksek tepe, sağa doğru alçalan, pürüzlü. Sırtın altı 6px'lik
// karelerle dolu; renkler gürültüye göre lekeler hâlinde marka tonlarından (koyu lacivert, mavi, açık mavi, lavanta),
// sırt kenarında dağınık açık noktalar. Sabit tohumla her açılışta aynı görüntü; genişlik değişince yeniden çizilir.
// Canvas CSS değişkeni okuyamaz: renkler tokenlardan çalışma anında okunur. Dekoratif (aria-hidden)
// `variant: "valley"` (IQx indirme bölümü, 2026-12-08): iki yanda yüksek tepeler, ortada alçak vadi (ortadaki yazı ve
// butonlar vadinin üstünde kalır); dar ekranda tepeler alçalır. `cell`: piksel aralığı (kare bir px küçük). `sky`:
// sırtın üstünde, yukarı doğru silikleşen ince noktalı gökyüzü. `amp`: tepe yüksekliğini ekran genişliğinden bağımsız
// sabitler (dar kartlarda). `blend` (sembol detaydaki Qodi Yorumu kartı, 2026-12-09): solda lavanta tonları, sağa doğru
// gökyüzü tonlarına geçer (Qodi'nin lavanta → mavi zemini gibi); aynı çizim lavanta paletiyle ikinci kez yapılır ve
// soldan sağa silikleşen bir maskeyle üstüne bindirilir
export type LandscapeVariant = "slope" | "valley";

// Tohumlu rastgele sayı üreteci (mulberry32)
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Vadi siluetinin profili: IQx indirme bölümünün eski arka plan görselindeki (public/images/iqx/download/bg-1920.jpg)
// dağ sırtı, 97 eşit aralıklı noktada (0–1, görsel yüksekliğinin oranı) okundu (kullanıcı isteği, 2026-12-08): solda
// yüksek tepe ve düzlük, ortada derin vadi ve küçük tümsek, sağda geniş tepe
const VALLEY_PROFILE = [
  0.787, 0.765, 0.733, 0.679, 0.627, 0.614, 0.596, 0.596, 0.596, 0.592, 0.584, 0.572, 0.56, 0.56, 0.568, 0.576,
  0.576, 0.562, 0.532, 0.494, 0.474, 0.474, 0.464, 0.446, 0.398, 0.339, 0.299, 0.281, 0.281, 0.275, 0.255, 0.229,
  0.229, 0.235, 0.229, 0.213, 0.181, 0.135, 0.102, 0.064, 0.026, 0.008, 0, 0.01, 0.034, 0.062, 0.08, 0.068,
  0.022, 0.018, 0.014, 0.038, 0.078, 0.104, 0.124, 0.145, 0.159, 0.177, 0.189, 0.183, 0.181, 0.201, 0.209, 0.221,
  0.249, 0.293, 0.339, 0.382, 0.416, 0.448, 0.476, 0.502, 0.526, 0.546, 0.558, 0.578, 0.594, 0.592, 0.6, 0.606,
  0.602, 0.596, 0.592, 0.59, 0.584, 0.584, 0.576, 0.562, 0.55, 0.536, 0.522, 0.514, 0.51, 0.504, 0.498, 0.492,
  0.488,
];

/** Vadi: görseldeki dağ silueti; `amp` dar ekranda tepeleri alçaltır */
function valleyRidge(x: number, amp: number) {
  const t = Math.min(1, Math.max(0, x)) * (VALLEY_PROFILE.length - 1);
  const i = Math.min(VALLEY_PROFILE.length - 2, Math.floor(t));
  const p = VALLEY_PROFILE[i] + (VALLEY_PROFILE[i + 1] - VALLEY_PROFILE[i]) * (t - i);
  // Piksel kenarı doğal dursun diye çok hafif pürüz
  const rough = (pixelNoise(x * 40, 3) - 0.5) * 0.03;
  return Math.min(1, Math.max(0.06, 0.12 + amp * 0.6 * p + rough));
}

/** Sırt yüksekliği (0–1, yüksekliğin oranı); x 0–1 */
function ridge(x: number) {
  const peak = Math.exp(-(((x - 0.3) / 0.2) ** 2));
  const shoulder = 0.55 * Math.exp(-(((x - 0.1) / 0.09) ** 2));
  const tail = 0.18 + 0.06 * Math.exp(-(((x - 0.92) / 0.08) ** 2));
  const rough = (pixelFbm(x * 9, 1.3) - 0.5) * 0.22 + (pixelNoise(x * 60, 7) - 0.5) * 0.1;
  return Math.min(1, Math.max(0.08, tail + 0.8 * Math.max(peak, shoulder) + rough));
}

// Işık-gölge tonları (koyudan açığa): kullanıcının verdiği gökyüzü tonları (2026-12-08; --color-sky-1…6 token'ları,
// beşinci ton kullanıcının değeriyle #89adcf) ve aralarındaki yakın ara tonlar (kütüphanede yok, kullanıcı yakın
// tonlara izin verdi)
type Palette = TerrainPalette & { sky: string };

// Lavanta karşılığı (koyudan açığa): --color-lavender-1000…200 ve 400 ile 300 arasında yakın bir ara ton
function readLavender(): Palette {
  const root = getComputedStyle(document.documentElement);
  const get = (name: string) => root.getPropertyValue(name).trim();
  return {
    bands: [
      get("--color-lavender-1000"),
      get("--color-lavender-900"),
      get("--color-lavender-800"),
      get("--color-lavender-700"),
      get("--color-lavender-600"),
      get("--color-lavender-500"),
      get("--color-lavender-400"),
      "#c8c2f4",
      get("--color-lavender-300"),
      get("--color-lavender-200"),
    ],
    accent: "#c8c2f4",
    accentLight: get("--color-lavender-300"),
    spark: get("--color-white"),
    sky: get("--color-lavender-400"),
  };
}

function readPalette(): Palette {
  const root = getComputedStyle(document.documentElement);
  const get = (name: string) => root.getPropertyValue(name).trim();
  return {
    bands: [
      get("--color-sky-1"),
      get("--color-sky-2"),
      "#122e59",
      "#1d4a7c",
      get("--color-sky-3"),
      "#4176aa",
      get("--color-sky-4"),
      "#89adcf",
      "#b2cbe2",
      get("--color-sky-6"),
    ],
    accent: "#89adcf",
    accentLight: get("--color-sky-6"),
    spark: get("--color-white"),
    sky: "#89adcf",
  };
}

// Gövde lib/pixel-terrain.ts ile ışık-gölgeli çizilir (ana sayfadaki bej dağla aynı çizim)
function render(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: Palette,
  variant: LandscapeVariant,
  CELL: number,
  sky: boolean,
  ampOverride?: number
) {
  const cols = Math.ceil(width / CELL);
  const rows = Math.ceil(height / CELL);
  const amp = ampOverride ?? (width < 768 ? 0.18 : width < 1024 ? 0.6 : 1);
  const tops = new Int32Array(cols);
  for (let c = 0; c < cols; c++) {
    const x = (c + 0.5) / cols;
    tops[c] = Math.round(rows * (1 - (variant === "valley" ? valleyRidge(x, amp) : ridge(x))));
  }
  if (sky) {
    // Gökyüzü: her ikinci hücrede 1px nokta, sırta yaklaştıkça belirginleşir
    ctx.fillStyle = palette.sky;
    for (let c = 0; c < cols; c += 2) {
      for (let r = 0; r < tops[c] - 2; r += 2) {
        const t = r / Math.max(1, tops[c]);
        ctx.globalAlpha = 0.06 + 0.22 * t * t;
        ctx.fillRect(c * CELL + 1, r * CELL + 1, 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }
  drawTerrain(ctx, cols, rows, tops, CELL, palette, rng(7));
}

function draw(
  canvas: HTMLCanvasElement,
  palette: Palette,
  variant: LandscapeVariant,
  CELL: number,
  sky: boolean,
  amp?: number,
  blend?: Palette
) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  render(ctx, width, height, palette, variant, CELL, sky, amp);
  if (!blend) return;
  // Aynı çizim (aynı tohum) lavanta paletiyle; soldan sağa silikleşerek üste
  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");
  if (!octx) return;
  octx.setTransform(dpr, 0, 0, dpr, 0, 0);
  render(octx, width, height, blend, variant, CELL, sky, amp);
  const fade = octx.createLinearGradient(0, 0, width, 0);
  fade.addColorStop(0, "rgba(0,0,0,1)");
  fade.addColorStop(0.3, "rgba(0,0,0,0.9)");
  fade.addColorStop(0.75, "rgba(0,0,0,0)");
  octx.globalCompositeOperation = "destination-in";
  octx.fillStyle = fade;
  octx.fillRect(0, 0, width, height);
  ctx.drawImage(off, 0, 0, width, height);
}

export function ContactLandscape({
  className,
  variant = "slope",
  cell = 6,
  sky = false,
  amp,
  blend = false,
}: {
  className?: string;
  variant?: LandscapeVariant;
  cell?: number;
  sky?: boolean;
  amp?: number;
  blend?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const palette = readPalette();
    const lavender = blend ? readLavender() : undefined;
    let width = 0;
    const observer = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      if (w === width) return;
      width = w;
      draw(canvas, palette, variant, cell, sky, amp, lavender);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [variant, cell, sky, amp, blend]);

  return <canvas ref={ref} aria-hidden="true" className={cn("block h-full w-full", className)} />;
}
