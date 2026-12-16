"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PixelImage, type PixelTones } from "@/components/ui/pixel-image";

// Ürünler bölümündeki pikselli dağın ışık-gölge tonları (koyudan açığa), görseldeki gibi açık bej. Dağ arka planda
// sakin dursun diye (kullanıcı isteği, 2026-12-08) aralık dar tutulur: en koyu ton gold-300'ün biraz altında, en açık ton
// beyaza yakın; aradaki ara tonlar kütüphanede yok (kullanıcı yakın tonlara izin verdi). Işık alan yamaçlarda soluk krem
const MOUNTAIN_TONES: PixelTones = {
  bands: [
    "#cdc5b6",
    "#d2cbbe",
    "--color-gold-300",
    "#dcd7cd",
    "#e1ddd5",
    "#e6e3dc",
    "--color-gold-200",
    "#f0ede9",
    "--color-gold-100",
    "#f8f7f5",
  ],
  accent: "#f5efe2",
  accentLight: "#fbf8f2",
  spark: "--color-white",
};

export type ProductShowcase = {
  id: string;
  title: string;
  description: string;
  href: string;
  /** 464 × 378 görsel (2x: 928 × 756) */
  image: string;
};

// Kart: sonraki kart üstüne binerken hafifçe küçülür ve kararır (referans video); tamamen örtülünce görünmez
function Card({
  item,
  index,
  count,
  progress,
  reduce,
}: {
  item: ProductShowcase;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const last = index === count - 1;
  const span = 1 / Math.max(1, count - 1);
  const start = index * span;
  // Üstüne binen her kartla biraz daha geride kalır
  const scale = useTransform(
    progress,
    [start, Math.min(1, start + span), 1],
    [1, 0.94, 0.94 - (count - 2 - index) * 0.02]
  );
  const dim = useTransform(progress, [start, Math.min(1, start + span)], [0, 1]);

  return (
    <li
      // Kartlar aynı yüksekliğe yapışır; sonraki kart alttan gelip öncekinin üstüne biner. Aralık (48px) margin değil
      // alt boşluk: böylece yığın bitince tüm kartlar aynı anda bırakılır, öncekilerin kenarı görünmez
      className="sticky top-(--stack-top) pb-8 lg:pb-(--stack-gap)"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        style={reduce || last ? undefined : { scale }}
        className="relative mx-auto flex max-w-[960px] origin-top flex-col gap-4 overflow-hidden rounded-[24px] bg-background p-4 shadow-[0_1px_3px_rgb(0_0_0/0.05)] md:flex-row md:p-6"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt=""
          width={928}
          height={756}
          loading="lazy"
          className="aspect-[464/378] w-full shrink-0 rounded-[14px] object-cover select-none md:w-[46%] lg:w-[464px]"
        />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-6 p-2 md:gap-8 md:p-6">
          <div className="flex flex-1 flex-col gap-3 md:gap-5">
            <h3 className="text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground md:text-2xl md:leading-[30px]">
              {item.title}
            </h3>
            <p className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-muted">
              {item.description}
            </p>
          </div>
          <a
            href={item.href}
            aria-label={`${item.title}: daha fazla öğren`}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-background-primary-muted px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-black transition-opacity hover:opacity-85"
          >
            Daha fazla öğren
            <ChevronRight aria-hidden="true" strokeWidth={2} className="size-[18px]" />
          </a>
        </div>
        {/* Geride kalan kart hafifçe kararır */}
        {!reduce && !last && (
          <motion.span
            aria-hidden="true"
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 rounded-[24px] bg-overlay/30"
          />
        )}
      </motion.article>
    </li>
  );
}

// Bireysel ürünler (Figma "Section: Bireysel Ürünler" 5528:59313): açık tema, Background Muted; üstte 80px, altta 120px.
// Ortada başlık (46/54 SemiBold, -1px, iki satır) ve 16px altında açıklama (16/25 Medium, ikincil, 700px); 60px altında
// 960px'lik ürün kartları (aralarında 48px): beyaz, 24px köşe, 24px iç boşluk, hafif gölge; solda 464 × 378 görsel (14px
// köşe), sağda başlık (24/30 SemiBold), 20px altında açıklama (14/19 Medium, soluk), altta "Daha fazla öğren ›" (soluk
// hap). Altta dağ silueti (hero'daki görsel, yatay çevrilmiş, "exclusion" karışımıyla açık tonda).
// Kaydırınca kartlar ekranın dikey ortasında sabitlenir, sıradaki kart öncekinin üstüne biner (referans video); son kart
// yerine oturunca hepsi birlikte kayar. Başlık sabitlenmez, kartların üstünde normal akışla kayar (kullanıcı isteği:
// önemli olan kartların ortada olması)
export function ProductStack({
  id,
  title,
  description,
  items,
  className,
}: {
  id?: string;
  title: string;
  description: string;
  items: ProductShowcase[];
  className?: string;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = !!useReducedMotion();
  // Kartların yapıştığı çizgi (px) ve li yüksekliği (kart + aralık)
  const [top, setTop] = useState(0);
  const [itemH, setItemH] = useState(0);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const measure = () => {
      const first = el.firstElementChild as HTMLElement | null;
      // Yapışma çizgisi: kartın hesaplanmış "top" değeri (vh içeren calc px'e çözülür)
      setTop(first ? parseFloat(getComputedStyle(first).top) || 0 : 0);
      setItemH(first?.offsetHeight ?? 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // İlk kart yapıştığında 0, son kart yapıştığında 1
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: [`start ${top}px`, `end ${top + itemH}px`],
  });

  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-clip bg-background-muted px-(--container-padding) pt-16 pb-16 text-foreground md:pt-20 md:pb-[88px] lg:pb-[72px]",
        className
      )}
    >
      {/* overflow-clip: overflow-hidden kartların yapışmasını (sticky) bozardı */}
      {/* Dağ silueti (Figma: 1920 × 669, bölümün altında). Aynı görsel ve maske, iletişim bölümündeki manzara gibi
          kare kare piksellere çevrilerek çizilir (kullanıcı isteği, 2026-12-08): desen iletişim bölümündeki manzarayla
          ve ışık-gölgesi aynı, renkler bej (gold) tonları */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[669px] w-[max(1920px,100%)] -translate-x-1/2"
      >
        <PixelImage src="/images/hero-v3/mountain.jpg" maskSrc="/images/hero-v3/mountain-mask.png" tones={MOUNTAIN_TONES} flipX />
      </div>

      {/* Masaüstünde kart (426px) ekranın dikey ortasına sabitlenir (navbar aşağı kaydırırken gizlendiği için tam ekran
          ortası; kısa ekranlarda kompakt navbar'ın 24px altından aşağı inmez). Kartlar arası aralık ekran yüksekliğine
          göre: sabitlenen kart ekranda tek başına durur, sıradaki kart ekranın altından gelir (en az Figma'daki 48px);
          son kartın fazladan aralığı negatif margin'le geri alınır. Başlık normal akışta, kartların 60px üstünde */}
      <div className="relative mx-auto flow-root w-full max-w-[1232px] lg:[--stack-gap:max(48px,calc(100vh-var(--stack-top)-402px))] lg:[--stack-top:max(88px,calc(50vh-213px))]">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] md:text-[46px] md:leading-[54px] md:tracking-[-1px] md:whitespace-pre-line">
            {title}
          </h2>
          <p className="max-w-[700px] text-[15px] leading-[21px] font-medium tracking-[-0.16px] text-foreground-secondary md:text-base md:leading-[25px]">
            {description}
          </p>
        </div>

        <ol
          ref={listRef}
          className="mt-12 w-full max-lg:[--stack-top:calc(var(--nav-height)+16px)] md:mt-[60px] lg:mb-[calc(48px-var(--stack-gap))]"
        >
          {items.map((item, i) => (
            <Card key={item.id} item={item} index={i} count={items.length} progress={scrollYProgress} reduce={reduce} />
          ))}
        </ol>
      </div>
    </section>
  );
}
