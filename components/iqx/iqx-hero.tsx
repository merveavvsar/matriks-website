import { cn } from "@/lib/utils";

export type StoreLink = {
  store: "app-store" | "google-play";
  href: string;
  /** Buton yazısı (varsayılan "App Store" / "Google Play") */
  label?: string;
};

const storeButton =
  "inline-flex h-11 items-center gap-1.5 rounded-full px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] transition-opacity hover:opacity-85";

// Mağaza butonları (Figma "Buttons" 5347:13094): App Store koyu, Google Play soluk zeminli; 18px'lik ikon alanı.
// Apple logosu yazı rengini alır (koyu butonda beyaz, Figma'daki gibi); Google logosu kendi renkleriyle. Temaya göre
// renk değiştirir: koyu temada App Store beyaz zeminli, Google Play koyu soluk zeminli (Figma 5288:10160)
export function StoreButton({ store, href, label, className }: StoreLink & { className?: string }) {
  const apple = store === "app-store";
  return (
    <a
      href={href}
      className={cn(
        storeButton,
        apple ? "bg-background-inverse text-foreground-inverted" : "bg-background-muted text-foreground",
        className
      )}
    >
      <span aria-hidden="true" className="flex size-[18px] items-center justify-center">
        {apple ? (
          <span
            className="h-[14.4px] w-[11.7px] bg-current mask-contain mask-center mask-no-repeat"
            style={{ maskImage: "url(/images/store/apple.svg)" }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/images/store/google.svg" alt="" width={14.4} height={14.4} className="block size-[14.4px]" />
        )}
      </span>
      {label ?? (apple ? "App Store" : "Google Play")}
    </a>
  );
}

// IQx hero (Figma "Section: Hero" 5288:10086): 1920 × 1389'luk görsel (gradyan zemin, elde telefon ve yüzen kartlar
// tek görselde) tam genişlikte; navbar üzerinde saydam ([data-nav-zone="light"]). Navbar'ın 80px altında ortalı içerik:
// başlık "IQx ile yeni nesil / yatırım deneyimi" (57/62 Inter SemiBold, -1px, iki satır; 2026-11-17 güncellemesiyle
// "IQx" altındaki renkli çizgi kalktı), 16px altında alt metin (16/21 Medium), 32px altında mağaza butonları (aralarında
// 12px)
export function IqxHero({
  description,
  stores,
  className,
}: {
  description: string;
  stores: StoreLink[];
  className?: string;
}) {
  return (
    <section
      data-nav-zone="light"
      className={cn(
        "relative overflow-hidden bg-background px-(--container-padding)",
        // Telefonda görsel alttan hizalı; masaüstünde 1389px, 1920'den genişte görsel oranıyla büyür
        "h-[1080px] md:h-[1389px] min-[1920px]:h-[72.34vw]",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/iqx/hero.jpg"
        srcSet="/images/iqx/hero-1920.jpg 1920w, /images/iqx/hero.jpg 3840w"
        sizes="(min-width: 1920px) 100vw, 1920px"
        alt="IQx uygulamasında hisse detay ekranı açık bir telefon; yanında yapay zeka skoru ve fiyat aralığı kartları"
        width={3840}
        height={2778}
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 size-full max-w-none object-cover object-bottom select-none"
      />

      <div className="relative mx-auto flex max-w-[679px] flex-col items-center gap-8 pt-[calc(var(--nav-height)+48px)] text-center md:pt-[calc(var(--nav-height)+80px)]">
        <div className="flex flex-col items-center gap-4">
          <h1 className="animate-hero-fade text-[40px] leading-[44px] font-semibold tracking-[-1px] text-foreground md:text-[57px] md:leading-[62px]">
            IQx ile yeni nesil <br className="max-sm:hidden" />
            yatırım deneyimi
          </h1>
          <p
            className="animate-hero-fade text-[15px] leading-[21px] font-medium tracking-[-0.16px] text-foreground md:text-base"
            style={{ animationDelay: "100ms" }}
          >
            {description}
          </p>
        </div>
        <div
          className="flex animate-hero-fade flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "200ms" }}
        >
          {stores.map((s) => (
            <StoreButton key={s.store} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
