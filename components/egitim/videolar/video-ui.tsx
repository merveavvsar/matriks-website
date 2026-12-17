import { ArrowUpRight, Play } from "lucide-react";
import { getProduct, isoDate, videoPath, YOUTUBE_CHANNEL_URL, type EduVideo } from "@/lib/videolar";
import { cn } from "@/lib/utils";

// Eğitici videolar sayfaları (liste ve video detayı) için ortak parçalar. "use client" yok: hem istemci bileşeni
// (VideosPage) hem sunucu bileşeni (video detayı) kullanıyor.

export const containerClass = "mx-auto w-full max-w-[calc(1232px+2*var(--container-padding))] px-(--container-padding)";

/** Rozet tonları (haber kategori rozetleriyle aynı 5 stilden; lib/news BADGE) */
const TONES = {
  warning: "bg-(--color-orange-500-a10) text-warning",
  primary: "bg-(--color-blue-600-a10) text-primary",
  success: "bg-(--color-green-500-a10) text-success",
} as const;

/** Rozet (Figma "Haber/Kategori rozeti" 6159:1702): 4px köşe, 4px yan / 2px dikey boşluk, %10–15 zemin; 13/16 Geist
 *  Mono. Kartta ürün adı, öne çıkan videoda "Yeni bölüm" (turuncu) */
export function Badge({
  children,
  tone,
  className,
}: {
  children: React.ReactNode;
  tone: keyof typeof TONES;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-[4px] px-1 py-0.5 font-mono text-[13px] leading-4 whitespace-nowrap",
        TONES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Oynat düğmesi (Figma "Oynat" 6543:924 / 6546:1502): beyaz daire, gölge 0 8 24 %30; kartta 56px (20px ikon),
 *  öne çıkan videoda ve oynatıcıda 80px (32px ikon). Görsel; tıklama kartın / oynatıcının kendisinde */
export function PlayBadge({ size = "md", className }: { size?: "md" | "lg"; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid place-items-center rounded-full bg-(--color-white) text-(--color-black) shadow-[0_8px_24px_rgba(5,5,5,0.3)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105",
        size === "lg" ? "size-16 md:size-20" : "size-14",
        className
      )}
    >
      <Play
        fill="currentColor"
        strokeWidth={0}
        className={cn("translate-x-[1px]", size === "lg" ? "size-6 md:size-8" : "size-5")}
      />
    </span>
  );
}

/** Süre etiketi (Figma "Süre" 6543:927): Grey 1100 zemin, tam yuvarlak, 8px yan / 2px dikey boşluk, 11/14 Geist Mono
 *  beyaz. `lg` (video detayı, 6570:37968): 12px / 4px boşluk, 15/18 */
export function Duration({ value, size = "md", className }: { value: string; size?: "md" | "lg"; className?: string }) {
  return (
    <span
      className={cn(
        "absolute rounded-full bg-(--color-grey-1100) font-mono text-(--color-white) tabular-nums",
        size === "lg" ? "px-3 py-1 text-[15px] leading-[18px]" : "px-2 py-0.5 text-[11px] leading-[14px]",
        className
      )}
    >
      <span className="sr-only">Süre: </span>
      {value}
    </span>
  );
}

/** Bölüm ve tarih (Figma "Bölüm ve tarih" 6543:932): "Bölüm 20" 12/14 Geist Mono Medium (Primary), 8px aralıkla 3px
 *  nokta ve tarih (12/14 Geist Mono, ikincil). `dot` yoksa aralık 6px (En çok izlenenler, 6570:38563) */
export function EpisodeMeta({ v, dot = true, className }: { v: EduVideo; dot?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center font-mono text-xs leading-[14px] whitespace-nowrap tabular-nums",
        dot ? "gap-2" : "gap-1.5",
        className
      )}
    >
      <span className="font-medium text-primary">Bölüm {v.episode}</span>
      {dot && <span aria-hidden="true" className="size-[3px] rounded-full bg-foreground-dimmed" />}
      <time dateTime={isoDate(v.date)} className="text-foreground-secondary">
        {v.date}
      </time>
    </span>
  );
}

/** Kapak görseli: kaplar, hover'da hafif büyür (kartın group'u ile) */
function Cover({ src, className }: { src: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className={cn(
        "absolute inset-0 size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
        className
      )}
    />
  );
}

/**
 * Video kartı (Figma "Video: Bölüm 20" 6546:1510): 1px çerçeve (Secondary Border), 24px köşe, 12px iç boşluk. Üstte
 * 209px görsel (16px köşe, %20 karartma): ortada 56px oynat, sol üstte ürün rozeti, sağ altta süre. Altında 8px yan /
 * 20px üst / 8px alt boşluklu içerik (aralarında 12px): bölüm · tarih, başlık (18/24 SemiBold), özet (14/19, ikincil) ve
 * sağa yaslı "Hemen izle" (14/19 SemiBold Primary + 20px ok). Satırdaki kartlar eşit boyda; link en altta
 */
export function VideoCard({ v }: { v: EduVideo }) {
  const product = getProduct(v.product);
  return (
    <a
      href={videoPath(v)}
      className="group flex h-full flex-col rounded-[24px] border border-secondary-border bg-background p-3 transition-colors hover:border-primary-border"
    >
      <span className="relative block aspect-[371/209] w-full overflow-hidden rounded-[16px] bg-background-muted">
        <Cover src={v.image} />
        <span aria-hidden="true" className="absolute inset-0 bg-(--color-black)/20" />
        <PlayBadge className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <Badge tone={product.tone} className="absolute top-3 left-3">
          {product.badge}
        </Badge>
        <Duration value={v.duration} className="right-2.5 bottom-3" />
      </span>
      <span className="flex flex-1 flex-col gap-3 px-2 pt-5 pb-2">
        <EpisodeMeta v={v} />
        <span className="text-lg leading-6 font-semibold tracking-[-0.18px] text-foreground">{v.title}</span>
        <span className="text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">{v.summary}</span>
        <span className="mt-auto flex justify-end">
          <span className="inline-flex items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity group-hover:opacity-80">
            Hemen izle
            <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
          </span>
        </span>
      </span>
    </a>
  );
}

/**
 * Öne çıkan video (Figma 6544:958): 542px, 24px köşe; görsel üzerinde üstten %25'ten itibaren siyaha (%85) geçiş. Altta
 * 40px boşlukla (aralarında 16px): "Yeni bölüm" rozeti, tarih (12/14 Geist Mono), başlık (35/44 SemiBold, en çok 700px)
 * ve özet (18/24, en çok 640px). Oynat düğmesi (80px) metnin üstünde kalan alanın tam ortasında (kullanıcı isteği: ekran
 * daralınca kaymasın, metinle de çakışmasın; Figma'da ortanın 81px üstünde); süre sağ altta (40px içeride). Görsel
 * üzerinde olduğu için koyu tema renkleri (data-theme="default"). Telefonda özet en çok 3 satır
 */
export function FeaturedVideo({ v, title, className }: { v: EduVideo; title: string; className?: string }) {
  return (
    <a
      href={videoPath(v)}
      data-theme="default"
      className={cn(
        "group relative isolate flex min-h-[560px] flex-col justify-end gap-4 overflow-hidden rounded-[24px] bg-background-muted p-6 text-foreground md:min-h-[542px] md:p-10",
        className
      )}
    >
      <Cover src={v.image} className="-z-10" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-(--color-black)/0 from-25% to-(--color-black)/85" />
      <Duration value={v.duration} className="right-6 bottom-6 md:right-10 md:bottom-10" />

      {/* Metnin üstündeki boş alan: oynat düğmesi bu alanın tam ortasında */}
      <span className="grid min-h-[120px] flex-1 place-items-center">
        <PlayBadge size="lg" />
      </span>
      <span className="flex flex-col items-start gap-4">
        <Badge tone="warning">Yeni bölüm</Badge>
        <time dateTime={isoDate(v.date)} className="font-mono text-xs leading-[14px] text-foreground-secondary">
          {v.date}
        </time>
      </span>
      <span className="max-w-[700px] text-[26px] leading-8 font-semibold tracking-[-0.8px] text-foreground md:text-[35px] md:leading-[44px] md:tracking-[-1px]">
        {title}
      </span>
      <span className="line-clamp-3 max-w-[640px] pr-14 text-base md:line-clamp-none leading-[22px] tracking-[-0.16px] text-foreground-secondary md:text-lg md:leading-6 md:tracking-[-0.18px]">
        {v.summary}
      </span>
    </a>
  );
}

/**
 * En çok izlenenler (Figma 6544:964): 1px çerçeveli kart, 24px köşe, 20px yan / 24px dikey boşluk; başlık (16/25
 * SemiBold), 16px altında satırlar (aralarında 1px çizgi ve 16px boşluk): 88px görsel (14px köşe) ve 16px yanında bölüm
 * tarih (6px aralıklı, noktasız) + 6px altında başlık (15/23 SemiBold). Masaüstünde yanındaki öne çıkan videoyla aynı boyda
 */
export function PopularVideos({ items, className }: { items: EduVideo[]; className?: string }) {
  return (
    <aside
      aria-labelledby="en-cok-izlenenler"
      className={cn("flex flex-col gap-4 rounded-[24px] border border-secondary-border bg-background px-5 py-6", className)}
    >
      <h2 id="en-cok-izlenenler" className="text-base leading-[25px] font-semibold tracking-[-0.16px] text-foreground">
        En çok izlenenler
      </h2>
      <ol className="flex flex-1 flex-col justify-between gap-4">
        {items.map((v) => (
          <li key={videoPath(v)} className="border-b border-secondary-border pb-4 last:border-b-0 last:pb-0">
            <a href={videoPath(v)} className="group flex items-center gap-4">
              <span className="relative size-[88px] shrink-0 overflow-hidden rounded-[14px] bg-background-muted">
                <Cover src={v.image} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <EpisodeMeta v={v} dot={false} />
                <span className="line-clamp-2 text-[15px] leading-[23px] font-semibold tracking-[-0.15px] text-foreground transition-colors group-hover:text-foreground-secondary">
                  {v.title}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}

/**
 * YouTube kanalı bandı (Figma "Section: YouTube kanalı" 6544:990 / 6570:37996): koyu zemin, 80px dikey boşluk; solda üst
 * başlık (12/14 Geist Mono, ikincil), 12px altında başlık (35/44 SemiBold) ve 12px altında açıklama (15/23, ikincil);
 * sağda "YouTube'da abone ol" (44px beyaz hap). Telefonda alt alta
 */
export function YouTubeBand({ title, description }: { title: string; description: string }) {
  return (
    <section aria-labelledby="youtube-kanali" data-theme="default" className="bg-background py-20 text-foreground">
      <div className={cn(containerClass, "flex flex-col gap-8 md:flex-row md:items-center md:justify-between")}>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="font-mono text-xs leading-[14px] text-foreground-secondary uppercase">YouTube kanalı</p>
          <h2
            id="youtube-kanali"
            className="text-[28px] leading-9 font-semibold tracking-[-0.8px] text-foreground md:text-[35px] md:leading-[44px] md:tracking-[-1px]"
          >
            {title}
          </h2>
          <p className="text-[15px] leading-[23px] tracking-[-0.15px] text-foreground-secondary">{description}</p>
        </div>
        <a
          href={YOUTUBE_CHANNEL_URL}
          className="inline-flex h-11 shrink-0 items-center self-start rounded-full bg-background-primary-muted px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-black transition-opacity hover:opacity-85 md:self-auto"
        >
          YouTube’da abone ol
        </a>
      </div>
    </section>
  );
}
