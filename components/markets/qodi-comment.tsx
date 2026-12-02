import { Lock } from "lucide-react";
import type { StockDetail } from "@/lib/stock-data";
import { cardSurfaceClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

/** Figma "Satın al" buton zemini (AI token'ları) */
const BUY_GRADIENT =
  "linear-gradient(269.85deg, var(--color-ai-sky) 1.13%, var(--color-ai-royal) 34.23%, var(--color-ai-violet) 70.34%, var(--color-ai-purple) 98.32%)";

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Görünen kısım: hissenin günlük hareketinden üretilen tek cümlelik özet (geçici, gerçek Qodi yorumu gelecek) */
function teaser(stock: StockDetail) {
  const cur = stock.isIndex ? "" : "₺";
  const up = stock.change >= 0;
  return `${stock.symbol} günü %${num2.format(Math.abs(stock.change))} ${up ? "yükselişle" : "düşüşle"} ${cur}${num2.format(stock.price)} seviyesinden kapattı; fiyat önceki kapanışın ${up ? "üzerinde" : "altında"}.`;
}

// Qodi yorumu (Figma "Qodi Yorumu", 5282:10064): 1px çerçeve, 20px köşe. Üstte 168px'lik görsel (Qodi logosu, Figma'dan),
// 16px üstüne binen içerik (yanlarda ve altta 20px): başlık (17/22 Medium) + "Yapay zeka" rozeti, 16px altında iki satırlık
// özet (14/19, ikincil renk); 32px altında soluk zeminli şerit: kilit + "Yorumun tamamı Qodi’de" ve "Satın al" butonu (AI gradyan zemin, beyaz yazı)
export function QodiComment({ stock, className }: { stock: StockDetail; className?: string }) {
  return (
    <section
      aria-labelledby="qodi-yorumu"
      className={cn("overflow-hidden rounded-[20px] border border-secondary-border", cardSurfaceClass, className)}
    >
      {/* Görselin alt yarısı kart zeminine erir: açık temada görselin kendi beyazıyla aynı, koyu temada başlık görselin
          üzerinde okunur kalır */}
      <div className="relative -mb-4 h-[168px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/qodi-card.png"
          alt=""
          width={1520}
          height={672}
          className="block size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-background" />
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
            className="shrink-0 rounded-full px-3.5 py-[7px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-white transition-opacity hover:opacity-85"
            style={{ backgroundImage: BUY_GRADIENT }}
          >
            Satın al
          </a>
        </div>
      </div>
    </section>
  );
}
