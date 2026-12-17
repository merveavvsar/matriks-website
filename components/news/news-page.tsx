"use client";

import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Play } from "lucide-react";
import { StocksWidget, Tabs, Widget, type OverviewRow } from "@/components/markets/markets-overview";
import { PillTabs } from "@/components/shared/pill-tabs";
import { AdSlot, LatestNewsCard, NewsMeta, Thumb } from "@/components/news/news-ui";
import { SymbolAvatar } from "@/components/shared/symbol-avatar";
import { Marquee } from "@/components/ui/cinematic-logo-cloud-utils/marquee";
import {
  agendaNews,
  breakingNews,
  brokerRecs,
  econEvents,
  featuredNews,
  latestNews,
  MODEL_PORTFOLIO_AGENTS,
  modelPortfolioTop,
  NEWS_CATEGORIES,
  newsPath,
  reports,
  sectorNews,
  specialNews,
  surveys,
  TODAY,
  videos,
  type CompanyNews,
  type EconEvent,
  type NewsArticle,
  type Video,
} from "@/lib/news";
import { dataHeadRowClass, dataRowClass, dataTableClass, mutedSurfaceClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

export type CompanyNewsWithStock = CompanyNews & { name: string; change: number | null };

export type NewsPageData = {
  gainers: OverviewRow[];
  losers: OverviewRow[];
  gainersHref: string;
  losersHref: string;
  companyNews: CompanyNewsWithStock[];
  /** Sektör endekslerinin günlük değişimi (XBANK …) */
  indexChanges: Record<string, number>;
  /** Sembol → şirket adı (model portföy tablosu) */
  stockNames: Record<string, string>;
};

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatChange = (v: number) => `${v >= 0 ? "+" : "−"}%${num2.format(Math.abs(v))}`;

// --- Ortak parçalar ---

const containerClass = "mx-auto w-full max-w-[calc(1232px+2*var(--container-padding))] px-(--container-padding)";
const sectionTitleClass = "text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground";
const titleLinkClass =
  "inline-flex shrink-0 items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80";

/** Bölüm başlığı (sembol detayındaki "Şirket Haberleri" gibi: 20/26 SemiBold) ve karşısında link */
function SectionHeader({
  id,
  title,
  link,
  children,
}: {
  id: string;
  title: string;
  link?: { label: string; href: string; external?: boolean };
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <h2 id={id} className={sectionTitleClass}>
        {title}
      </h2>
      {children}
      {link && (
        <a
          href={link.href}
          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={titleLinkClass}
        >
          {link.label}
          {link.external ? (
            <ExternalLink aria-hidden="true" strokeWidth={1.75} className="size-4" />
          ) : (
            <ChevronRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
          )}
        </a>
      )}
    </div>
  );
}

// --- 2. Son dakika ---

/** Son dakika şeridi (çerçevesiz, soluk zemin — Background Muted; kullanıcı isteği): solda kırmızı (Error) "Son dakika" rozeti ve yanıp sönen nokta; yanında kayan başlıklar (saat
 *  Geist Mono, soluk; aralarında nokta). Üzerine gelince durur */
function BreakingNews() {
  return (
    <section
      aria-label="Son dakika"
      // Kategori sekmelerinin 36px altında (Figma güncellemesi, 2026-12-10; önce 24px)
      className="mt-9 flex h-12 items-center gap-3 overflow-hidden rounded-full bg-(--color-orange-500-a10) pl-1.5"
    >
      {/* Figma 5858:9818: şerit turuncu %15, rozet dolu turuncu (Warning, orange 500), beyaz nokta + yazı, kırmızı ping */}
      <span className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-(--color-orange-500) px-3.5 text-[13px] leading-[18px] font-semibold tracking-[-0.13px] text-(--color-white)">
        <span aria-hidden="true" className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-(--color-red-600) opacity-60 motion-reduce:hidden" />
          <span className="relative size-2 rounded-full bg-(--color-white)" />
        </span>
        Son dakika
      </span>
      <Marquee speed={70} gap={40} className="min-w-0 flex-1">
        {breakingNews.map(([id, title, , , time]) => (
          <a
            key={id}
            href={newsPath(id, title)}
            className="flex shrink-0 items-center gap-2 text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap text-foreground transition-colors hover:text-primary"
          >
            <span className="font-mono text-xs text-foreground-muted tabular-nums">{time}</span>
            {title}
            <span aria-hidden="true" className="ml-8 size-1 rounded-full bg-foreground-dimmed" />
          </a>
        ))}
      </Marquee>
    </section>
  );
}

// --- 3. Öne çıkanlar ---

const AUTOPLAY_MS = 7000;

/** Öne çıkanlar: solda manşet (16:9 görsel, 24px köşe; okla ya da numarayla geçilir, 7 sn'de bir kendiliğinden ilerler,
 *  üzerine gelince durur), altında renkli kategori · tarih · saat ve başlık (32/38 SemiBold). Sağda "Gündem": manşettekilerden farklı
 *  5 haberlik numaralı liste */
function Featured({ items }: { items: NewsArticle[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = items.length;
  const current = items[Math.min(index, count - 1)];

  useEffect(() => setIndex(0), [items]);
  useEffect(() => {
    if (paused || count < 2) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, count]);

  if (!current) return null;
  const go = (d: number) => setIndex((i) => (i + d + count) % count);
  const arrowClass =
    "absolute top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-(--color-white) text-(--color-grey-1100) shadow-[0_4px_16px_color-mix(in_srgb,var(--color-grey-1100)_16%,transparent)] transition-transform hover:scale-105";

  return (
    <section
      aria-labelledby="one-cikanlar"
      className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <h2 id="one-cikanlar" className="sr-only">
        Öne çıkanlar
      </h2>
      {/* Beyaz kart: sayfa zemini artık soluk (Figma güncellemesi, 2026-12-10) */}
      <article className="flex min-w-0 flex-col gap-5 rounded-[24px] border border-secondary-border bg-background p-4 md:p-6">
        <div className="relative">
          <a href={current.href} className="group block" aria-label={current.title}>
            <Thumb src={current.image} className="aspect-video w-full rounded-[20px]" />
          </a>
          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Önceki haber"
                onClick={() => go(-1)}
                className={cn(arrowClass, "left-4")}
              >
                <ChevronLeft aria-hidden="true" strokeWidth={2} className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Sonraki haber"
                onClick={() => go(1)}
                className={cn(arrowClass, "right-4")}
              >
                <ChevronRight aria-hidden="true" strokeWidth={2} className="size-5" />
              </button>
            </>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-[11px]">
          {/* Künye: renkli kategori · tarih · saat (sitedeki tüm haber listeleriyle aynı) */}
          <NewsMeta category={current.category} time={current.time} />
          {/* Başlık tek satır, sığmazsa "…" (Figma) */}
          <h3 className="truncate text-[26px] leading-8 font-semibold tracking-[-0.8px] text-foreground md:text-[32px] md:leading-[38px] md:tracking-[-1px]">
            <a href={current.href} title={current.title} className="transition-colors hover:text-foreground-secondary">
              {current.title}
            </a>
          </h3>
        </div>
        {count > 1 && (
          <div role="tablist" aria-label="Manşet haberleri" className="mt-1 flex gap-2">
            {items.map((n, i) => (
              <button
                key={n.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`${i + 1}. haber`}
                onClick={() => setIndex(i)}
                className={cn(
                  "grid size-9 cursor-pointer place-items-center rounded-full border font-mono text-[13px] leading-4 transition-colors",
                  i === index
                    ? "border-transparent bg-strong text-on-strong"
                    : "border-secondary-border text-foreground-secondary hover:text-foreground"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </article>

      {/* Son Haberler (Figma 5858:9859): slider'dakilerden farklı 5 haber; kart manşet kartıyla aynı boyda (stretch) */}
      <LatestNewsCard items={agendaNews} stretch />
    </section>
  );
}

// --- 4. Videolar (koyu) ---

/** Oynat rozeti (48px beyaz daire içinde üçgen); hover'da hafif büyür */
function PlayBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-(--color-white) text-(--color-grey-1100) shadow-[0_8px_24px_color-mix(in_srgb,var(--color-grey-1100)_30%,transparent)] transition-transform duration-300 group-hover:scale-110",
        className
      )}
    >
      <Play className="size-5 translate-x-px fill-current" />
    </span>
  );
}

const durationClass =
  "absolute right-3 bottom-3 rounded-full bg-[color-mix(in_srgb,var(--color-grey-1100)_70%,transparent)] px-2 py-0.5 font-mono text-[11px] leading-[14px] text-(--color-white) tabular-nums";

/** Video tür etiketi renkleri, kart sırasına göre (Figma 5858:11047: Warning, Lavender 400, Success, Yellow 500) */
const videoKindColors = ["text-warning", "text-(--color-lavender-400)", "text-success", "text-(--color-yellow-500)"];

/** Video kartı (Figma 5864:11244): 1px çerçeveli (Secondary Border) kart, 24px köşe, 20px iç boşluk; 16:9 görsel (16px
 *  köşe, ortada 48px oynat rozeti, sağ altta süre), 16px altında tür (13/16 Geist Mono, sıraya göre renk), 16px altında
 *  başlık (14/19 SemiBold, 2 satır), 16px altında "Hemen izle" text link (14/19, Primary, 20px ok). Kartın tamamı link */
function VideoCard({ v, color }: { v: Video; color: string }) {
  return (
    <a
      href={v.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col gap-4 rounded-[24px] border border-secondary-border p-5 transition-colors hover:border-primary-border"
    >
      <span className="relative block">
        <Thumb src={v.image} className="aspect-video w-full rounded-[16px]" />
        <PlayBadge />
        <span className={durationClass}>{v.duration}</span>
      </span>
      <span className="flex flex-1 flex-col gap-4">
        <span className={cn("font-mono text-[13px] leading-4", color)}>{v.kind}</span>
        <span className="line-clamp-2 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground">
          {v.title}
        </span>
        <span className="mt-auto inline-flex items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity group-hover:opacity-80">
          Hemen izle
          <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
        </span>
      </span>
    </a>
  );
}

/** YouTube bölümü (Figma 5858:9896): koyu tema, tam genişlik Background (Secondary zeminde kart çerçevesi görünmüyordu);
 *  başlık "Videolar" (kullanıcı isteği; Figma'da "Matriks YouTube") ve karşısında kanal linki. Videolar eşit boyutta yan yana
 *  (kullanıcı isteği: 3 video, aralarında 32px; tablette 2, telefonda 1 sütun). Tıklayınca YouTube açılır */
function Videos() {
  // Dikey boşluk 100px (Figma güncellemesi, 2026-12-10); üstteki boşluk artık üst bölümün alt boşluğu (pb-20)
  return (
    <section aria-labelledby="videolar" data-theme="default" className="bg-background py-[100px] text-foreground">
      <div className={containerClass}>
        <SectionHeader
          id="videolar"
          title="Videolar"
          link={{ label: "YouTube'da izle", href: "#youtube", external: true }}
        />
        <ul className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {videos.slice(0, 3).map((v, i) => (
            <li key={v.id} className="min-w-0">
              <VideoCard v={v} color={videoKindColors[i % videoKindColors.length]} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// --- 6. Tüm haberler + sağ kolon ---

/** Haber satırı (sembol detayındaki "Şirket Haberleri" listesiyle aynı): altta 1px çizgi, 12px dikey boşluk; başlık
 *  (16/21 Medium), 11px altında renkli kategori · tarih · saat (NewsMeta); sağda 72px görsel (8px köşe) */
function NewsRow({ n }: { n: NewsArticle }) {
  return (
    <li className="border-b border-secondary-border">
      <a href={n.href} className="group flex items-center gap-6 py-3">
        <span className="flex min-w-0 flex-1 flex-col gap-[11px]">
          {/* Başlık 16/25 (Figma güncellemesi, 2026-12-10; önce 16/21) */}
          <span className="text-base leading-[25px] font-medium tracking-[-0.16px] text-foreground transition-colors group-hover:text-foreground-secondary">
            {n.title}
          </span>
          <NewsMeta category={n.category} time={n.time} />
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={n.image} alt="" className="size-18 shrink-0 rounded-[8px] object-cover" />
      </a>
    </li>
  );
}

const PERIOD = ["Bugün", "Bu hafta"] as const;
const COUNTRY: Record<string, string> = { TR: "Türkiye", US: "ABD", EU: "Euro Bölgesi" };

/** Önem göstergesi (IQx Mobile Figma 7469:184059 "Importance Indicator"): 6 × 33px dikey hap, %10–15 zeminli; içinde 3
 *  dilim (aralarında 2px, 1.5px iç boşluk), önem kadarı alttan dolu. Yüksek önem Error, orta önem Warning */
function ImportanceIndicator({ priority }: { priority: EconEvent["priority"] }) {
  const high = priority === 3;
  return (
    <span
      role="img"
      aria-label={high ? "Yüksek önem" : "Orta önem"}
      className={cn(
        "flex h-[33px] w-1.5 shrink-0 flex-col-reverse gap-0.5 rounded-full p-[1.5px]",
        high ? "bg-(--color-red-500-a10)" : "bg-(--color-orange-500-a10)"
      )}
    >
      {[1, 2, 3].map((d) => (
        <span
          key={d}
          className={cn("min-h-0 flex-1 rounded-full", d <= priority && (high ? "bg-error" : "bg-warning"))}
        />
      ))}
    </span>
  );
}

/** Ekonomik takvim kartı (Hisseler kartıyla aynı başlık, Bugün / Bu hafta sekmeleri ve Tümünü gör). Satırlar sembol
 *  detayındaki Popüler Hisseler gibi ayrı kartlar (aralarında 8px; kullanıcı isteği), satır tasarımı IQx Mobile "Takvimler"
 *  (Figma 7469:184059) site renkleriyle: soluk zemin (Background Muted), 16px köşe, 4px iç boşluk.
 *  Üst: 8px iç boşluk; 24px yuvarlak ülke bayrağı, 12px yanında olay (14/19 Medium) ve sağda saat (haftalık görünümde
 *  tarih · saat; 12/16 Geist Mono, soluk). Alt: 1px kesikli çizgi, 12px üst / 8px alt-yan boşluk; önem göstergesi ve 20px
 *  aralıkla Önceki / Beklenti / Gerçekleşen (etiket 12/16 soluk, 2px altında değer 14/19 Geist Mono; yoksa "–") */
function EconCalendar() {
  const [period, setPeriod] = useState<(typeof PERIOD)[number]>("Bugün");
  const rows = period === "Bugün" ? econEvents.filter((e) => e.date === TODAY) : econEvents;
  return (
    <Widget
      title="Ekonomik takvim"
      href="#ekonomik-takvim"
      tabs={<Tabs fill label="Takvim dönemi" options={PERIOD} value={period} onChange={setPeriod} />}
      className="pb-5"
    >
      <ul className="flex flex-col gap-2">
        {rows.map((e) => (
          <li key={e.date + e.title} className="rounded-[16px] bg-background-muted p-1">
            <div className="flex items-center gap-3 p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/flags/${e.country.toLowerCase()}.svg`}
                alt={COUNTRY[e.country]}
                title={COUNTRY[e.country]}
                width={24}
                height={24}
                className="size-6 shrink-0 rounded-full object-cover shadow-[0_0_0_0.5px_color-mix(in_srgb,var(--color-grey-1100)_12%,transparent)]"
              />
              <span className="min-w-0 flex-1 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground">
                {e.title}
              </span>
              <span className="shrink-0 font-mono text-xs leading-4 whitespace-nowrap text-foreground-muted tabular-nums">
                {period === "Bu hafta" ? `${e.date} · ${e.time}` : e.time}
              </span>
            </div>
            <div className="flex items-center gap-5 border-t border-dashed border-primary-border px-2 pt-3 pb-2">
              <ImportanceIndicator priority={e.priority} />
              <dl className="grid min-w-0 flex-1 grid-cols-3 gap-5">
                {(
                  [
                    ["Önceki", e.previous],
                    ["Beklenti", e.expected],
                    ["Gerçekleşen", e.actual],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label} className="flex min-w-0 flex-col gap-0.5">
                    <dt className="text-xs leading-4 tracking-[-0.12px] text-foreground-muted">{label}</dt>
                    <dd className="truncate font-mono text-sm leading-[19px] text-foreground tabular-nums">
                      {value ?? "–"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

// --- 7. Sektörel haberler ---

/** Sektörel haberler (Figma 5858:10779): soluk zeminli (Background Muted) tam genişlik bölüm; başlık + "Tümünü gör",
 *  32px altında 3 kart (beyaz, 1px çerçeve, 24px köşe; üst/yan 20px, alt 12px): sektör adı (17/22 Medium) ve karşısında
 *  sektör endeksi (13/18, ikincil) + günlük değişim (13/16 Geist Mono Medium); 24px altında 3 haber satırı (12px dikey
 *  boşluk, altta 1px çizgi, sonuncuda yok): başlık (14/19 SemiBold) ve 8px altında tarih · saat (NewsMeta, kategorisiz; 13/16 Geist Mono) */
function SectorNews({ indexChanges }: { indexChanges: Record<string, number> }) {
  return (
    // Zemin üstteki haber akışıyla aynı soluk zemin (Background Secondary), dikeyde 80px (Figma güncellemesi, 2026-12-10;
    // önce kendi Background Muted zemini ve 90px)
    <section aria-labelledby="sektorel-haberler" className="py-20">
      <div className={containerClass}>
        <SectionHeader
          id="sektorel-haberler"
          title="Sektörel haberler"
          link={{ label: "Tümünü gör", href: "#sektorel" }}
        />
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sectorNews.map((sec) => {
            const change = indexChanges[sec.index];
            return (
              <section
                key={sec.sector}
                aria-label={sec.sector}
                className="flex min-w-0 flex-col gap-6 rounded-[24px] border border-secondary-border bg-background px-5 pt-5 pb-3"
              >
                <div className="flex items-center justify-between gap-3 whitespace-nowrap">
                  <h3 className="text-[17px] leading-[22px] font-medium tracking-[-0.17px] text-foreground">
                    {sec.sector}
                  </h3>
                  <span className="flex items-center gap-1 text-[13px]">
                    <span className="leading-[18px] tracking-[-0.13px] text-foreground-secondary">{sec.index}</span>
                    {change !== undefined && (
                      <span
                        className={cn(
                          "font-mono leading-4 font-medium tabular-nums",
                          change >= 0 ? "text-success" : "text-error"
                        )}
                      >
                        {formatChange(change)}
                      </span>
                    )}
                  </span>
                </div>
                <ul className="[&>li:last-child>a]:border-b-0">
                  {sec.items.map((n) => (
                    <li key={n.id}>
                      <a href={n.href} className="group flex flex-col gap-3 border-b border-secondary-border py-3">
                        <span className="line-clamp-2 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground transition-colors group-hover:text-foreground-secondary">
                          {n.title}
                        </span>
                        {/* Kategori etiketi yok (kullanıcı isteği): sadece tarih · saat */}
                        <NewsMeta time={n.time} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// --- 8. Şirket haberleri ---

/** Şirket haberi kartı (çerçevesiz, soluk zemin — Background Muted, 24px köşe; kullanıcı isteği): üstte logo, sembol (15/20 SemiBold), ad
 *  ve günlük değişim; altında haber başlığı (16/21 SemiBold) ve kaynak · saat */
function CompanyNewsGrid({ items }: { items: CompanyNewsWithStock[] }) {
  return (
    <section aria-labelledby="sirket-haberleri" className="mt-20">
      <SectionHeader id="sirket-haberleri" title="Şirket haberleri" link={{ label: "Tümünü gör", href: "#sirket" }} />
      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((n) => (
          <li key={n.symbol + n.title}>
            <a
              href={n.href}
              className="group flex h-full flex-col rounded-[24px] bg-background-muted p-5 transition-colors hover:bg-background-secondary"
            >
              <span className="flex items-center gap-3">
                <SymbolAvatar symbol={n.symbol} className="size-9 bg-background text-[11px]" />
                <span className="min-w-0 flex-1">
                  {/* Sembol 15/23, başlık 16/25 (Figma güncellemesi, 2026-12-10) */}
                  <span className="block text-[15px] leading-[23px] font-semibold tracking-[-0.15px] text-foreground">
                    {n.symbol}
                  </span>
                  <span className="block truncate text-xs leading-4 tracking-[-0.12px] text-foreground-secondary">
                    {n.name}
                  </span>
                </span>
                {n.change !== null && (
                  <span
                    className={cn(
                      "font-mono text-[13px] leading-4 font-medium tabular-nums",
                      n.change >= 0 ? "text-success" : "text-error"
                    )}
                  >
                    {formatChange(n.change)}
                  </span>
                )}
              </span>
              <span className="mt-5 line-clamp-3 flex-1 text-base leading-[25px] font-semibold tracking-[-0.16px] text-foreground">
                {n.title}
              </span>
              {/* Kategori etiketi yok (kullanıcı isteği): sadece tarih · saat */}
              <NewsMeta time={n.time} className="mt-4" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// --- 9. Özel haber ve anketler ---

const SPECIAL_TABS = ["Özel haber", "Anketler"] as const;

/** Özel haber ve anketler (Figma 5858:10817): başlık ve karşısında sitedeki segment kontrol; 32px altında 4 eşit kart
 *  (aralarında 24px): 4:3 görsel (20px köşe), 16px altında renkli kategori · tarih · saat (NewsMeta, 13/16 Geist Mono), 6px altında başlık
 *  (14/19 SemiBold, en fazla 3 satır) */
function SpecialNews() {
  const [tab, setTab] = useState<(typeof SPECIAL_TABS)[number]>("Özel haber");
  const items = tab === "Özel haber" ? specialNews : surveys;
  return (
    // Şirket haberlerinin 160px altında (iki bölümün 80'er px boşluğu; Figma güncellemesi, 2026-12-10)
    <section aria-labelledby="ozel-haberler" className="mt-40">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="ozel-haberler" className={sectionTitleClass}>
          Özel haber ve anketler
        </h2>
        <Tabs label="Özel haber ve anketler" options={SPECIAL_TABS} value={tab} onChange={setTab} />
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((n) => (
          <li key={n.id} className="min-w-0">
            <a href={n.href} className="group block">
              <Thumb src={n.image} className="aspect-[4/3] w-full rounded-[20px]" />
              <NewsMeta category={n.category} time={n.time} className="mt-4" />
              <span className="mt-1.5 line-clamp-3 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground transition-colors group-hover:text-foreground-secondary">
                {n.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// --- 10. Aracı kurum önerileri ve raporlar ---

const toneClass = {
  positive: "bg-[color-mix(in_srgb,var(--success)_12%,transparent)] text-success",
  neutral: "bg-[color-mix(in_srgb,var(--warning)_14%,transparent)] text-warning",
  negative: "bg-[color-mix(in_srgb,var(--error)_10%,transparent)] text-error",
} as const;

const BROKER_TABS = ["Analist beklentileri", "Model portföyler", "Raporlar"] as const;
// Tablolar sitedeki tablo yapısıyla aynı (lib/stock-layout dataTable*; Figma "Table" 5907:23195): başlık 14/19 Medium
// soluk, satırlar 60px
const rowClass = cn(dataRowClass, "h-[60px]");

/** Hisse hücresi: 28px logo + 12px yanında sembol (14/19 SemiBold) ve isteğe bağlı ad (12/16, ikincil) */
function SymbolCell({ symbol, name }: { symbol: string; name?: string }) {
  return (
    <span className="flex items-center gap-3">
      <SymbolAvatar symbol={symbol} className="size-7 bg-background-muted text-[10px]" />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-semibold text-foreground">{symbol}</span>
        {name && (
          <span className="truncate text-xs leading-4 tracking-[-0.12px] text-foreground-secondary">{name}</span>
        )}
      </span>
    </span>
  );
}

/** İndir butonu (32px daire) ya da adres yoksa "Yakında" */
function DownloadLink({ url, label }: { url?: string; label: string }) {
  return url ? (
    <a
      href={url}
      download
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-grid size-8 place-items-center rounded-full text-foreground-secondary transition-colors hover:bg-background-muted hover:text-foreground"
    >
      <Download aria-hidden="true" strokeWidth={1.75} className="size-4" />
    </a>
  ) : (
    <span className="text-xs leading-4 text-foreground-dimmed">Yakında</span>
  );
}

/** Aracı kurum önerileri ve raporlar (Figma 5858:10317): başlık ve karşısında segment kontrol (Analist beklentileri /
 *  Model portföyler / Raporlar); 24px altında tek kart (1px çerçeve, 24px köşe, 20px iç boşluk): seçili sekmenin
 *  başlığı (17/22 SemiBold) ve tablosu. Raporlar sayfada açılmaz, PDF olarak iner (adresi olmayanlar "Yakında") */
function BrokerSection({ stockNames }: { stockNames: Record<string, string> }) {
  const [tab, setTab] = useState<(typeof BROKER_TABS)[number]>("Analist beklentileri");
  const cardTitle = {
    "Analist beklentileri": "Aracı kurum önerileri",
    "Model portföyler": "Model portföylerde en çok yer alan hisseler",
    Raporlar: "Raporlar",
  }[tab];
  return (
    <section aria-labelledby="araci-kurum" className="mt-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="araci-kurum" className={sectionTitleClass}>
          Aracı kurum önerileri ve raporlar
        </h2>
        <Tabs label="Aracı kurum içerikleri" options={BROKER_TABS} value={tab} onChange={setTab} />
      </div>
      <div className="mt-6 rounded-[24px] border border-secondary-border px-5 pt-5 pb-2">
        <p className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">{cardTitle}</p>
        {/* relative: başlıktaki sr-only etiket kaydırma kutusuna göre konumlansın (yoksa telefonda sayfayı taşırıyor) */}
        <div className="relative mt-4 overflow-x-auto">
          <table className={cn(dataTableClass, "min-w-[600px]")}>
            {tab === "Analist beklentileri" && (
              <>
                <thead>
                  <tr className={dataHeadRowClass}>
                    {["Hisse", "Aracı kurum", "Öneri", "Hedef fiyat", "Tarih"].map((c, i) => (
                      <th key={c} scope="col" className={i < 3 ? "text-left" : "text-right"}>
                        {c}
                      </th>
                    ))}
                    <th scope="col" className={"w-10"}>
                      <span className="sr-only">Rapor</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="[&>tr:last-child>*]:border-b-0">
                  {brokerRecs.map((r) => (
                    <tr key={r.symbol + r.broker} className={rowClass}>
                      <th scope="row" className="text-left font-normal">
                        <SymbolCell symbol={r.symbol} />
                      </th>
                      <td className="text-foreground">{r.broker}</td>
                      <td>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-xs leading-4 font-medium whitespace-nowrap",
                            toneClass[r.tone]
                          )}
                        >
                          {r.rating}
                        </span>
                      </td>
                      <td className="text-right font-semibold text-foreground tabular-nums">
                        ₺{num2.format(r.target)}
                      </td>
                      <td className="text-right text-foreground-muted tabular-nums">{r.date}</td>
                      <td className="text-right">
                        {r.reportUrl && <DownloadLink url={r.reportUrl} label={`${r.symbol} raporunu indir`} />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </>
            )}
            {tab === "Model portföyler" && (
              <>
                <thead>
                  <tr className={dataHeadRowClass}>
                    <th scope="col" className={"text-left"}>
                      Hisse
                    </th>
                    <th scope="col" className={"text-left"}>
                      Kurum sayısı
                    </th>
                    <th scope="col" className={"w-[45%] text-left"}>
                      Model portföylerdeki payı
                    </th>
                  </tr>
                </thead>
                <tbody className="[&>tr:last-child>*]:border-b-0">
                  {modelPortfolioTop.map((m) => {
                    const ratio = m.count / MODEL_PORTFOLIO_AGENTS;
                    return (
                      <tr key={m.symbol} className={rowClass}>
                        <th scope="row" className="text-left font-normal">
                          <SymbolCell symbol={m.symbol} name={stockNames[m.symbol]} />
                        </th>
                        <td className="text-foreground tabular-nums">
                          {m.count} / {MODEL_PORTFOLIO_AGENTS} kurum
                        </td>
                        <td>
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className="h-1.5 flex-1 overflow-hidden rounded-full bg-background-muted"
                            >
                              <span
                                className="block h-full rounded-full bg-primary"
                                style={{ width: `${ratio * 100}%` }}
                              />
                            </span>
                            <span className="w-14 text-right font-mono text-[13px] text-foreground tabular-nums">
                              %{num2.format(ratio * 100)}
                            </span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </>
            )}
            {tab === "Raporlar" && (
              <>
                <thead>
                  <tr className={dataHeadRowClass}>
                    {["Rapor", "Aracı kurum", "Tarih"].map((c, i) => (
                      <th key={c} scope="col" className={i < 2 ? "text-left" : "text-right"}>
                        {c}
                      </th>
                    ))}
                    <th scope="col" className={"w-16"}>
                      <span className="sr-only">İndir</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="[&>tr:last-child>*]:border-b-0">
                  {reports.map((r) => (
                    <tr key={r.title} className={rowClass}>
                      <th scope="row" className="text-left font-normal">
                        <span className="flex items-center gap-2.5">
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-background-muted text-foreground-secondary">
                            <FileText aria-hidden="true" strokeWidth={1.75} className="size-4" />
                          </span>
                          <span className="font-semibold text-foreground">{r.title}</span>
                        </span>
                      </th>
                      <td className="text-foreground">{r.broker}</td>
                      <td className="text-right text-foreground-muted tabular-nums">{r.date}</td>
                      <td className="text-right">
                        <DownloadLink url={r.url} label={`${r.title} indir (PDF)`} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </>
            )}
          </table>
        </div>
      </div>
    </section>
  );
}

// --- Sayfa ---

const ALL = "Tümü";
/** Aracı kurum önerileri ve raporlar bölümü Figma'da gizlendi (Figma güncellemesi, 2026-12-10): bileşen duruyor,
 *  sayfada gösterilmiyor. Geri açmak için true yapın */
const SHOW_BROKER_SECTION = false;

/**
 * Matriks Haber (kullanıcı isteği; Figma'da yok, site diliyle tasarlandı). Sırayla: kategori sekmeleri, son dakika
 * şeridi, öne çıkanlar (manşet + numaralı liste), Matriks TV (koyu), reklam bandı, tüm haberler + sağ kolon (Hisseler,
 * Ekonomik takvim, reklam), sektörel haberler, şirket haberleri, özel haber ve anketler (soluk zemin), aracı kurum önerileri
 * ve raporlar. Kategori sekmesi öne çıkanları ve tüm haberleri süzer.
 */
export function NewsPage({ data, header }: { data: NewsPageData; header: ReactNode }) {
  const [category, setCategory] = useState(ALL);
  const tabs = [ALL, ...NEWS_CATEGORIES.map((c) => c.label)];
  const key = NEWS_CATEGORIES.find((c) => c.label === category)?.key;

  const featured = useMemo(() => {
    const list = key ? [...featuredNews, ...latestNews].filter((n) => n.category === key).slice(0, 5) : featuredNews;
    return list.length ? list : featuredNews;
  }, [key]);
  // Haber listesi: Figma'daki gibi 10 haber, 4. haberden sonra reklam (devamı "Tümünü gör")
  const all = useMemo(() => (key ? latestNews.filter((n) => n.category === key) : latestNews).slice(0, 10), [key]);

  return (
    <>
      {/* Figma güncellemesi (2026-12-10): üst bölüm, haber akışı ve sektörel haberler soluk zeminde (Background
          Secondary; seçili hap sekme beyaz + çerçeveli, kartlar beyaz), şirket haberleri ve özel haberler beyaz zeminde.
          Bölümler arası boşluklar 80px */}
      <div className={mutedSurfaceClass}>
        <div className={cn(containerClass, "pt-[calc(var(--nav-height)+32px)] pb-20")}>
          {header}
          <div className="mt-8 flex">
            <PillTabs
              label="Haber kategorileri"
              tabs={tabs.map((label) => ({ label }))}
              active={tabs.indexOf(category)}
              onSelect={(i) => setCategory(tabs[i])}
              size="lg"
            />
          </div>
          <BreakingNews />
          <Featured items={featured} />
        </div>
      </div>

      <Videos />

      <div className={mutedSurfaceClass}>
        <div className={cn(containerClass, "py-20")}>
          <AdSlot size="1232 × 160" className="h-[120px] md:h-[160px]" />

          <div className="mt-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
            <section aria-labelledby="tum-haberler" className="min-w-0">
              {/* Başlık "Öne çıkanlar" (kullanıcı isteği); liste sembol detayındaki haber listesiyle aynı, başlığın 24px altında */}
              <SectionHeader
                id="tum-haberler"
                title="Öne çıkanlar"
                link={{ label: "Tümünü gör", href: "#tum-haberler-liste" }}
              />
              {all.length ? (
                <ul className="mt-6">
                  {all.map((n, i) => (
                    <Fragment key={n.id}>
                      <NewsRow n={n} />
                      {/* Liste içi reklam (Figma: 4. haberden sonra, 118px) */}
                      {i === 3 && all.length > 4 && (
                        <li className="py-8">
                          <AdSlot size="804 × 118" className="h-[118px]" />
                        </li>
                      )}
                    </Fragment>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 border-y border-secondary-border py-12 text-center text-sm text-foreground-muted">
                  {category} kategorisinde henüz haber yok.
                </p>
              )}
            </section>
            {/* Sağ kolon: masaüstünde kaydırırken sabit kalır */}
            <div className="flex flex-col gap-6 lg:sticky lg:top-6">
              <StocksWidget
                gainers={data.gainers}
                losers={data.losers}
                gainersHref={data.gainersHref}
                losersHref={data.losersHref}
              />
              <EconCalendar />
              <AdSlot size="380 × 316" className="aspect-[6/5]" />
            </div>
          </div>
        </div>

        <SectorNews indexChanges={data.indexChanges} />
      </div>

      <div className={cn(containerClass, "pb-20")}>
        <CompanyNewsGrid items={data.companyNews} />
        <SpecialNews />
        {SHOW_BROKER_SECTION && <BrokerSection stockNames={data.stockNames} />}
      </div>
    </>
  );
}
