import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Yan menüsüz, görsel ve metnin dönüşümlü sıralandığı bölümler (Ürün geliştirme sayfası). ServiceIntro ile aynı dil:
// 1232px'lik alan (önceden 1080px), 60px aralık, 35/44 başlık, 16/21 Medium ikincil metin, 20px köşeli görsel kutusu

// Bölüm grubu: isteğe bağlı ortalı başlık (35/44 SemiBold), isteğe bağlı tam genişlikte şerit (ör. kayan logolar) ve
// altında satırlar (aralarında 80px)
export function ShowcaseGroup({ title, strip, children }: { title?: string; strip?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-12 bg-background py-14 text-foreground md:gap-16 md:py-20">
      {title && (
        <h2 className="mx-auto max-w-[1232px] px-(--container-padding) text-center text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]">
          {title}
        </h2>
      )}
      {strip}
      <div className="px-(--container-padding)">
        <div className="mx-auto flex max-w-[1232px] flex-col gap-14 md:gap-20">{children}</div>
      </div>
    </section>
  );
}

// Bir satır: metin ve görsel yan yana; reverse ise görsel solda (masaüstünde). Telefonda önce metin, sonra görsel
export function ShowcaseRow({
  title,
  paragraphs,
  list,
  media,
  reverse = false,
}: {
  title: string;
  paragraphs?: string[];
  list?: string[];
  /** Yoksa metin tek başına, tam genişlikte */
  media?: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-10 lg:items-center lg:gap-[60px]",
        reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      )}
    >
      <div className="flex flex-1 flex-col gap-6">
        <h3 className="text-[26px] leading-[32px] font-semibold tracking-[-1px] md:text-[30px] md:leading-[38px]">{title}</h3>
        <div className="flex flex-col gap-[21px] text-base leading-[21px] font-medium tracking-[-0.16px] text-foreground-secondary">
          {paragraphs?.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {list && (
            <ul className="flex list-disc flex-col gap-2 ps-[22.5px]">
              {list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {media && <div className="w-full lg:w-[555px] lg:shrink-0">{media}</div>}
    </div>
  );
}

// Fotoğraf görseli: 3:2 kutuda kırpılarak doldurur
export function ShowcaseImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[20px] bg-background-muted">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="absolute inset-0 size-full object-cover select-none" />
    </div>
  );
}
