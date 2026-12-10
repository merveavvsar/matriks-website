import { cn } from "@/lib/utils";

export type FeatureCard = {
  title: string;
  /** 32px tek renk ikon: dosya yolu (maske; yazı rengiyle boyanır) ya da hazır ikon (ör. lucide; Kariyer yan hakları) */
  icon: string | React.ReactNode;
};

// Özellikler (Figma "section: özellikler" 5474:47055): açık tema, üstte ve altta 80px. 1232px'lik alanda 3 sütun kart
// (aralarında 16px); kart Background Muted, 16px köşe, 24px iç boşluk: 32px ikon, 24px altında başlık (17/22 Regular)
export function FeatureCards({ items, className }: { items: FeatureCard[]; className?: string }) {
  return (
    <section className={cn("bg-background px-(--container-padding) py-16 text-foreground md:py-20", className)}>
      <ul className="mx-auto grid w-full max-w-[1232px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.title} className="flex flex-col gap-6 rounded-[16px] bg-background-muted p-6">
            {typeof item.icon === "string" ? (
              <span
                aria-hidden="true"
                className="size-8 bg-current mask-contain mask-center mask-no-repeat"
                style={{ maskImage: `url(${item.icon})` }}
              />
            ) : (
              <span aria-hidden="true" className="size-8">
                {item.icon}
              </span>
            )}
            <p className="text-[17px] leading-[22px] tracking-[-0.17px]">{item.title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
