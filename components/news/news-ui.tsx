import { categoryBadgeClass, categoryLabel, stamp } from "@/lib/news";
import { cn } from "@/lib/utils";

// Haber sayfaları (Matriks Haber ve haber detayı) için ortak parçalar. "use client" yok: hem istemci bileşeni
// (NewsPage) hem sunucu bileşeni (haber detayı) kullanıyor.

/** Görsel kutusu: kapak, köşe yuvarlak; hover'da hafif büyür (kartın group'u ile) */
export function Thumb({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden bg-background-muted", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
    </span>
  );
}

/** Reklam alanı (yer tutucu): soluk zemin, kesikli çerçeve, ortada etiket ve ölçü. TODO: reklam sunucusuna bağlanacak */
export function AdSlot({ size, className }: { size: string; className?: string }) {
  return (
    <aside
      aria-label="Reklam"
      className={cn(
        "flex flex-col items-center justify-center gap-1 rounded-[24px] border border-dashed border-primary-border bg-background-muted text-center",
        className
      )}
    >
      <span className="font-mono text-[11px] leading-[14px] tracking-[0.08em] text-foreground-muted uppercase">
        Reklam alanı
      </span>
      <span className="font-mono text-xs leading-4 text-foreground-dimmed">{size}</span>
    </aside>
  );
}

/** Haber künyesi (Figma 5279:9631; sitedeki tüm haber listelerinde aynı): kategori rozeti (4px köşe, 4px yan / 2px
 *  dikey boşluk, %10–15 zeminli; 5 renk stili, lib/news CATEGORY_BADGES) ve 8px yanında tarih · saat (soluk); ikisi de
 *  13/16 Geist Mono. Tarih tek biçimde ("18.11.2026 · 11:04"). `dateTime` verilirse tarih <time> etiketiyle yazılır */
export function NewsMeta({
  category,
  time,
  dateTime,
  className,
}: {
  /** Kategori anahtarı (NEWS_CATEGORIES); verilmezse sadece tarih · saat (ör. Matriks Haber'deki şirket ve sektörel
   *  haberler, kullanıcı isteği) */
  category?: string;
  time: string;
  dateTime?: string;
  className?: string;
}) {
  const date = stamp(time);
  return (
    <span
      className={cn(
        "flex flex-wrap items-center gap-2 font-mono text-[13px] leading-4 text-foreground-muted tabular-nums",
        className
      )}
    >
      {category && (
        <span className={cn("rounded-[4px] px-1 py-0.5 whitespace-nowrap", categoryBadgeClass(category))}>
          {categoryLabel(category)}
        </span>
      )}
      {dateTime ? <time dateTime={dateTime}>{date}</time> : <span>{date}</span>}
    </span>
  );
}

/**
 * Son Haberler kartı (Figma 5858:9859): 1px çerçeve, 24px köşe, 20px iç boşluk; başlık (17/22 SemiBold), 12px altında
 * numaralı liste: numara 20/24 Geist Mono (soluk), 20px sağında künye ve 12px altında başlık (14/19 SemiBold, en çok 2
 * satır); satırlar arasında 1px çizgi. `stretch` (Matriks Haber manşeti): kart yanındaki manşet kartıyla aynı boyda,
 * satırlar eşit yükseklikte ve içerik dikeyde ortalı; yoksa satırlar içerik kadar (haber detayının sağ kolonu)
 */
export function LatestNewsCard({
  items,
  stretch,
  className,
}: {
  items: { id?: string; title: string; category: string; time: string; href: string }[];
  stretch?: boolean;
  className?: string;
}) {
  const titleId = stretch ? "gundem" : "son-haberler";
  return (
    <aside
      aria-labelledby={titleId}
      className={cn("flex flex-col rounded-[24px] border border-secondary-border bg-background p-5", !stretch && "pb-2", className)}
    >
      <h2 id={titleId} className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">
        Son Haberler
      </h2>
      <ol className={cn("mt-3 flex flex-col", stretch && "flex-1")}>
        {items.map((n, i) => (
          <li
            key={n.href}
            className={cn("flex border-b border-secondary-border last:border-b-0", stretch && "flex-1")}
          >
            <a href={n.href} className="group flex flex-1 items-center py-3">
              <span className="flex min-w-0 flex-1 gap-5">
                <span className="shrink-0 font-mono text-xl leading-6 text-foreground-dimmed tabular-nums">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <NewsMeta category={n.category} time={n.time} />
                  <span className="mt-3 line-clamp-2 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground transition-colors group-hover:text-foreground-secondary">
                    {n.title}
                  </span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
