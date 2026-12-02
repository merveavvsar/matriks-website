"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { getLenis } from "@/lib/scroll-control";
import { cn } from "@/lib/utils";

/** Bir içerik bloğu: başlık, paragraflar, madde listesi ve/veya görsel */
export type ServiceBlock = {
  title: string;
  /** Paragraflar arasında bir satır (20px) boşluk; paragraf içindeki "\n" satır sonu */
  paragraphs?: string[];
  list?: string[];
  /** Metnin altında 290px yüksekliğinde görsel (Background Muted zemin, contain) */
  image?: { src: string; width: number; height: number; alt: string };
};

export type ServiceFeature = {
  title: string;
  /** 24px tek renk ikon (maske; yazı rengiyle boyanır) */
  icon: string;
};

export type ServiceProduct = {
  name: string;
  blocks: ServiceBlock[];
  /** Blokların altında kart ızgarası (yan menüde son öğe) */
  features?: { title: string; items: ServiceFeature[] };
};

// Figma "Body L/Regular": 15/20, ikincil
const BODY = "text-[15px] leading-5 tracking-[-0.15px] text-foreground-secondary";
// Figma "Heading 4/Semibold": 24/30
const BLOCK_TITLE = "text-2xl leading-[30px] font-semibold tracking-[-1px] text-foreground";

// Üst bölüm (Figma "Section: Ürün içeriği" 6019:49705): koyu, navbar + 80px / 80px, altta Secondary Border çizgi.
// Ortada başlık (57/62 SemiBold, -1px; iki satır), 16px altında alt metin (16/21 Medium), 32px altında mavi buton
export function ServiceHero({
  title,
  subtitle,
  cta,
}: {
  title: string;
  subtitle: string;
  cta: { label: string; href: string };
}) {
  return (
    <section className="border-b border-secondary-border bg-background px-(--container-padding) pt-[calc(var(--nav-height)+56px)] pb-14 text-foreground md:pt-[calc(var(--nav-height)+80px)] md:pb-20">
      <div className="mx-auto flex max-w-[1080px] flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-[40px] leading-[46px] font-semibold tracking-[-1px] whitespace-pre-line md:text-[57px] md:leading-[62px]">
            {title}
          </h1>
          <p className="text-base leading-[21px] font-medium tracking-[-0.16px]">{subtitle}</p>
        </div>
        <a
          href={cta.href}
          className="inline-flex h-11 items-center rounded-full bg-primary px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-(--color-white) transition-opacity hover:opacity-85"
        >
          {cta.label}
        </a>
      </div>
    </section>
  );
}

// Tanım bölümü (Figma 6019:49811): koyu, 80px / 80px; solda başlık (35/44 SemiBold) ve 32px altında paragraflar
// (16/21 Medium, ikincil, aralarında bir satır), 60px sağda 555 × 413 görsel (20px köşe); 1080px'lik alanda. Mobilde alt alta
export function ServiceIntro({
  title,
  paragraphs,
  image,
}: {
  title: string;
  paragraphs: string[];
  image: { src: string; width: number; height: number; alt: string };
}) {
  return (
    <section className="bg-background px-(--container-padding) py-14 text-foreground md:py-20">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-10 lg:flex-row lg:items-center lg:gap-[60px]">
        <div className="flex flex-1 flex-col gap-8">
          <h2 className="text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]">
            {title}
          </h2>
          <div className="flex flex-col gap-[21px] text-base leading-[21px] font-medium tracking-[-0.16px] text-foreground-secondary">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[555/413] w-full overflow-hidden rounded-[20px] bg-background-muted lg:w-[555px] lg:shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover select-none"
          />
        </div>
      </div>
    </section>
  );
}

function Block({ block, first, last }: { block: ServiceBlock; first: boolean; last: boolean }) {
  return (
    <div
      className={cn("flex flex-col gap-8 pb-12", first ? "pt-0" : "pt-12", !last && "border-b border-secondary-border")}
    >
      <h3 className={BLOCK_TITLE}>{block.title}</h3>
      {block.paragraphs && (
        <div className={cn("flex flex-col gap-5 whitespace-pre-line", BODY)}>
          {block.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
      {block.list && (
        <ul className={cn("max-w-[640px] list-disc ps-[22.5px]", BODY)}>
          {block.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {block.image && (
        <div className="relative h-[220px] overflow-hidden rounded-[16px] bg-background-muted md:h-[290px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            loading="lazy"
            className="absolute inset-0 size-full object-contain select-none"
          />
        </div>
      )}
    </div>
  );
}

// Ürünler (Figma "Section: Ürün içeriği" 5466:45795): koyu, 60px / 60px. Üstte "Ürünlerimiz" (35/44 SemiBold) ve sağda
// ürün sekmeleri (35px haplar; seçili ters zemin, diğerleri çerçeveli soluk yazı), altında 24px boşluk + çizgi. 60px
// altında solda 300px yan menü (seçili ürünün blok başlıkları + kartların başlığı), 60px sağda 720px içerik
// (Figma 2026-11-27: alan 1080px).
// Yan menü (Figma 6019:50082): solda 1px Primary Border çizgi, öğeler arası 16px, öğe 10px × 4px, 16/21; seçili öğe
// SemiBold birincil yazı ve çizginin üstünde beyaz (ters zemin) parça, diğerleri Medium Text Muted.
// Kullanıcı isteği: kaydırırken solda sabit kalır (sticky), içerik ayrı kayar; ekranda okunan blok vurgulanır,
// tıklanınca o bloğa kayar. Telefon / tablette yan menü yok
export function ServiceProducts({ title = "Ürünlerimiz", products }: { title?: string; products: ServiceProduct[] }) {
  const [active, setActive] = useState(0);
  const [current, setCurrent] = useState(0);
  const baseId = useId();
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const product = products[active];
  // Yan menü öğeleri: bloklar ve (varsa) kart bölümü; blockRefs aynı sırada
  const sections = [...product.blocks.map((b) => b.title), ...(product.features ? [product.features.title] : [])];

  // Okunan blok: üst kenarı ekranın üst %35'lik çizgisini geçmiş son blok
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let next = 0;
      blockRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) next = i;
      });
      setCurrent(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [active]);

  const goTo = useCallback((i: number) => {
    const el = blockRefs.current[i];
    if (!el) return;
    // Bloğun başlığı navbar'ın altında, biraz boşlukla kalsın (ilk blokta üst boşluk yok)
    const offset = -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-height")) || 64) - (i === 0 ? 32 : -16);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
    setCurrent(i);
  }, []);

  const selectProduct = (i: number) => {
    setActive(i);
    setCurrent(0);
    blockRefs.current = [];
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + products.length) % products.length;
    selectProduct(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <section className="bg-background px-(--container-padding) py-12 text-foreground md:py-[60px]">
      <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-10 md:gap-[60px]">
        <div className="flex flex-col gap-5 border-b border-secondary-border pb-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]">
            {title}
          </h2>
          <div
            role="tablist"
            aria-label={title}
            onKeyDown={onKeyDown}
            className="-mx-(--container-padding) flex gap-3 overflow-x-auto px-(--container-padding) [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {products.map((p, i) => (
              <button
                key={p.name}
                id={`${baseId}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`${baseId}-panel`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => selectProduct(i)}
                className={cn(
                  "inline-flex h-[35px] shrink-0 items-center rounded-full border px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap transition-colors",
                  i === active
                    ? "border-transparent bg-background-inverse text-foreground-inverted"
                    : "border-primary-border text-foreground-dimmed hover:text-foreground-secondary"
                )}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-[60px]">
          {/* Yan menü: sayfa kayarken navbar'ın altında sabit kalır */}
          <nav
            aria-label={`${product.name} içindekiler`}
            className="sticky top-[calc(var(--nav-height)+32px)] hidden w-[300px] shrink-0 lg:block"
          >
            <ul className="flex flex-col gap-4 border-l border-primary-border">
              {sections.map((label, i) => (
                <li key={label}>
                  <a
                    href={`#${baseId}-block-${i}`}
                    aria-current={i === current ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(i);
                    }}
                    className={cn(
                      "-ml-px block border-l px-2.5 py-1 text-base leading-[21px] tracking-[-0.16px] transition-colors duration-200",
                      i === current
                        ? "border-background-inverse font-semibold text-foreground"
                        : "border-transparent font-medium text-foreground-muted hover:text-foreground-secondary"
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            key={active}
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active}`}
            className="flex min-w-0 flex-1 animate-fade-in flex-col motion-reduce:animate-none"
          >
            {product.blocks.map((block, i) => (
              <div
                key={block.title}
                id={`${baseId}-block-${i}`}
                ref={(el) => {
                  blockRefs.current[i] = el;
                }}
              >
                <Block
                  block={block}
                  first={i === 0}
                  last={i === product.blocks.length - 1 && !product.features}
                />
              </div>
            ))}
            {product.features && (
              // Kartlar (Figma 6019:50071): başlık + 3 sütun kart (aralarında 16px); kart Background Muted, 16px köşe,
              // 24px iç boşluk: 24px ikon, en az 24px altında başlık (16/21 SemiBold); satırdaki kartlar eşit yükseklikte
              <div
                id={`${baseId}-block-${product.blocks.length}`}
                ref={(el) => {
                  blockRefs.current[product.blocks.length] = el;
                }}
                className="flex flex-col gap-8 pt-12 pb-12"
              >
                <h3 className={BLOCK_TITLE}>{product.features.title}</h3>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {product.features.items.map((item) => (
                    <li
                      key={item.title}
                      className="flex flex-col justify-between gap-6 rounded-[16px] bg-background-muted p-6"
                    >
                      <span
                        aria-hidden="true"
                        className="size-6 bg-current mask-contain mask-center mask-no-repeat"
                        style={{ maskImage: `url(${item.icon})` }}
                      />
                      <p className="text-base leading-[21px] font-semibold tracking-[-0.16px]">{item.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
