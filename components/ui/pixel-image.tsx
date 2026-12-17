"use client";

import { useEffect, useRef } from "react";
import { drawTerrain, type TerrainPalette } from "@/lib/pixel-terrain";
import { cn } from "@/lib/utils";

// Bir görselin siluetini iletişim bölümündeki piksel manzarayla aynı çizimle (lib/pixel-terrain: ışık-gölgeli kaya
// dokusu, sırt kenarında dağınık noktalar) çizer (kullanıcı isteği, 2026-12-08: ana sayfa ürünler bölümündeki dağ;
// "aynı tasarım sisteminden çıkmış gibi", renkler farklı). Siluet görselden ve alfa maskesinden okunur (koyu gökyüzü
// boş, dağ dolu). Renkler `tones` ile verilir (CSS değişken adları canvas değişken okuyamadığı için çalışma anında
// çözülür). Görsel kapsayıcıyı esneterek kaplar (img'deki size-full gibi); genişlik değişince yeniden çizilir. Dekoratif
/** Renkler: CSS değişken adları ya da doğrudan renk değerleri (lib/pixel-terrain'deki TerrainPalette ile aynı alanlar) */
export type PixelTones = TerrainPalette;

function load(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function resolve(tones: PixelTones): TerrainPalette {
  const root = getComputedStyle(document.documentElement);
  const get = (name: string) => (name.startsWith("--") ? root.getPropertyValue(name).trim() || name : name);
  return {
    bands: tones.bands.map(get),
    accent: get(tones.accent),
    accentLight: get(tones.accentLight),
    spark: get(tones.spark),
  };
}

function draw(canvas: HTMLCanvasElement, image: HTMLImageElement, mask: HTMLImageElement | null, palette: TerrainPalette, CELL: number, flipX: boolean) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const cols = Math.ceil(width / CELL);
  const rows = Math.ceil(height / CELL);
  // Görseli ızgara boyutuna küçült, maskeyi alfa olarak uygula; her hücrenin dolu oranı = parlaklık × alfa
  const grid = document.createElement("canvas");
  grid.width = cols;
  grid.height = rows;
  const g = grid.getContext("2d", { willReadFrequently: true });
  if (!g) return;
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  // flipX: siluet yatay çevrilir (CSS ile çevirmek ışığın yönünü de ters çevirirdi; ışık hep sol üstten gelir)
  if (flipX) g.setTransform(-1, 0, 0, 1, cols, 0);
  g.drawImage(image, 0, 0, cols, rows);
  if (mask) {
    g.globalCompositeOperation = "destination-in";
    g.drawImage(mask, 0, 0, cols, rows);
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  const data = g.getImageData(0, 0, cols, rows).data;
  const cover = new Float32Array(cols * rows);
  for (let i = 0; i < cover.length; i++) {
    const p = i * 4;
    cover[i] = ((data[p] * 0.3 + data[p + 1] * 0.59 + data[p + 2] * 0.11) / 255) * (data[p + 3] / 255);
  }
  // Dolu oranını görselin kendi parlaklığına göre ölçekle (en parlak %5 tam dolu sayılır)
  const sorted = Array.from(cover).filter((v) => v > 0.01).sort((a, b) => a - b);
  const ref = sorted[Math.floor(sorted.length * 0.95)] || 1;
  for (let i = 0; i < cover.length; i++) cover[i] = Math.min(1, cover[i] / ref);

  // Sırt: her sütunda siluetin başladığı ilk satır. Siluetin bulunamadığı ya da tek tük sıçrayan sütunlar (görselin
  // koyu yerleri) komşulardan doldurulur ki gövdede dikey boşluk şeritleri oluşmasın
  const tops = new Array<number>(cols).fill(-1);
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      if (cover[r * cols + c] > 0.3) {
        tops[c] = r;
        break;
      }
    }
  }
  for (let c = 0; c < cols; c++) {
    if (tops[c] >= 0) continue;
    let l = c - 1;
    while (l >= 0 && tops[l] < 0) l--;
    let rr = c + 1;
    while (rr < cols && tops[rr] < 0) rr++;
    tops[c] = l >= 0 && rr < cols ? Math.round((tops[l] + tops[rr]) / 2) : l >= 0 ? tops[l] : rr < cols ? tops[rr] : rows;
  }
  // 5 sütunluk medyan: tek tük sıçramaları yumuşatır, sırtın pürüzünü korur
  const median = tops.map((_, c) => {
    const w: number[] = [];
    for (let k = -2; k <= 2; k++) w.push(tops[Math.min(cols - 1, Math.max(0, c + k))]);
    return w.sort((a, b) => a - b)[2];
  });
  // 7 sütunluk ortalama: siluetteki keskin basamaklar ışıkta düz çizgi gibi parlamasın
  const smooth = median.map((_, c) => {
    let sum = 0;
    for (let k = -3; k <= 3; k++) sum += median[Math.min(cols - 1, Math.max(0, c + k))];
    return Math.round(sum / 7);
  });

  drawTerrain(ctx, cols, rows, smooth, CELL, palette);
}

export function PixelImage({
  src,
  maskSrc,
  tones,
  cell = 6,
  flipX = false,
  className,
}: {
  src: string;
  maskSrc?: string;
  tones: PixelTones;
  cell?: number;
  flipX?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify(tones);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    let observer: ResizeObserver | null = null;
    const palette = resolve(JSON.parse(key) as PixelTones);
    Promise.all([load(src), maskSrc ? load(maskSrc) : Promise.resolve(null)])
      .then(([image, mask]) => {
        if (cancelled) return;
        let width = 0;
        observer = new ResizeObserver(([entry]) => {
          const w = Math.round(entry.contentRect.width);
          if (w === width) return;
          width = w;
          draw(canvas, image, mask, palette, cell, flipX);
        });
        observer.observe(canvas);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [src, maskSrc, key, cell, flipX]);

  return <canvas ref={ref} aria-hidden="true" className={cn("block h-full w-full", className)} />;
}
