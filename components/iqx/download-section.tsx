import { StoreButton, type StoreLink } from "@/components/iqx/iqx-hero";
import { ContactLandscape } from "@/components/kurumsal/contact-landscape";
import { cn } from "@/lib/utils";

const IMG = "/images/iqx/download";

// Uygulamayı indir (Figma "Section: Uygulamayı İndir" 5288:10160): üstte 100px, altta 120px (dar ekranda 200px).
// Zemin iletişim bölümündeki gibi (kullanıcı isteği, 2026-12-08): Background Muted ve aynı piksel manzara (6px'lik
// pikseller, aynı renkler); sırt farklı: iki yanda yüksek tepeler, ortada alçak vadi, yazı ve butonlar vadinin üstünde.
// Ortada 93px'lik uygulama ikonu (25px köşe), 32px altında başlık (35/44 SemiBold), 12px altında açıklama (16/21 Medium,
// en fazla 610px), 32px altında mağaza butonları (aralarında 12px): App Store koyu, Google Play beyaz
export function DownloadSection({
  id,
  title,
  description,
  stores,
  icon = `${IMG}/iqx-logo.png`,
  className,
}: {
  id?: string;
  title: string;
  description: string;
  stores: StoreLink[];
  icon?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative min-h-[700px] overflow-hidden bg-background-muted px-(--container-padding) pt-[100px] pb-[200px] text-foreground md:pb-[120px]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0">
        <ContactLandscape variant="valley" />
      </div>
      <div className="relative mx-auto flex w-full max-w-[1232px] flex-col items-center gap-8 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} alt="" width={260} height={260} loading="lazy" className="size-[93px] rounded-[25px]" />
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]">
              {title}
            </h2>
            <p className="max-w-[610px] text-[15px] leading-[21px] font-medium tracking-[-0.16px] md:text-base">
              {description}
            </p>
          </div>
          <div data-theme="inverse" className="flex flex-wrap items-center justify-center gap-3">
            {stores.map((s) => (
              <StoreButton
                key={s.store}
                {...s}
                className={s.store === "google-play" ? "bg-(--color-white) text-foreground" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
