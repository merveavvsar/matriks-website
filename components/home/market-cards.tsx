"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { marketCards, type MarketCard } from "@/lib/market";
import { SYMBOL_ICONS } from "@/lib/symbol-icons";
import { stockPath } from "@/lib/market-lists";
import { stockSlug } from "@/lib/stock-data";
import { cn } from "@/lib/utils";

const money = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Sembolden türetilen sabit "rastgele" seri: her yenilemede aynı grafik, sonu günlük değişimin yönünde
function sparkline(card: MarketCard, points = 120, w = 300, h = 120) {
  let seed = [...card.symbol].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const drift = card.change / 100 / points;
  const values = [1];
  for (let i = 1; i < points; i++) values.push(values[i - 1] * (1 + drift * 2 + (rand() - 0.5) * 0.03));
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values
    .map((v, i) => {
      const x = (i / (points - 1)) * w;
      const y = h - 6 - ((v - min) / (max - min || 1)) * (h - 12);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

// Fiyat kartı (Figma "Symbol Card"): zemin rengi, 1px çerçeve (Secondary Border), 24px köşe, 24px iç boşluk. Logo
// (40px) ve ad (17/22 Medium) + alt ad (14/19, ikincil renk); 24px altında fiyat (24/30 Medium, -1px), 8px altında
// "Bugün" ve değişim (13/16 Geist Mono; artışta yeşil, düşüşte kırmızı); 24px altında 220 × 140 grafik
function Card({ card, active }: { card: MarketCard; active?: boolean }) {
  const up = card.change >= 0;
  const isIndex = card.symbol.startsWith("XU");
  const abs = card.price - card.price / (1 + card.change / 100);
  const path = React.useMemo(() => sparkline(card), [card]);
  const icon = SYMBOL_ICONS[card.symbol];
  // Endekste ad üstte (BIST 100 / XU100), hissede sembol üstte (THYAO / Türk Hava Yolları)
  const [primary, secondary] = isIndex ? [card.name, card.symbol] : [card.symbol, card.name];

  return (
    // Kart, hissenin detay sayfasına gider. Ortadaki kart ve üzerine gelinen kart 44px yükselir (Figma'daki
    // "Highlighted symbol"), çerçevesi belirginleşir
    <a
      href={stockPath(stockSlug(card.symbol))}
      aria-current={active ? "true" : undefined}
      className={cn(
        "flex flex-col gap-6 rounded-[24px] border border-secondary-border bg-background p-6 transition-[translate,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-11 hover:border-primary-border focus-visible:-translate-y-11 motion-reduce:transition-none",
        // Ortadaki kart her zaman yükselmiş (Figma "Highlighted symbol"; kullanıcı isteği)
        active && "-translate-y-11 border-primary-border"
      )}
    >
      <header className="flex items-start gap-3">
        {icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={icon} alt="" width={40} height={40} className="size-10 shrink-0 rounded-full" />
        ) : (
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background-muted text-[11px] font-semibold text-foreground">
            {card.symbol.slice(0, 2)}
          </span>
        )}
        <span className="min-w-0 whitespace-nowrap">
          <span className="block truncate text-[17px] leading-[22px] font-medium tracking-[-0.17px] text-foreground">
            {primary}
          </span>
          <span className="block truncate text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">
            {secondary}
          </span>
        </span>
      </header>

      <div className="flex flex-col gap-2">
        <p className="text-2xl leading-[30px] font-medium tracking-[-1px] text-foreground tabular-nums">
          {!isIndex && "₺"}
          {money.format(card.price)}
        </p>
        {/* Figma'da Geist Mono Medium; kural gereği Regular */}
        <p className="flex items-center gap-[11px] font-mono text-[13px] leading-4 whitespace-nowrap">
          <span className="text-foreground-secondary">Bugün</span>
          <span className={cn("text-sm leading-[18px] tabular-nums", up ? "text-success" : "text-error")}>
            {up ? "+" : "-"}
            {money.format(Math.abs(abs))} ({up ? "+" : "-"}%{money.format(Math.abs(card.change))})
          </span>
        </p>
      </div>

      <svg
        viewBox="0 0 300 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn("h-[140px] w-[220px]", up ? "text-success" : "text-error")}
      >
        <path d={path} fill="none" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      </svg>
    </a>
  );
}

type MarketCardsProps = {
  id?: string;
  /** Başlık (46/54 SemiBold, ortalı; "\n" masaüstünde satır sonu) */
  title: string;
  /** Başlığın altındaki küçük not (Geist Mono) */
  note?: string;
  className?: string;
};

// Canlı borsa (Figma "Section: Canlı Borsa" 5493:50224): koyu tema; masaüstünde 1024px yüksek, içerik dikeyde ortalı.
// Ortada başlık (46/54 Inter SemiBold, -1px, iki satır), 16px altında not (13/16 Geist Mono, ikincil renk); 60px
// altında sonsuz dönen kartlar (270px, aralarında 32px, sayfa genişliğinde); 60px altında ortada 44px'lik önceki /
// sonraki butonları (1px çerçeve, Primary Border, aralarında 12px)
export function MarketCards({ id, title, note, className }: MarketCardsProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  // Ortadaki (seçili) kart; carousel "center" hizalı olduğu için seçili kart ortadadır
  const [selected, setSelected] = React.useState(2);
  React.useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);
  const arrowClass =
    "grid size-11 cursor-pointer place-items-center rounded-full border border-primary-border text-foreground transition-colors hover:bg-background-muted";

  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-hidden bg-background py-24 text-foreground md:flex md:h-[1024px] md:flex-col md:justify-center md:py-0",
        className
      )}
    >
      <h2 className="px-(--container-padding) text-center text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] text-foreground md:text-[46px] md:leading-[54px] md:tracking-[-1px] whitespace-pre-line">
        {title}
      </h2>
      {note && (
        <p className="mt-4 px-(--container-padding) text-center font-mono text-[13px] leading-4 text-foreground-secondary">
          {note}
        </p>
      )}

      {/* Kartlar sayfa genişliğinde, ortalı. Üstte 44px boşluk: üzerine gelince yükselen kart kırpılmasın (Figma'da
          nottan yükselen karta 60px) */}
      <Carousel setApi={setApi} opts={{ loop: true, align: "center", startIndex: 2 }} className="mt-6 md:mt-[60px]">
        <CarouselContent className="-ml-8 pt-11">
          {marketCards.map((card, i) => (
            <CarouselItem key={card.symbol} className="basis-[302px] pl-8">
              <Card card={card} active={i === selected} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="mt-12 flex justify-center gap-3 md:mt-[60px]">
        <button type="button" aria-label="Önceki" onClick={() => api?.scrollPrev()} className={arrowClass}>
          <ChevronLeft aria-hidden="true" className="size-[18px]" />
        </button>
        <button type="button" aria-label="Sonraki" onClick={() => api?.scrollNext()} className={arrowClass}>
          <ChevronRight aria-hidden="true" className="size-[18px]" />
        </button>
      </div>

    </section>
  );
}
