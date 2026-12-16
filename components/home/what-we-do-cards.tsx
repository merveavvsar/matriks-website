import type { CSSProperties } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const IMG = "/images/what-we-do-v5";
const IMG3 = "/images/what-we-do-v3";

export type WhatWeDoCard = {
  /** Kart başlığı (13/18 SemiBold) */
  title: string;
  /** Başlığın altındaki açıklama (12/16 Medium, %70 beyaz) */
  description: string;
  /** Kart zemini. "ai": zemini hero görseli (bulanık) + arama kutusu; ana sayfada hero bu karta küçülür */
  art: "screens" | "data" | "ai" | "corporate" | "algo";
};

// Hero → Ne yapıyoruz geçişi: hero (components/home/hero.tsx) kaydırma ilerlemesini bölüme --morph (0 → 1) olarak yazar.
// Değer yoksa (telefon, tablet, hareket azaltma) 1 sayılır, her şey görünür. start: belirmeye başladığı an, span: süre
const reveal = (start: number, span: number) => `clamp(0, calc((var(--morph, 1) - ${start}) / ${span}), 1)`;
const fadeUp = (start: number, span: number, distance: string): CSSProperties => ({
  opacity: reveal(start, span),
  transform: `translateY(calc((1 - ${reveal(start, span)}) * ${distance}))`,
});

// Kart zeminleri (Figma 2026-12-02): her kartın görseli Figma'daki yerleşimiyle (kart 237 × 340'a oranlı yüzdeler)
function CardArt({ art }: { art: WhatWeDoCard["art"] }) {
  const base = "pointer-events-none absolute max-w-none select-none";
  switch (art) {
    case "screens":
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${IMG}/card-screens.jpg`}
          alt=""
          width={1400}
          height={1120}
          loading="lazy"
          className={cn(base, "top-[-5.48%] left-[-52.4%] h-[110.88%] w-[199%]")}
        />
      );
    case "data":
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${IMG}/card-data.jpg`}
          alt=""
          width={800}
          height={1000}
          loading="lazy"
          className={cn(base, "inset-0 size-full object-cover")}
        />
      );
    case "corporate":
      return (
        <>
          {/* Zemin: Figma'da soldan sağa #8090a3 → #8191a2, üstte %20 siyahtan saydama gradyan */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#8090a3]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}/card-corporate.png`}
            alt=""
            width={557}
            height={800}
            loading="lazy"
            className={cn(base, "inset-0 size-full object-cover")}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/20 to-transparent"
          />
        </>
      );
    case "algo":
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${IMG}/card-algo.jpg`}
          alt=""
          width={697}
          height={1000}
          loading="lazy"
          className={cn(base, "inset-0 size-full object-cover")}
        />
      );
    default:
      return null;
  }
}

// Ne yapıyoruz (Figma "Section: Ne yapıyoruz" 5525:55848): koyu, üstte ve altta 100px; ortada başlık (46/54
// SemiBold, -1px, tek satır), 60px altında 5 kart (Figma 5525:55852; masaüstünde 1232px'e eşit paylaşılan 237 × 340,
// 20px köşe, iç boşluk 16 / 20px, aralarında 12px). Kartta üstte başlık (13/18 SemiBold, beyaz) + 12px altında
// açıklama (12/16 Medium, %70 beyaz), sağ altta 24px ok ikonu. Ortadaki (3.) yapay zeka kartının zemini hero görseli
// (kart genişliğinin %269'u, üste hizalı), üstünde %12 koyu + 20px bulanıklık ve 198 × 99'luk arama kutusu görseli
// (üstten 141px, ortalı). Kartların 60px altında açıklama (16/25 Medium, ikincil, 702px) ; buton yok (Figma 2026-12-03).
// heroMorph (ana sayfa): bölüm saydam (hero görseli arkasından geçebilsin), başlık, yan kartlar, ortadaki kartın
// katmanları ve alt metin hero'nun kaydırma ilerlemesiyle (--morph) sırayla belirir; başlık ise kartlar yerine
// oturduktan sonra (data-morph="done") kelime kelime belirir (kullanıcı isteği: küçülen görselle çakışmasın). Hero
// açıkken (data-morph var) ortadaki kartın kendi hero görseli gizlenir, yerine küçülen gerçek hero sahnesi görünür
export function WhatWeDoCards({
  id,
  title,
  items,
  description,
  cta,
  heroMorph = false,
  className,
}: {
  id?: string;
  title: string;
  items: WhatWeDoCard[];
  description: string;
  /** Açıklamanın altındaki buton (Figma 2026-12-03'te kaldırıldı; verilmezse görünmez) */
  cta?: { label: string; href: string };
  heroMorph?: boolean;
  className?: string;
}) {
  const lines = title.split("\n").map((line) => line.split(" "));
  let wordIndex = 0;

  return (
    <section
      id={id}
      data-hero-morph={heroMorph ? "" : undefined}
      className={cn(
        "group/wwd relative px-(--container-padding) py-20 text-foreground md:py-[100px]",
        heroMorph ? "bg-transparent" : "bg-background",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-[1232px] flex-col items-center gap-12 md:gap-[60px]">
        <h2 className="text-center text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] md:text-[46px] md:leading-[54px] md:tracking-[-1px]">
          {lines.map((words, l) => (
            <span key={l} className="md:block">
              {words.map((word, i) => {
                const n = wordIndex++;
                return (
                  <span key={i}>
                    <span
                      className="inline-block transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[morph=done]/wwd:delay-(--d) group-data-[morph=on]/wwd:translate-y-[0.4em] group-data-[morph=on]/wwd:opacity-0 motion-reduce:transition-none"
                      style={{ "--d": `${n * 70}ms` } as CSSProperties}
                    >
                      {word}
                    </span>
                    {i < words.length - 1 && " "}
                  </span>
                );
              })}
              {l < lines.length - 1 && " "}
            </span>
          ))}
        </h2>

        <ul className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, i) => {
            const hero = item.art === "ai";
            // Yan kartlar sondan önce (ortaya yakın olan önce), ortadaki kartın katmanları en son belirir
            const dist = Math.abs(i - (items.length - 1) / 2);
            const side = fadeUp(dist <= 1.5 ? 0.76 : 0.8, 0.16, "48px");
            const late = { opacity: reveal(0.86, 0.14) };
            return (
              <li
                key={item.title}
                data-hero-morph-target={hero ? "" : undefined}
                style={hero ? undefined : side}
                className="relative flex h-[340px] flex-col items-end justify-between overflow-hidden rounded-[20px] px-4 py-5 sm:last:col-span-2 lg:last:col-span-1"
              >
                {hero ? (
                  <>
                    {/* Hero görseli (Figma: kart genişliğinin %269,21'i, solda -%84,61, üste hizalı); ana sayfada geçiş
                        açıkken gizli, yerine hero'nun kendisi görünür */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${IMG3}/card-ai-hero.jpg`}
                      alt=""
                      width={1920}
                      height={1200}
                      loading="lazy"
                      className="pointer-events-none absolute top-0 left-[-84.61%] h-auto w-[269.21%] max-w-none select-none group-data-morph/wwd:invisible"
                    />
                    {/* Figma "Background blur": %12 koyu + 20px bulanıklık */}
                    <span
                      aria-hidden="true"
                      style={late}
                      className="pointer-events-none absolute inset-0 bg-[color-mix(in_srgb,var(--color-grey-1100)_12%,transparent)] backdrop-blur-[20px]"
                    />
                  </>
                ) : (
                  <CardArt art={item.art} />
                )}
                <div style={hero ? late : undefined} className="relative flex w-full flex-col items-start gap-3">
                  <p className="text-[13px] leading-[18px] font-semibold tracking-[-0.13px] text-foreground">
                    {item.title}
                  </p>
                  <p className="text-xs leading-4 font-medium tracking-[-0.12px] text-foreground/70">
                    {item.description}
                  </p>
                </div>
                {hero && (
                  // Arama kutusu (Figma "Inputs": 198 × 99, ortalı, kartın üstünden 141px)
                  <div
                    aria-hidden="true"
                    style={late}
                    className="pointer-events-none absolute top-[141px] left-1/2 h-[99px] w-[198px] -translate-x-1/2 overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${IMG}/ai-inputs.png`}
                      alt=""
                      width={1648}
                      height={816}
                      loading="lazy"
                      className="absolute top-0 left-[-0.49%] h-full w-[100.98%] max-w-none select-none"
                    />
                  </div>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}/arrow-right.svg`}
                  alt=""
                  width={24}
                  height={24}
                  style={hero ? late : undefined}
                  className="relative size-6 shrink-0"
                />
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col items-center gap-6" style={fadeUp(0.86, 0.14, "24px")}>
          <p className="max-w-[702px] text-center text-[15px] leading-[21px] font-medium tracking-[-0.16px] text-foreground-secondary md:text-base md:leading-[25px]">
            {description}
          </p>
          {cta && (
            <a
              href={cta.href}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-(--color-white) transition-opacity hover:opacity-85"
            >
              {cta.label}
              <ChevronRight aria-hidden="true" strokeWidth={2} className="size-[18px]" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
