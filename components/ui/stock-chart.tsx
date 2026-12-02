"use client";

// Hisse fiyat grafiği: 21st.dev "PortfolioChart" bileşeninden uyarlandı.
// Portföy değeri/maliyet yerine fiyat ve referans çizgisi (1G'de önceki kapanış, diğer aralıklarda
// aralığın ilk değeri); drawdown paneli kaldırıldı, metinler Türkçe, renkler token'lardan.
import * as React from "react";
import { cn } from "@/lib/utils";
import { getSeries, tickSize, type SeriesPoint } from "@/lib/stock-data";
import type { MarketCard } from "@/lib/market";
import {
  DATE_FULL,
  DATE_SHORT,
  DATE_TIME,
  DOWN,
  EASE,
  Keyframes,
  MONTH_YEAR,
  RangeSelector,
  RollingNumber,
  SURFACE,
  TIME,
  UP,
  formatAxisPrice,
  formatPrice,
  formatSignedPct,
  monotonePath,
  niceTicks,
  useElementWidth,
  useHoverIndexKeys,
  usePrefersReducedMotion,
  useTween,
  type ChartRange,
} from "@/components/ui/stock-chart-utils/chart-engine";

type RangeDef = ChartRange & {
  source: "intraday" | "week" | "daily";
  /** Günlük seride son kaç işlem günü (yoksa tamamı) */
  bars?: number;
  /** Yılbaşından beri */
  ytd?: boolean;
  /** Hover/eksen tarih biçimi */
  format: Intl.DateTimeFormat;
  axis: Intl.DateTimeFormat;
};

const RANGES: RangeDef[] = [
  {
    label: "1G",
    name: "1 gün",
    source: "intraday",
    format: TIME,
    axis: TIME,
  },
  {
    label: "1H",
    name: "1 hafta",
    source: "week",
    format: DATE_TIME,
    axis: DATE_SHORT,
  },
  {
    label: "1A",
    name: "1 ay",
    source: "daily",
    bars: 22,
    format: DATE_FULL,
    axis: DATE_SHORT,
  },
  {
    label: "6A",
    name: "6 ay",
    source: "daily",
    bars: 130,
    format: DATE_FULL,
    axis: MONTH_YEAR,
  },
  {
    label: "1Y",
    name: "1 yıl",
    source: "daily",
    bars: 252,
    format: DATE_FULL,
    axis: MONTH_YEAR,
  },
];

// Figma "Symbol Chart" (5279:9613): 300px'lik çizim alanı; sağda 12px boşlukla 22px'lik fiyat ekseni, altta 8px
// boşlukla saat ekseni (12/14 Geist Mono)
const PAD = { top: 0, right: 34, bottom: 22, left: 0 };

/** BIST pay piyasası sürekli işlem saatleri (hafta içi 10:00–18:00, İstanbul saati). TODO: resmî tatiller ve yarım
 *  günler veri servisinden gelecek */
function isMarketOpen(now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Istanbul",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  if (get("weekday") === "Sat" || get("weekday") === "Sun") return false;
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  return minutes >= 10 * 60 && minutes < 18 * 60;
}

/** Piyasa durumu (Figma "Market Status", 5894:19551): 16px ikon ve 4px yanında 14/19 soluk metin; açıkken turuncu güneş
 *  (sun-02), kapalıyken soluk ay. Saat istemcide okunur (sunucu çıktısıyla çakışmasın diye ilk boyamada boş), dakikada bir
 *  güncellenir */
function MarketStatus() {
  const [open, setOpen] = React.useState<boolean | null>(null);
  React.useEffect(() => {
    const tick = () => setOpen(isMarketOpen(new Date()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  if (open == null) return null;
  return (
    <span className="flex items-center gap-1 px-0.5 text-sm leading-[19px] tracking-[-0.14px] whitespace-nowrap text-foreground-muted">
      {open ? (
        <svg aria-hidden="true" viewBox="0 0 16.2 16.2" fill="none" className="size-4 shrink-0 text-orange-600">
          <circle cx="8.09" cy="8.07" r="4.05" fill="currentColor" />
          <path
            d="M8.1 1.26V.75m0 14.7v-.51m6.84-6.84h.51M.75 8.1h.51m11.68-4.84.36-.36M2.9 13.3l.36-.36m9.68 0 .36.36M2.9 2.9l.36.36"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4 shrink-0">
          <path
            d="M13.6 9.9A5.8 5.8 0 0 1 6.1 2.4a5.8 5.8 0 1 0 7.5 7.5Z"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {open ? "Piyasa Açık" : "Piyasa Kapalı"}
    </span>
  );
}

export interface StockChartProps {
  stock: MarketCard;
  /** Fiyatın önünde ₺ (endekslerde yok) */
  currency?: boolean;
  height?: number;
  /** Fiyatın üstünde (örnekteki "Portfolio" etiketinin yerinde): sembol görseli, sembol ve ad */
  title?: React.ReactNode;
  className?: string;
}

export function StockChart({ stock, currency = true, height = 322, title, className }: StockChartProps) {
  const reduce = usePrefersReducedMotion();
  const [wrapRef, width] = useElementWidth<HTMLDivElement>();
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const [rangeLabel, setRangeLabel] = React.useState("1G");
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null);

  const series = React.useMemo(() => getSeries(stock), [stock]);
  const range = RANGES.find((r) => r.label === rangeLabel) ?? RANGES[0];

  const view: SeriesPoint[] = React.useMemo(() => {
    const data = series[range.source];
    if (range.ytd) {
      const year = new Date(data[data.length - 1].t).getUTCFullYear();
      const from = data.findIndex((p) => new Date(p.t).getUTCFullYear() === year);
      return data.slice(Math.max(0, from - 1));
    }
    if (range.bars == null || range.bars >= data.length) return data;
    return data.slice(data.length - range.bars - 1);
  }, [series, range]);

  const n = view.length;
  // Referans: 1G'de önceki kapanış, diğerlerinde aralığın başı
  const reference = range.source === "intraday" ? series.prevClose : view[0].value;

  const w = Math.max(width, 260);
  const h = height;
  const x0 = PAD.left;
  const x1 = w - PAD.right;
  const plotW = Math.max(1, x1 - x0);
  const top = PAD.top;
  const bottom = h - PAD.bottom;

  const step = plotW / Math.max(n - 1, 1);
  const cx = React.useCallback((i: number) => x0 + step * i, [x0, step]);

  const rawDomain = React.useMemo(() => {
    let lo = reference;
    let hi = reference;
    for (const p of view) {
      lo = Math.min(lo, p.value);
      hi = Math.max(hi, p.value);
    }
    const pad = (hi - lo) * 0.08 || hi * 0.01;
    return [lo - pad, hi + pad];
  }, [view, reference]);

  const [dLo, dHi] = useTween(rawDomain, { duration: 520, enabled: !reduce });
  const y = React.useCallback(
    (v: number) => bottom - ((v - dLo) / (dHi - dLo || 1)) * (bottom - top),
    [dLo, dHi, bottom, top]
  );

  const path = React.useMemo(() => monotonePath(view.map((p, i) => ({ x: cx(i), y: y(p.value) }))), [view, cx, y]);
  const valueTicks = React.useMemo(() => niceTicks(dLo, dHi, 4), [dLo, dHi]);
  const timeTicks = React.useMemo(() => {
    const want = Math.max(2, Math.min(6, Math.floor(plotW / 110)));
    const gap = Math.max(1, Math.floor((n - 1) / (want - 1)));
    const out: number[] = [];
    for (let i = 0; i < n - gap / 2; i += gap) out.push(i);
    return out;
  }, [n, plotW]);

  const latest = view[n - 1];
  const active = hoverIndex != null ? view[hoverIndex] : latest;
  const diff = active.value - reference;
  const pct = (diff / reference) * 100;
  const up = diff >= 0;
  const tone = up ? UP : DOWN;
  const lineTone = latest.value >= reference ? UP : DOWN;
  // Fiyatın altındaki günlük veriler (aralıktan bağımsız). Alış/satış son fiyat ve bir üst kademe (geçici)
  const bid = stock.price;
  const ask = stock.price + tickSize(stock.price);

  const onKeyDown = useHoverIndexKeys({ count: n, setIndex: setHoverIndex });
  const onMove = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const x = ((clientX - box.left) / box.width) * w;
    setHoverIndex(Math.max(0, Math.min(n - 1, Math.round((x - x0) / step))));
  };

  const uid = React.useId().replace(/:/g, "");
  const ready = width > 0;

  return (
    <div className={cn("flex w-full flex-col", className)}>
      <Keyframes />

      {/* Grafik başlığı (Figma "Symbol Chart"): üstte sembol ve karşısında aralık seçimi; 32px altında fiyat (35/44
          SemiBold), yanında değişim (15/18 Geist Mono), saat ve piyasa durumu (aralarında 8px); 8px altında bilgi satırı (13/16 Geist Mono, aralarında 24px) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">{title}</div>
        <RangeSelector
          className="shrink-0 self-start sm:self-auto"
          ranges={RANGES}
          value={rangeLabel}
          onChange={(label) => {
            setHoverIndex(null);
            setRangeLabel(label);
          }}
        />
      </div>
      <div className="mt-8 flex min-h-11 flex-wrap items-end gap-x-3 gap-y-1">
        <RollingNumber
          value={active.value}
          format={(v) => formatPrice(v, currency)}
          animate={!reduce}
          className="font-sans text-[35px] leading-[44px] font-semibold tracking-[-1px] text-foreground"
        />
        <span className="flex items-center gap-2 py-2">
          {/* Figma'da Geist Mono Medium; kural gereği Regular */}
          <span className="font-mono text-[15px] leading-[18px] font-medium tabular-nums" style={{ color: tone }}>
            {up ? "+" : "−"}
            {formatPrice(Math.abs(diff), false)} ({formatSignedPct(pct)})
          </span>
          <span className="text-sm leading-[19px] tracking-[-0.14px] text-foreground-muted tabular-nums">
            {range.format.format(active.t)}
          </span>
          <MarketStatus />
        </span>
      </div>
      <p className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[13px] leading-4 tabular-nums">
        <span className="flex gap-1.5 text-foreground-muted">
          Önceki kapanış <span className="text-foreground">{formatPrice(series.prevClose, currency)}</span>
        </span>
        {/* Endekslerde alış/satış yok */}
        {currency && (
          <>
            <span className="flex gap-1.5 text-foreground-muted">
              Alış <span className="text-foreground">{formatPrice(bid)}</span>
            </span>
            <span className="flex gap-1.5 text-foreground-muted">
              Satış <span className="text-foreground">{formatPrice(ask)}</span>
            </span>
          </>
        )}
        <span className="flex gap-1.5 text-foreground-muted">
          Hacim <span className="text-foreground">₺{formatPrice(series.volume, false)} Mn</span>
        </span>
      </p>

      <div ref={wrapRef} className="relative mt-8 w-full text-foreground-muted" style={{ height }}>
        {ready && (
          <svg
            ref={svgRef}
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            className="block w-full touch-pan-y overflow-visible outline-none select-none"
            role="img"
            aria-label={`${stock.name} fiyat grafiği, ${range.name}: ${formatPrice(latest.value, currency)}, ${formatSignedPct(((latest.value - reference) / reference) * 100)}`}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onBlur={() => setHoverIndex(null)}
            onPointerMove={(e) => onMove(e.clientX)}
            onPointerDown={(e) => onMove(e.clientX)}
            onPointerLeave={() => setHoverIndex(null)}
          >
            <defs>
              <linearGradient id={`${uid}-fill`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: lineTone, stopOpacity: 0.14 }} />
                <stop offset="100%" style={{ stopColor: lineTone, stopOpacity: 0 }} />
              </linearGradient>
            </defs>

            {/* Sağ eksen */}
            <g className="font-mono">
              {valueTicks.map((tick) => {
                const ty = y(tick);
                if (ty < top - 1 || ty > bottom + 1) return null;
                return (
                  <text
                    key={tick}
                    x={x1 + 12}
                    y={ty}
                    dominantBaseline="middle"
                    fontSize={12}
                    fill="currentColor"
                    className="tabular-nums"
                  >
                    {formatAxisPrice(tick)}
                  </text>
                );
              })}
            </g>

            {/* Referans çizgisi (örnekteki kesikli çizgi) */}
            <line
              x1={x0}
              x2={x1}
              y1={y(reference)}
              y2={y(reference)}
              stroke="currentColor"
              strokeOpacity={0.6}
              strokeDasharray="6 6"
              shapeRendering="crispEdges"
            />

            <g key={rangeLabel}>
              <path
                d={`${path}L${cx(n - 1)},${bottom}L${cx(0)},${bottom}Z`}
                fill={`url(#${uid}-fill)`}
                style={reduce ? undefined : { animation: "stock-chart-fade 560ms ease-out both" }}
              />
              <path
                d={path}
                fill="none"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                style={{
                  stroke: lineTone,
                  ...(reduce
                    ? {}
                    : {
                        strokeDasharray: 1,
                        animation: `stock-chart-draw 900ms ${EASE} both`,
                      }),
                }}
              />
            </g>

            {/* Alt eksen */}
            <g className="font-mono">
              {timeTicks.map((i) => (
                <text
                  key={i}
                  x={Math.max(x0 + 20, Math.min(x1 - 20, cx(i)))}
                  y={bottom + 15}
                  textAnchor="middle"
                  fontSize={12}
                  fill="currentColor"
                  className="tabular-nums"
                >
                  {range.axis.format(view[i].t)}
                </text>
              ))}
            </g>

            {hoverIndex != null && (
              <g>
                <line
                  x1={cx(hoverIndex)}
                  x2={cx(hoverIndex)}
                  y1={top}
                  y2={bottom}
                  stroke="currentColor"
                  strokeOpacity={0.5}
                  strokeDasharray="3 3"
                />
                <circle
                  cx={cx(hoverIndex)}
                  cy={y(view[hoverIndex].value)}
                  r={4.5}
                  strokeWidth={2}
                  style={{ fill: SURFACE, stroke: lineTone }}
                />
              </g>
            )}
          </svg>
        )}
      </div>
    </div>
  );
}

export default StockChart;
