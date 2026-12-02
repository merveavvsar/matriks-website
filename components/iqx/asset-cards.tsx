import { cn } from "@/lib/utils";

export type AssetCard = {
  label: string;
  title: string;
  /** Kartın tamamını kaplayan görsel (zemin + illüstrasyon, Figma'dan) */
  image: string;
  /** Etiketin solundaki 20px ikon (tek renk; yazı rengiyle boyanır) */
  icon: string;
  /** İkonun 20px'lik alandaki boyutu (varsayılan alanın tamamı) */
  iconSize?: { width: number; height: number };
  href?: string;
};

// Varlıklar (Figma "Section: Varlıklar" 5335:12708): açık tema, üstte ve altta 100px. 1232px'lik alanda başlık
// (46/54 Inter SemiBold, -1px, ortalı), 80px altında 4 kart (296 × 400, aralarında 16px, 24px köşe). Kart görseli zemini
// ve illüstrasyonu içerir; üstünde 24px boşlukla ikon + etiket (16/21 Medium), 16px altında başlık (18/24 Medium)
export function AssetCards({
  id,
  title,
  items,
  className,
}: {
  id?: string;
  title: string;
  items: AssetCard[];
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("bg-background px-(--container-padding) py-20 text-foreground md:py-[100px]", className)}
    >
      <div className="mx-auto flex w-full max-w-[1232px] flex-col gap-10 md:gap-20">
        <h2 className="text-center text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] text-foreground md:text-[46px] md:leading-[54px] md:tracking-[-1px]">
          {title}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li
              key={item.label}
              className="relative aspect-[296/400] overflow-hidden rounded-[24px] bg-background-muted"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt=""
                width={592}
                height={800}
                loading="lazy"
                className="pointer-events-none absolute inset-0 size-full object-cover select-none"
              />
              <div className="relative flex flex-col gap-4 p-6">
                <p className="flex items-center gap-1.5 text-base leading-[21px] font-medium tracking-[-0.16px]">
                  <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center">
                    <span
                      className="size-full bg-current mask-contain mask-center mask-no-repeat"
                      style={{
                        maskImage: `url(${item.icon})`,
                        ...(item.iconSize && { width: item.iconSize.width, height: item.iconSize.height }),
                      }}
                    />
                  </span>
                  {item.label}
                </p>
                <h3 className="text-lg leading-6 font-medium tracking-[-0.18px]">
                  {item.href ? (
                    // Kartın tamamı tıklanabilir
                    <a href={item.href} className="after:absolute after:inset-0 after:content-['']">
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
