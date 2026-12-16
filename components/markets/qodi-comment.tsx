import { Lock } from "lucide-react";
import type { StockDetail } from "@/lib/stock-data";
import { cardSurfaceClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Görünen kısım: hissenin günlük hareketinden üretilen tek cümlelik özet (geçici, gerçek Qodi yorumu gelecek) */
function teaser(stock: StockDetail) {
  const cur = stock.isIndex ? "" : "₺";
  const up = stock.change >= 0;
  return `${stock.symbol} günü %${num2.format(Math.abs(stock.change))} ${up ? "yükselişle" : "düşüşle"} ${cur}${num2.format(stock.price)} seviyesinden kapattı; fiyat önceki kapanışın ${up ? "üzerinde" : "altında"}.`;
}

// Qodi yorumu (Figma "Qodi Yorumu", 5282:10064): 1px çerçeve, 20px köşe. Üstte 168px'lik görsel (Qodi logosu dahil piksel görsel, Figma'dan),
// altında içerik (yanlarda ve altta 20px): başlık (17/22 Medium) + "Yapay zeka" rozeti, 16px altında iki satırlık
// özet (14/19, ikincil renk); 32px altında soluk zeminli şerit: kilit + "Yorumun tamamı Qodi’de" ve "Satın al" butonu (birincil mavi zemin, beyaz yazı; Figma 5279:9519)
export function QodiComment({ stock, className }: { stock: StockDetail; className?: string }) {
  return (
    <section
      aria-labelledby="qodi-yorumu"
      className={cn("overflow-hidden rounded-[20px] border border-secondary-border", cardSurfaceClass, className)}
    >
      {/* Üstte kullanıcının Figma'ya eklediği piksel görsel (Figma "Qodi Yorumu" 5279:9519, 2026-12-09; logo görselin
          içinde): public/images/qodi/qodi-card-pixel.png (1520 × 672). İçerik 16px üstüne biner */}
      <div className="relative -mb-4 h-[168px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/qodi/qodi-card-pixel.png"
          alt=""
          width={1520}
          height={672}
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <div className="relative flex flex-col gap-8 px-5 pb-5">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <h2 id="qodi-yorumu" className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">
              Qodi Yorumu
            </h2>
            <span className="rounded-full bg-blue-600-a10 px-2 py-[3px] text-xs leading-4 font-medium tracking-[-0.12px] text-primary-strong">
              Yapay zeka
            </span>
          </div>
          <p className="line-clamp-2 text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">
            {teaser(stock)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-full bg-background-muted py-1 pr-1 pl-4">
          <span className="flex items-center gap-[5px] text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground-secondary">
            <Lock className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            Yorumun tamamı Qodi’de
          </span>
          {/* TODO: Satın alma linki geçici */}
          <a
            href="#qodi-satin-al"
            className="shrink-0 rounded-full bg-primary px-3.5 py-[7px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-white transition-opacity hover:opacity-85"
          >
            Satın al
          </a>
        </div>
      </div>
    </section>
  );
}
