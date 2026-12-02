"use client";

import { useState, type ReactNode } from "react";
import { segmentGroupClass, segmentItemClass } from "@/components/ui/stock-chart-utils/chart-engine";
import { SymbolAvatar } from "@/components/shared/symbol-avatar";
import { stockPath } from "@/lib/market-lists";
import type { RangeCardData, RangeKey } from "@/lib/stock-data";
import { cardSurfaceClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

const RANGES: [RangeKey, string][] = [
  ["gunluk", "Günlük"],
  ["aylik", "Aylık"],
  ["yillik", "Yıllık"],
];

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num0 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });
const clamp = (v: number) => Math.min(100, Math.max(0, v));

/** Değer (Figma 5279:9653 / 5903:20767): 15/20 Inter Medium, tek renk */
function SplitValue({ value }: { value: number }) {
  return (
    <span className="block text-[15px] leading-5 font-medium tracking-[-0.15px] text-foreground tabular-nums">
      {num2.format(value)}
    </span>
  );
}

/** Çubuğun üstünde (Ort) ya da altında (Mevcut) duran rozet ve çubuğu gösteren ok (Figma 5279:9653): 24px hap rozet
 *  (8px yan boşluk, 13/18 Medium (Figma 5903:20767), etiket ile değer arası 4px), 12.86 × 8.3 üçgen ok rozetin 3px içine biner. Ort: rozet
 *  üstte, ok altında (aşağı bakar); Mevcut: ok üstte (yukarı bakar), rozet altında; ikisi de 32px yüksekliğinde. Ok tam
 *  değerin hizasında; rozet kenarlara yakınken kart dışına taşmasın diye konumuna göre kayar (0'da sola, 100'de sağa) */
function RangeBadge({ label, value, pos, side }: { label: string; value: string; pos: number; side: "top" | "bottom" }) {
  const top = side === "top";
  return (
    <div className={cn("relative h-8", top ? "mb-0.5" : "mt-0.5")}>
      <span
        className={cn(
          "absolute z-10 inline-flex h-6 items-center gap-1 rounded-full px-2 text-[13px] leading-[18px] font-medium tracking-[-0.13px] whitespace-nowrap tabular-nums",
          top ? "top-0 bg-foreground text-foreground-inverted" : "top-2 bg-primary text-(--color-white)"
        )}
        style={{ left: `${pos}%`, transform: `translateX(-${pos}%)` }}
      >
        {label}
        <span>{value}</span>
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 12.86 8.3"
        className={cn(
          "absolute h-[8.3px] w-[12.86px] -translate-x-1/2",
          top ? "top-[21px] text-foreground" : "top-0 rotate-180 text-primary"
        )}
        style={{ left: `${pos}%` }}
      >
        <path d="M0 0h12.86L6.43 8.3z" fill="currentColor" />
      </svg>
    </div>
  );
}

/** Figma "clock-01" (16px; rengi yazıdan) */
function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4 shrink-0">
      <circle cx="8.33" cy="8" r="6" stroke="currentColor" strokeWidth={1.5} />
      <path d="M8.33 5.61v3.14l2.25.75" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Aralık kartı (kullanıcının ilettiği "Canlı Borsa" kartı örneği):
 * Günlük/Aylık/Yıllık seçici ve saat; dip–zirve görünümü (rangeView: En Düşük / En Yüksek, Ort rozeti, çizgili çubuk,
 * Mevcut rozeti; IQx Mobile Figma 4359:16543).
 * - full: Piyasalar sayfasındaki BIST 100 / BIST 30 (Canlı borsa) kartları; altta özet değerler
 * - compact: sembol detayının sağ kolonundaki "Dip–Zirve Analizi"; altta ortalamaya göre konum cümlesi
 */
export function RangeCard({
  data,
  variant = "full",
  title,
  className,
}: {
  data: RangeCardData;
  variant?: "full" | "compact";
  /** compact başlığı (ör. "Dip–Zirve Analizi"); full'da sembol ve ad gösterilir */
  title?: ReactNode;
  className?: string;
}) {
  const [range, setRange] = useState<RangeKey>("gunluk");
  const { low, high, avg } = data.ranges[range];
  const pos = clamp(((data.price - low) / (high - low || 1)) * 100);
  const avgPos = clamp(((avg - low) / (high - low || 1)) * 100);
  const up = data.change >= 0;
  const diff = data.price - data.prevClose;
  const compact = variant === "compact";

  const selector = (
    <div
      role="radiogroup"
      aria-label={`${data.name} dönemi`}
      className={cn(segmentGroupClass, compact ? "grid grid-cols-3" : "inline-flex")}
    >
      {RANGES.map(([key, label]) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={range === key}
          onClick={() => setRange(key)}
          className={segmentItemClass(range === key)}
        >
          {label}
        </button>
      ))}
    </div>
  );

  const time = (
    <span className="flex items-center gap-1.5 font-mono text-[13px] leading-4 text-foreground-muted tabular-nums">
      {data.time}
      <ClockIcon />
    </span>
  );

  // Günlük değerler (full, Figma "Dip-Zirve Analizi" Canlı borsa varyantı 5903:20767): kesikli çizginin altında tek
  // satırda 5 değer, iki yana yaslı; etiket 13/18 soluk, 4px altında değer 13/18 Medium (Fark'ın yüzdesi yön renginde).
  // Telefonda 2 sütunlu ızgara; başlıkta seçici ve saat adın altına iner
  const stats: [string, ReactNode][] = [
    ["Son", num2.format(data.price)],
    [
      "Fark",
      <>
        {diff >= 0 ? "+" : "−"}
        {num2.format(Math.abs(diff))}{" "}
        <span className={up ? "text-success" : "text-error"}>
          ({up ? "+" : "−"}%{num2.format(Math.abs(data.change))})
        </span>
      </>,
    ],
    ["Ö. Gün Ka.", num2.format(data.prevClose)],
    ["İşlem Adedi", num0.format(data.trades)],
    ["İşlem Hacmi (₺)", num0.format(data.volume)],
  ];
  const statsRow = (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-dashed border-primary-border py-3 text-[13px] leading-[18px] tracking-[-0.13px] sm:flex sm:justify-between">
      {stats.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-1">
          <dt className="text-foreground-muted">{label}</dt>
          <dd className="font-medium whitespace-nowrap text-foreground tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );

  // Dip–zirve görünümü (IQx Mobile Figma 4359:16543, site renkleriyle; iki varyantta ortak): En Düşük / En Yüksek (13/16
  // soluk etiket, 2px altında 15/20 Geist Mono değer, kuruş soluk); altında ortalama rozeti (koyu) ve oku, 16px
  // yüksekliğinde çizgili çubuk (kırmızı–turuncu–yeşil), mevcut fiyat rozeti (ana renk) ve oku
  // Etiketler 13/18 soluk (Figma 5279:9653 / 5903:20767)
  const labelClass = "text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-muted";
  const rangeView = (
    <div>
      <dl className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <dt className={labelClass}>En Düşük</dt>
          <dd>
            <SplitValue value={low} />
          </dd>
        </div>
        <div className="flex flex-col items-end gap-0.5 text-right">
          <dt className={labelClass}>En Yüksek</dt>
          <dd>
            <SplitValue value={high} />
          </dd>
        </div>
      </dl>
      <div>
        <RangeBadge label="Ort" value={num2.format(avg)} pos={avgPos} side="top" />
        {/* Çizgili çubuk (Figma "Dip-Zirve Aralığı"): kırmızıdan yeşile gradyan, 16px yüksekliğinde 0.7px çizgiler,
            3.71px aralıkla (maske) */}
        <div
          role="img"
          aria-label={`Dip ${num2.format(low)}, zirve ${num2.format(high)}, mevcut ${num2.format(data.price)}`}
          className="h-4 bg-linear-to-r from-error to-success"
          style={{
            maskImage: "repeating-linear-gradient(to right, #000 0 0.7px, transparent 0.7px 3.714px)",
            WebkitMaskImage: "repeating-linear-gradient(to right, #000 0 0.7px, transparent 0.7px 3.714px)",
          }}
        />
        <RangeBadge label="Mevcut" value={num2.format(data.price)} pos={pos} side="bottom" />
      </div>
    </div>
  );

  if (compact) {
    // Dip-Zirve Analizi: başlık + saat ve dönem seçici aynı; altındaki içerik IQx Mobile "Widget" (Figma 4359:16543)
    // site renkleriyle (kullanıcı isteği), iç kart zemini yok. Seçicinin 24px altında En Düşük /
    // En Yüksek (13/16 soluk etiket, 2px altında 15/20 Geist Mono değer, kuruş soluk); altında ortalama rozeti (koyu) ve
    // oku, 16px yüksekliğinde çizgili dip–zirve çubuğu (kırmızı–turuncu–yeşil), mevcut fiyat rozeti (ana renk) ve oku.
    // Kesikli çizginin altında ortalamaya göre konum cümlesi (13/16 soluk, yüzde yeşil / kırmızı).
    // Figma 5279:9653 güncellemesi: değerler 15/20 Inter Medium tek renk, etiketler ve cümle 13/18, yüzde Inter;
    // Figma 5279:9653 son hâli: başlık → seçici → içerik → cümle aralarında 20px; cümle 12px dikey boşluklu, kart altı 12px
    const vsAvg = ((data.price - avg) / avg) * 100;
    return (
      <section className={cn("rounded-[24px] border border-secondary-border px-5 pt-5 pb-3", cardSurfaceClass, className)}>
        <div className="flex items-center justify-between gap-4">
          {title}
          {time}
        </div>
        <div className="mt-5">{selector}</div>
        {/* Zeminsiz (kullanıcı isteği: widget içinde widget olmasın); içerik kartın kendi boşluğunda */}
        <div className="mt-5">
          {rangeView}
          <p className="mt-5 border-t border-dashed border-primary-border py-3 text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-muted">
            Mevcut fiyat ortalamanın{" "}
            <span className={cn("tabular-nums", vsAvg >= 0 ? "text-success" : "text-error")}>
              %{num2.format(Math.abs(vsAvg))}
            </span>{" "}
            {vsAvg >= 0 ? "üzerinde" : "altında"} işlem görüyor.
          </p>
        </div>
      </section>
    );
  }

  // Full (Piyasalar BIST listeleri, Figma 5903:20767): 1px çerçeve, 20px köşe, üstte ve yanlarda 20px, altta 12px. Başlık
  // satırında 32px logo, 12px yanında ad (14/19 SemiBold) ve 1px altında kod (12/16 ikincil); sağda dönem seçici ve saat.
  // Başlık → dip–zirve → günlük değerler aralarında 20px
  return (
    <article
      className={cn(
        "flex flex-col gap-5 rounded-[20px] border border-secondary-border px-5 pt-5 pb-3",
        cardSurfaceClass,
        className
      )}
    >
      <header className="flex flex-wrap items-center gap-3">
        <a href={stockPath(data.slug)} className="group flex min-w-[140px] flex-1 items-center gap-3">
          <SymbolAvatar symbol={data.symbol} className="size-8 bg-background-muted text-[11px]" />
          <span className="flex min-w-0 flex-col gap-px">
            <span className="truncate text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground transition-colors group-hover:text-foreground-secondary">
              {data.name}
            </span>
            <span className="truncate text-xs leading-4 tracking-[-0.12px] text-foreground-secondary">{data.symbol}</span>
          </span>
        </a>
        <div className="flex items-center gap-3">
          {selector}
          {time}
        </div>
      </header>

      {rangeView}
      {statsRow}
    </article>
  );
}
