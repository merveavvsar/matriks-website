"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import {
  changeTone,
  formatChange,
  formatFundPrice,
  FundBadge,
} from "@/components/markets/market-summary-tables";
import { SymbolAvatar } from "@/components/shared/symbol-avatar";
import { segmentGroupClass, segmentItemClass } from "@/components/ui/stock-chart-utils/chart-engine";
import type { Fund, OverviewQuote, SectorSummary } from "@/lib/markets-overview";
import { cardSurfaceClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

/** Bölümlerdeki hisse/endeks satırı (sunucuda hazırlanır) */
export type OverviewRow = {
  symbol: string;
  name: string;
  href: string;
  price: number;
  change: number;
  isIndex: boolean;
  /** Günlük işlem hacmi, ₺ (Canlı borsa) */
  volume?: number;
};

export type OverviewQuoteWithSeries = OverviewQuote & { series: number[]; href?: string };

export type MarketsOverviewData = {
  domestic: OverviewQuoteWithSeries[];
  global: OverviewQuoteWithSeries[];
  mostTraded: OverviewRow[];
  indices: OverviewRow[];
  gainers: OverviewRow[];
  losers: OverviewRow[];
  sectorsUp: SectorSummary[];
  sectorsDown: SectorSummary[];
  funds: Fund[];
  /** "Tümünü gör" adresleri */
  links: Record<"mostTraded" | "indices" | "gainers" | "losers" | "sectors" | "funds", string>;
};

const fmt = (v: number, digits = 2) =>
  new Intl.NumberFormat("tr-TR", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);

// --- Ortak parçalar ---

/** Sekmeler (Figma "Widget" 5822:8925 → Segment Control): soluk zeminli hap, seçili sekme açık zeminli ve ince
 *  çerçeveli; yazılar 13/18 Inter Medium (seçili ana renk, diğerleri soluk). `fill`: kartı doldurur, sekmeler eşit
 *  genişlikte */
function Tabs<T extends string>({
  label,
  options,
  value,
  onChange,
  fill,
  className,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  fill?: boolean;
  /** Ek sınıf (ör. soluk zeminli bölümde kap beyaz olsun diye bg-background) */
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(segmentGroupClass, fill ? "grid w-full auto-cols-fr grid-flow-col" : "inline-flex", className)}
    >
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          className={segmentItemClass(o === value)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/** Bölüm kartı (Figma "Widget", 5822:8925): 1px çerçeve, 24px köşe; üstte ve yanlarda 20px, altta 12px. Başlık (17/22
 *  SemiBold) ve karşısında "Tümünü gör" (14/19, ana renk, chevron); 24px altında kartı dolduran sekmeler, 24px altında
 *  satırlar. `inlineTabs`: sekmeler başlığın karşısında. `bare`: çerçevesiz ve iç boşluksuz (Piyasa özeti) */
function Widget({
  title,
  tabs,
  inlineTabs,
  href,
  bare,
  heading: Heading = "h3",
  className,
  children,
}: {
  title: string;
  tabs?: ReactNode;
  inlineTabs?: boolean;
  /** Başlık seviyesi: kartlar satır başlığının (h2) altında h3; Piyasa özeti kendi başına h2 */
  heading?: "h2" | "h3";
  href?: string;
  bare?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section
      aria-labelledby={id}
      className={cn(
        // Kart (Figma "Widget" 5892:9858): 20px köşe, başlık → sekmeler → liste 20px; çerçevesiz (Piyasa özeti) başlık → kartlar
        // 16px (Figma 5894:19665)
        "flex min-w-0 flex-col",
        bare ? "gap-4" : "gap-5",
        !bare && cn("rounded-[20px] border border-secondary-border px-5 pt-5 pb-3", cardSurfaceClass),
        className
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <Heading id={id} className={cn("min-w-0", Heading === "h2" ? groupTitleClass : titleClass)}>
          {title}
        </Heading>
        {href && (
          <a
            href={href}
            aria-label={`${title}: tümünü gör`}
            className="inline-flex shrink-0 items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
          >
            Tümünü gör
            <ChevronRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
          </a>
        )}
        {inlineTabs && tabs}
      </header>
      {!inlineTabs && tabs}
      <div className="flex-1">{children}</div>
    </section>
  );
}

/** Mini gün içi grafiği: çizgi (1.5px) ve altında yön renginde soluklaşan alan */
function Sparkline({ values, up, className }: { values: number[]; up: boolean; className?: string }) {
  const id = useId().replace(/:/g, "");
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const pts = values.map((v, i) => [(i / (values.length - 1)) * 100, 38 - ((v - lo) / (hi - lo || 1)) * 36] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`).join("");
  const tone = up ? "var(--success)" : "var(--error)";
  return (
    <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className={className}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={tone} stopOpacity="0.15" />
          <stop offset="1" stopColor={tone} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line}L100,40L0,40Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={tone} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// Satır (Figma "symbol row", 5892:9942): 12px dikey boşluk, altta 1px kesikli çizgi (sonuncuda yok); 32px logo, 12px yanında üst satır
// (14/19 SemiBold) ve 1px altında alt satır (12/16, ikincil); sağda değişim (13/16 Geist Mono Medium, yön renginde) ve 24px
// yanında fiyat (14/19 SemiBold). Kolonlar alt alta hizalı olsun diye sağdaki değerler sabit genişlikte, sağa yaslı
const rowClass = "flex items-center gap-3 border-b border-dashed border-secondary-border py-3";
// Link satırlarının hover'ı (liste sayfasındaki tablo satırlarıyla aynı, kullanıcı isteği): kartın kenarlarına kadar
// uzanan ikincil zemin (çizgiler içeride kalır); logo/rozet zemini açık renge geçer. Zemin satırın arkasında, kendi
// katmanında (isolate)
const linkRowClass = cn(
  rowClass,
  "group relative isolate before:absolute before:inset-y-0 before:-inset-x-5 before:-z-10 before:bg-background-secondary before:opacity-0 before:transition-opacity hover:before:opacity-100"
);
// Kart başlıkları 17/22 Medium (Figma "Widget" 5892:10753; kullanıcı: her şey Figma'daki gibi)
const titleClass = "text-[17px] leading-[22px] font-medium tracking-[-0.17px] text-foreground";
// Satır başlıkları (Piyasa özeti, Borsa İstanbul, Günün öne çıkanları): sembol detayındaki bölüm başlıklarıyla aynı,
// 18/24 SemiBold (Figma 5894:19666 / 5892:10952)
const groupTitleClass = "text-lg leading-6 font-semibold tracking-[-0.18px] text-foreground";
const listClass = "[&>li:last-child>*]:border-b-0";
const primaryText = "block truncate text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground";
const secondaryText = "mt-px block truncate text-xs leading-4 tracking-[-0.12px] text-foreground-secondary";
// Değişim Figma'daki gibi Geist Mono Medium (kullanıcı isteği; sitede Geist Mono genelde Regular)
const changeClass = "w-[72px] shrink-0 text-right font-mono text-sm leading-[18px] font-medium tabular-nums";
const priceClass =
  "min-w-[76px] shrink-0 text-right text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground tabular-nums";

/** Hisse/endeks satırları (Canlı borsadaki hacim kolonu kaldırıldı, kullanıcı isteği) */
function SymbolRows({ rows }: { rows: OverviewRow[] }) {
  return (
    <ul className={listClass}>
      {rows.map((r) => (
        <li key={r.symbol}>
          <a href={r.href} className={linkRowClass}>
            <SymbolAvatar
              symbol={r.symbol}
              className="size-8 bg-background-muted text-[11px] transition-colors group-hover:bg-background"
            />
            <span className="min-w-0 flex-1">
              <span className={primaryText}>{r.isIndex ? r.name : r.symbol}</span>
              <span className={secondaryText}>{r.isIndex ? r.symbol : r.name}</span>
            </span>
            <span className="flex shrink-0 items-center gap-6 whitespace-nowrap">
              <span className={cn(changeClass, changeTone(r.change))}>{formatChange(r.change)}</span>
              <span className={priceClass}>
                {!r.isIndex && "₺"}
                {fmt(r.price)}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Sektör satırları: ad ve hisse sayısı; sağda değişim (çubuk kaldırıldı, kullanıcı isteği) */
function SectorRows({ rows }: { rows: SectorSummary[] }) {
  return (
    <ul className={listClass}>
      {rows.map((r) => (
        <li key={r.name}>
          <div className={rowClass}>
            <span className="min-w-0 flex-1">
              <span className={primaryText}>{r.name}</span>
              <span className={secondaryText}>{r.count} Hisse</span>
            </span>
            <span className={cn(changeClass, changeTone(r.change))}>{formatChange(r.change)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Piyasa özeti kartı (Figma 5894:19776): soluk zemin (Background Muted), 1px çerçeve (Secondary Border), 16px köşe. Üstte
 *  18px iç boşlukla ad (15/20 Medium, ikincil) ve karşısında değişim (15/18 Geist Mono Medium, yön renginde), 8px altında
 *  değer (20/26 SemiBold); 12px altında kartın iki kenarına kadar uzanan 52px'lik gün içi grafiği, altta 12px (kart 150px). Detay
 *  sayfası olanlar (BIST 100) link. Telefonda 2, masaüstünde 4 sütun (aralarında 16px) */
function QuoteTile({ q }: { q: OverviewQuoteWithSeries }) {
  const up = q.change >= 0;
  const body = (
    <>
      <span className="flex flex-col gap-2 px-[18px] pt-[18px]">
        <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <span className="text-[15px] leading-5 font-medium tracking-[-0.15px] text-foreground-secondary">{q.name}</span>
          <span className={cn("font-mono text-[15px] leading-[18px] font-medium tabular-nums", changeTone(q.change))}>
            {formatChange(q.change)}
          </span>
        </span>
        <span className="text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground tabular-nums">
          {q.unit}
          {fmt(q.price, q.digits)}
        </span>
      </span>
      <Sparkline values={q.series} up={up} className="mt-3 h-[52px] w-full overflow-visible" />
    </>
  );
  const cls = "flex h-full flex-col overflow-hidden rounded-[16px] border border-secondary-border bg-background-muted pb-3";
  return q.href ? (
    <a href={q.href} className={cn(cls, "transition-colors hover:border-primary-border")}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

const PERIODS = ["1 ay", "3 ay", "1 yıl"] as const;
type Period = (typeof PERIODS)[number];
const periodReturn = (f: Fund, p: Period) => (p === "1 ay" ? f.month : p === "3 ay" ? f.quarter : f.year);

/** Fon satırları (Hisseler kartıyla aynı düzen): 32px kod rozeti, fon kodu ve adı; sağda seçili dönemin getirisi ve
 *  birim pay fiyatı. Tüm fonlar Yatırım fonları listesinde */
function FundRows({ rows, period, href }: { rows: Fund[]; period: Period; href: string }) {
  return (
    <ul className={listClass}>
      {rows.map((f) => {
        const v = periodReturn(f, period);
        return (
          <li key={f.code}>
            <a href={href} className={linkRowClass}>
              <FundBadge code={f.code} className="size-8 text-[10px] transition-colors group-hover:bg-background" />
              <span className="min-w-0 flex-1">
                <span className={primaryText}>{f.code}</span>
                <span className={secondaryText}>{f.name}</span>
              </span>
              <span className="flex shrink-0 items-center gap-6 whitespace-nowrap">
                <span className={cn(changeClass, changeTone(v))}>{formatChange(v)}</span>
                <span className={priceClass}>₺{formatFundPrice(f.price)}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Satır başlığı (Piyasa özeti başlığıyla aynı, 20/26 SemiBold) ve 16px altında kartlar (Figma 5892:10954) */
function Group({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className={groupTitleClass}>
        {title}
      </h2>
      {children}
    </section>
  );
}

// --- Sayfa ---

// Piyasa özeti sekmeleri (kullanıcı isteği: "Yurt içi / Yurt dışı" yerine)
const REGIONS = ["Ulusal", "Uluslararası"] as const;
const DIRECTIONS = ["Yükselenler", "Düşenler"] as const;

// Piyasalar genel bakış (kullanıcı isteği; kartlar Figma "Widget" 5822:8925): üç başlıklı satır, aralarında 32px (Figma 5892:9942).
// Piyasa özeti (çerçevesiz, "Tümünü gör"süz, sekmeleri başlığın karşısında); "Borsa İstanbul": Canlı Borsa | Endeksler;
// "Günün öne çıkanları": Hisseler | Sektörler | Fonlar (Fonlarda getiri dönemi sekmesi: hem seçim hem üç kartın
// satırları aynı hizada başlasın diye). Satır başlığı ile kartlar arası 24px, kartlar arası 24px. Her kartın "Tümünü gör"
// linki başlığın karşısında, ilgili liste sayfasına gider (sekmeli kartlarda seçili sekmenin listesi).
export function MarketsOverview({ data }: { data: MarketsOverviewData }) {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("Ulusal");
  const [stockDir, setStockDir] = useState<(typeof DIRECTIONS)[number]>("Yükselenler");
  const [sectorDir, setSectorDir] = useState<(typeof DIRECTIONS)[number]>("Yükselenler");
  const [period, setPeriod] = useState<Period>("1 ay");
  const topFunds = [...data.funds].sort((a, b) => periodReturn(b, period) - periodReturn(a, period)).slice(0, 5);
  const domestic = region === "Ulusal";
  const quotes = domestic ? data.domestic : data.global;

  return (
    <div className="flex flex-col gap-8">
      <Widget
        title="Piyasa özeti"
        heading="h2"
        bare
        inlineTabs
        tabs={<Tabs label="Piyasa bölgesi" options={REGIONS} value={region} onChange={setRegion} />}
      >
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {quotes.map((q) => (
            <li key={q.symbol}>
              <QuoteTile q={q} />
            </li>
          ))}
        </ul>
      </Widget>

      <Group title="Borsa İstanbul">
        <div className="grid gap-4 md:grid-cols-2">
          <Widget title="Canlı Borsa" href={data.links.mostTraded}>
            <SymbolRows rows={data.mostTraded} />
          </Widget>
          <Widget title="Endeksler" href={data.links.indices}>
            <SymbolRows rows={data.indices} />
          </Widget>
        </div>
      </Group>

      <Group title="Günün öne çıkanları">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Widget
            title="Hisseler"
            href={stockDir === "Yükselenler" ? data.links.gainers : data.links.losers}
            tabs={<Tabs fill label="Hisse yönü" options={DIRECTIONS} value={stockDir} onChange={setStockDir} />}
          >
            <SymbolRows rows={stockDir === "Yükselenler" ? data.gainers : data.losers} />
          </Widget>
          <Widget
            title="Sektörler"
            href={data.links.sectors}
            tabs={<Tabs fill label="Sektör yönü" options={DIRECTIONS} value={sectorDir} onChange={setSectorDir} />}
          >
            <SectorRows rows={sectorDir === "Yükselenler" ? data.sectorsUp : data.sectorsDown} />
          </Widget>
          <Widget
            title="Fonlar"
            href={data.links.funds}
            tabs={<Tabs fill label="Getiri dönemi" options={PERIODS} value={period} onChange={setPeriod} />}
          >
            <FundRows rows={topFunds} period={period} href={data.links.funds} />
          </Widget>
        </div>
      </Group>
    </div>
  );
}

// Haber sayfası ve diğer sayfalar için: kart iskeleti, sekmeler ve Hisseler kartı (Piyasalar sayfasındakiyle aynı)
export { Widget, Tabs };

/** Hisseler kartı (Yükselenler / Düşenler sekmeli): Piyasalar sayfasındaki kartın aynısı, başka sayfalarda kullanım için */
export function StocksWidget({
  gainers,
  losers,
  gainersHref,
  losersHref,
  className,
}: {
  gainers: OverviewRow[];
  losers: OverviewRow[];
  gainersHref: string;
  losersHref: string;
  className?: string;
}) {
  const [dir, setDir] = useState<(typeof DIRECTIONS)[number]>("Yükselenler");
  const up = dir === "Yükselenler";
  return (
    <Widget
      title="Hisseler"
      href={up ? gainersHref : losersHref}
      className={className}
      tabs={<Tabs fill label="Hisse yönü" options={DIRECTIONS} value={dir} onChange={setDir} />}
    >
      <SymbolRows rows={up ? gainers : losers} />
    </Widget>
  );
}
