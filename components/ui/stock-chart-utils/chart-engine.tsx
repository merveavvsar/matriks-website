"use client";

// Hisse grafiği için yardımcılar (21st.dev "portfolio-chart" bileşeninin beklediği chart-engine'in
// projeye uyarlanmış hali; orijinal dosya paylaşılmadığı için yeniden yazıldı).
// Renkler token'lardan: yükseliş --success, düşüş --error, yüzey --background-primary.

import * as React from "react";
import { cn } from "@/lib/utils";

export const UP = "var(--success)";
export const DOWN = "var(--error)";
export const SURFACE = "var(--background-primary)";
export const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

export type Point = { x: number; y: number };

/** Deterministik rastgele sayı üreteci (aynı tohum → aynı seri; SSR/istemci uyumlu) */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Monoton kübik eğri (Fritsch–Carlson): tepe/dip noktalarını aşmadan yumuşak çizgi */
export function monotonePath(points: Point[]) {
  const n = points.length;
  if (!n) return "";
  if (n === 1) return `M${points[0].x},${points[0].y}`;
  const dx: number[] = [];
  const slope: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    dx.push(points[i + 1].x - points[i].x);
    slope.push((points[i + 1].y - points[i].y) / (dx[i] || 1));
  }
  const m: number[] = [slope[0]];
  for (let i = 1; i < n - 1; i += 1) {
    m.push(slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2);
  }
  m.push(slope[n - 2]);
  for (let i = 0; i < n - 1; i += 1) {
    if (slope[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / slope[i];
    const b = m[i + 1] / slope[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * slope[i];
      m[i + 1] = t * b * slope[i];
    }
  }
  let d = `M${points[0].x.toFixed(2)},${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i += 1) {
    const p = points[i];
    const q = points[i + 1];
    const h = dx[i] / 3;
    d += `C${(p.x + h).toFixed(2)},${(p.y + m[i] * h).toFixed(2)} ${(q.x - h).toFixed(2)},${(q.y - m[i + 1] * h).toFixed(2)} ${q.x.toFixed(2)},${q.y.toFixed(2)}`;
  }
  return d;
}

/** Eksen için "yuvarlak" ara değerler */
export function niceTicks(lo: number, hi: number, count = 4) {
  const span = hi - lo;
  if (!(span > 0)) return [lo];
  const raw = span / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(Number(v.toFixed(10)));
  return out;
}

const TZ = "Europe/Istanbul";
const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num0 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

export const formatPrice = (v: number, currency = true) => `${currency ? "₺" : ""}${num2.format(v)}`;
// Eksende tam sayılar ondalıksız (Figma: 300, 290 …)
export const formatAxisPrice = (v: number) =>
  Math.abs(v) >= 1000 || Number.isInteger(v) ? num0.format(v) : num2.format(v);
// İşaret yüzdeden önce (Figma: +%1,23)
export const formatSignedPct = (v: number) => `${v >= 0 ? "+" : "−"}%${num2.format(Math.abs(v))}`;

export const DATE_FULL = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: TZ,
});
export const DATE_SHORT = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", timeZone: TZ });
export const MONTH_YEAR = new Intl.DateTimeFormat("tr-TR", { month: "short", year: "2-digit", timeZone: TZ });
export const TIME = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: TZ });
export const DATE_TIME = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TZ,
});

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}

export function useElementWidth<T extends HTMLElement>() {
  const ref = React.useRef<T | null>(null);
  const [width, setWidth] = React.useState(0);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/** Sayı dizisini hedefe doğru yumuşakça taşır (eksen aralığı değişince) */
export function useTween(target: number[], { duration = 500, enabled = true } = {}) {
  const [value, setValue] = React.useState(target);
  const fromRef = React.useRef(target);
  const key = target.join(",");
  React.useEffect(() => {
    const to = key.split(",").map(Number);
    if (!enabled) {
      fromRef.current = to;
      setValue(to);
      return;
    }
    const from = fromRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const e = 1 - (1 - p) ** 3;
      const next = to.map((t, i) => (from[i] ?? t) + (t - (from[i] ?? t)) * e);
      fromRef.current = next;
      setValue(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, duration, enabled]);
  return value;
}

/** Klavyeyle grafikte gezinme: ←/→ bir adım, Home/End uçlar, Esc çıkış */
export function useHoverIndexKeys({
  count,
  setIndex,
}: {
  count: number;
  setIndex: React.Dispatch<React.SetStateAction<number | null>>;
}) {
  return (e: React.KeyboardEvent) => {
    const clamp = (i: number) => Math.max(0, Math.min(count - 1, i));
    if (e.key === "ArrowLeft") setIndex((i) => clamp((i ?? count - 1) - 1));
    else if (e.key === "ArrowRight") setIndex((i) => clamp((i ?? count - 1) + 1));
    else if (e.key === "Home") setIndex(0);
    else if (e.key === "End") setIndex(count - 1);
    else if (e.key === "Escape") setIndex(null);
    else return;
    e.preventDefault();
  };
}

/** Çizgi çizilme / alan belirme animasyonları */
export function Keyframes() {
  return (
    <style>{`
      @keyframes stock-chart-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
      @keyframes stock-chart-fade { from { opacity: 0; } to { opacity: 1; } }
    `}</style>
  );
}

/** Rakamları dikey kaydırarak değiştiren sayı.
 *  Hücreler 1.6em (dışta -0.3em marjla telafi): başlık fontunun (Georgia yedeği) eski stil rakamları satır altına sarkıyor,
 *  1em hücrede komşu rakamın ucu görünüyordu. */
export function RollingNumber({
  value,
  format,
  animate = true,
  className,
}: {
  value: number;
  format: (v: number) => string;
  animate?: boolean;
  className?: string;
}) {
  const text = format(value);
  return (
    <span className={cn("-my-[0.3em] inline-flex leading-[1.6em] tabular-nums", className)} aria-label={text}>
      {[...text].map((ch, i) => {
        const digit = ch >= "0" && ch <= "9" ? Number(ch) : null;
        if (digit == null) {
          return (
            <span key={`${i}-${ch}`} aria-hidden="true">
              {ch}
            </span>
          );
        }
        return (
          <span
            key={`${text.length - i}`}
            aria-hidden="true"
            className="relative inline-block h-[1.6em] overflow-hidden"
          >
            <span className="invisible">0</span>
            <span
              className="absolute inset-x-0 top-0 flex flex-col"
              style={{
                transform: `translateY(-${digit * 10}%)`,
                transition: animate ? `transform 500ms ${EASE}` : undefined,
              }}
            >
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="h-[1.6em]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export type ChartRange = {
  /** Görünen etiket (1G, 1H, 1A…) */
  label: string;
  /** Erişilebilir ad */
  name: string;
};

/** Segmentli seçicinin kabı ve öğesi (grafik aralığı, Dip-Zirve dönemi …; Figma 5279:9599 güncellemesi): 13/18 Inter
 *  Medium, yanlarda 14px, üstte ve altta 7px; seçili olmayanlar soluk (Text Muted). Renkler zemine göre (--segment-*):
 *  açık zeminde soluk kap + beyaz seçili; soluk zeminde (lib/stock-layout mutedSurfaceClass) beyaz kap + soluk seçili
 *  (Figma 5894:19820) */
export const segmentGroupClass =
  "items-center gap-1 rounded-full border-[0.5px] border-secondary-border bg-[var(--segment-bg,var(--background-muted))] p-[3px]";
export const segmentItemClass = (active: boolean) =>
  cn(
    "cursor-pointer rounded-full border px-3.5 py-[7px] text-[13px] leading-[18px] font-medium tracking-[-0.13px] whitespace-nowrap transition-colors",
    active
      ? "border-secondary-border bg-[var(--segment-active-bg,var(--background-primary))] text-foreground"
      : "border-transparent text-foreground-muted hover:text-foreground"
  );

export function RangeSelector({
  ranges,
  value,
  onChange,
  label = "Grafik aralığı",
  className,
}: {
  ranges: ChartRange[];
  className?: string;
  value: string;
  onChange: (label: string) => void;
  /** Grubun erişilebilir adı (gelir tablosunda "Dönem türü") */
  label?: string;
}) {
  // Segmentli seçici (Figma "Segment Control"): soluk zemin (Background Muted), tam yuvarlak, 3px iç boşluk, öğeler arası
  // 4px; seçili aralık açık zeminli ve ince çerçeveli
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(segmentGroupClass, "inline-flex flex-wrap", className)}
    >
      {ranges.map((r) => {
        const active = r.label === value;
        return (
          <button
            key={r.label}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={r.name}
            onClick={() => onChange(r.label)}
            className={segmentItemClass(active)}
          >
            {r.label}
          </button>
        );
      })}
    </div>
  );
}
