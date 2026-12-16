import { Marquee } from "@/components/ui/cinematic-logo-cloud-utils/marquee";
import { cn } from "@/lib/utils";

export type MarqueeLogo = {
  name: string;
  /** Logo dosyası (public/ altından); olduğu gibi, renkleri değişmeden gösterilir */
  src: string;
  width: number;
  height: number;
  /** Koyu renkli logolar için: logo, ters temanın zemininde (koyu temada açık) yuvarlak köşeli kutuda */
  surface?: boolean;
};

// Kayan logo şeridi (Figma "Section: Logo" 5656:78600; çizgili ızgara görünümü kullanıcı isteği, 2026-11-18): üstte
// 60px, altta boşluk yok (şerit bölümün tabanına oturur); isteğe bağlı başlık (16/21 Medium, ikincil, ortalı), 40px altında tam genişlikte, üstü ve altı 1px çizgili
// (Secondary Border) şerit. Logolar dikey çizgilerle ayrılmış hücrelerin (masaüstünde 226 × 180, telefonda 160 × 120)
// ortasında, kendi boyutunda ve renginde; hücreler çizgileriyle birlikte sonsuz kayar, üzerine gelince durur
export function LogoMarquee({ logos, title, className }: { logos: MarqueeLogo[]; title?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-10 bg-background pt-[60px]", className)}>
      {title && (
        <p className="px-(--container-padding) text-center text-[15px] leading-[21px] font-medium tracking-[-0.16px] text-foreground-secondary md:text-base">
          {title}
        </p>
      )}
      <Marquee speed={45} gap={0} className="w-full border-y border-secondary-border [mask-image:none]">
        {/* Logolar iki kez: bir tur geniş ekranları da (2034px+) doldursun, kayarken boşluk görünmesin */}
        {[...logos, ...logos].map((logo, i) => (
          <span
            key={`${logo.name}-${i}`}
            aria-hidden={i >= logos.length || undefined}
            className="flex h-[120px] w-[160px] shrink-0 items-center justify-center border-r border-secondary-border md:h-[180px] md:w-[226px]"
          >
            <span className={cn(logo.surface && "rounded-[16px] bg-background-inverse p-2")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className="block max-w-none"
                style={{ width: logo.width, height: logo.height }}
              />
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
