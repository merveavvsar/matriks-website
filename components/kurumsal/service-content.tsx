"use client";

import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  DocArticle,
  DocBadge as Badge,
  DocBlocks,
  DocButton,
  DocCards,
  type BadgeTone,
  type DocBlock,
  type DocPart,
  type DocSection,
} from "@/components/kurumsal/doc-content";
import { getLenis } from "@/lib/scroll-control";
import { pillTabClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

/** Bir içerik bloğu: başlık, paragraflar, madde listesi ve/veya görsel */
export type ServiceImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Çoklu görselde kırpma oranı (genişlik / yükseklik); verilmezse görselin kendi oranı */
  aspect?: number;
  /** Tek görselde açık (beyaz) zemin: beyaz zeminli veya şeffaf lacivert çizimler (ör. HFT mimari şemaları) */
  light?: boolean;
  /** Tek görsel kutuyu tamamen doldurur (kırpılır; yükseklik aynı, yanlarda boşluk kalmaz), ör. tam sayfa illüstrasyon */
  cover?: boolean;
};

export type ServiceBlock = {
  title: string;
  /** Paragrafların üstünde kalın (17/22 SemiBold, ana renk) giriş cümlesi; paragraflardan bir satır (20px) boşlukla ayrılır */
  lead?: string;
  /** Paragraflar arasında bir satır (20px) boşluk; paragraf içindeki "\n" satır sonu */
  paragraphs?: string[];
  list?: string[];
  /** Metnin altında görsel: tek görsel 290px'lik soluk zeminli kutuda (contain); birden fazlaysa zeminsiz, yan yana, ortalı */
  image?: ServiceImage | ServiceImage[];
  /** Yan menüdeki ad (verilmezse başlık); ör. başlık "Piyasa Yapıcılık ve Hazine", menüde "Piyasa Yapıcılık" */
  menuLabel?: string;
  /** Bölümün altındaki alt başlıklı bloklar (yan menüde ayrı öğe olmaz, bu bölümün içinde görünür) */
  sub?: ServiceBlock[];
  /** Alt bloklar ayrı çerçeveli panellerde (ör. HFT platform modülleri: her modülün metni, görseli ve kartları bir arada) */
  subPanels?: boolean;
  /** Metnin altında eylem butonları (ör. demo talebi ve broşür bağlantıları); görselden önce */
  actions?: ReactNode;
  /** Metinden sonra özel görsel bileşen (ör. temsili ürün ekranı) */
  visual?: ReactNode;
  /** Sağ yanda görsel: verilirse metin (paragraflar + liste) solda, bu bileşen sağda durur (masaüstünde) */
  aside?: ReactNode;
  /** Doküman düzeninde de yan görsel sağda, metin (giriş cümlesi, paragraflar / doc parçaları) solda (masaüstünde);
   *  verilmezse doküman düzeninde yan görsel metnin altında, ortalı */
  asideRight?: boolean;
  /** Metnin (ve varsa görselin) altında ikonlu kart ızgarası */
  cards?: ServiceFeature[];
  /** Kart ızgarasının sütun sayısı; verilmezse 3 (4 kartta 2) */
  cardColumns?: 2 | 3;
  /** Başlığın üstünde küçük hap etiket, ör. modül adı ("LOB Engine") */
  badge?: string;
  /** Etiketin rengi (verilmezse gri) */
  badgeTone?: BadgeTone;
  /** Metnin (ve yan görselin) altında küçük değer kartları, ör. { value: "1024", label: "Eş zamanlı enstrüman" } */
  stats?: { value: string; label: string }[];
  /** Doküman düzeninde paragraflar ve liste yerine bu parçalar (tablo, özet, not kutusu vb.; metinler aynı) */
  doc?: DocBlock[];
  /** Metnin altında numaralı adım kartları, aralarında ok (ör. HFT "Nasıl çalışır?": 1 → 2 → 3) */
  steps?: ServiceStep[];
};

export type ServiceStep = {
  title: string;
  description: string;
  /** Kartın altında küçük değer etiketi, ör. "< 70 ns" */
  metric?: string;
};

export type ServiceFeature = {
  title: string;
  /** Başlığın altında kısa açıklama (14/19 Medium, ikincil); yoksa kartta sadece başlık */
  description?: string;
  /** 24px tek renk ikon (maske; yazı rengiyle boyanır) */
  icon?: string;
  /** Başlığın üstünde küçük etiket, ör. adım numarası ("01") */
  eyebrow?: string;
  /** Başlığın üstünde hap etiket (ikon yerine), ör. "Sorun" / "Çözüm" */
  badge?: string;
  /** Vurgulu kart: marka renginin açık tonu zemin ve çerçeve, etiket marka renginde (ör. "Çözüm" kartı) */
  highlight?: boolean;
  /** Doküman düzeninde kart bağlantısı (ör. sayfadaki bölüm: "#backoffice") */
  href?: string;
};

export type ServiceProduct = {
  name: string;
  /** Adres çubuğundaki "#slug" ile bu ürün seçili açılır (ör. menüden "XML Feeder"e tıklayınca); sekmeler arası geçişte de güncellenir */
  slug?: string;
  blocks: ServiceBlock[];
  /** Blokların altında kart ızgarası (yan menüde son öğe) */
  features?: { title: string; items: ServiceFeature[] };
};

// Figma "Body L/Regular": 15/20, ikincil
const BODY = "text-[15px] leading-5 tracking-[-0.15px] text-foreground-secondary";
// Figma "Heading 4/Semibold": 24/30
const BLOCK_TITLE = "text-2xl leading-[30px] font-semibold tracking-[-1px] text-foreground";
// Bölümün içindeki alt blokların başlığı
const SUB_TITLE = "text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground";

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
      <div className="mx-auto flex max-w-[1232px] flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-[40px] leading-[46px] font-semibold tracking-[-1px] whitespace-pre-line md:text-[57px] md:leading-[62px]">
            {title}
          </h1>
          {/* Uzun alt metin tek satıra yayılmasın: en fazla 700px, satırlar dengeli (kullanıcı isteği, 2026-12-07) */}
          <p className="max-w-[700px] text-base leading-[21px] font-medium tracking-[-0.16px] text-balance">{subtitle}</p>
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
// (16/21 Medium, ikincil, aralarında bir satır), 60px sağda 555 × 413 görsel (20px köşe); 1232px'lik alanda (önceden 1080px). Mobilde alt alta
export function ServiceIntro({
  title,
  paragraphs,
  image,
  visual,
}: {
  title: string;
  paragraphs: string[];
  /** fit "contain": görsel kırpılmadan sığar; light: açık (beyaz) zemin, şeffaf illüstrasyonlar için */
  image?: ServiceImage & { fit?: "cover" | "contain"; light?: boolean; /** Kırpılırken görselin hangi kısmı kalsın (varsayılan orta) */ position?: "top" | "center" };
  /** Görsel yerine kodla çizilmiş şema (ör. FinALGO şeması): aynı genişlikte, yüksekliği içeriğe göre; çerçevesiz,
   *  doğrudan sayfa zemininde */
  visual?: ReactNode;
}) {
  return (
    <section className="bg-background px-(--container-padding) py-14 text-foreground md:py-20">
      <div className="mx-auto flex max-w-[1232px] flex-col gap-10 lg:flex-row lg:items-center lg:gap-[60px]">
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
        {visual ? (
          // Şemalı tanım bölümünde metin ve şema eşit genişlikte (kullanıcı isteği, 2026-12-07)
          <div className="w-full min-w-0 lg:flex-1">{visual}</div>
        ) : (
          image && (
            <div
              className={cn(
                "relative aspect-[555/413] w-full overflow-hidden rounded-[20px] lg:w-[555px] lg:shrink-0",
                // Şeffaf illüstrasyonlar açık zeminli gelir (3B görselin altındaki beyaz gölge koyu zeminde görünür kalıyordu)
                image.light ? "bg-white" : "bg-background-muted"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                fetchPriority="high"
                className={cn(
                  "absolute inset-0 size-full select-none",
                  image.fit === "contain" ? "object-contain p-6" : image.position === "top" ? "object-cover object-top" : "object-cover"
                )}
              />
            </div>
          )
        )}
      </div>
    </section>
  );
}

// Kartlar (Figma 6019:50071): 3 sütun kart (aralarında 16px); kart Background Muted, 16px köşe, 24px iç boşluk: 24px ikon,
// en az 24px altında başlık (16/21 SemiBold) ve varsa 8px altında açıklama (14/19 Medium, ikincil); satırdaki kartlar eşit
// yükseklikte
function FeatureGrid({ items, columns }: { items: ServiceFeature[]; columns?: 2 | 3 }) {
  // Sütun sayısı verilmediyse: 4 kart 2 × 2 dizilir (3 + 1 yerine); diğerlerinde 3 sütun
  const cols = columns === 2 || (!columns && items.length === 4) ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={cn("grid gap-4", cols)}>
      {items.map((item) => (
        <li
          key={item.title}
          className={cn(
            "flex flex-col justify-between gap-6 rounded-[16px] border p-6",
            item.highlight ? "border-blue-600/60 bg-blue-600-a15" : "border-transparent bg-background-muted"
          )}
        >
          {item.badge ? (
            <Badge highlight={item.highlight}>{item.badge}</Badge>
          ) : item.icon ? (
            <span
              aria-hidden="true"
              className="size-6 bg-current mask-contain mask-center mask-no-repeat"
              style={{ maskImage: `url(${item.icon})` }}
            />
          ) : item.eyebrow ? (
            <span className="font-mono text-[13px] leading-4 text-foreground-muted">{item.eyebrow}</span>
          ) : null}
          <div className="flex flex-col gap-2">
            <p className="text-base leading-[21px] font-semibold tracking-[-0.16px]">{item.title}</p>
            {item.description && (
              <p className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-secondary">
                {item.description}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export type { BadgeTone };

// Küçük değer kartları (eski sitedeki HFT modüllerinin altındaki "1024 · Eş zamanlı enstrüman" kutuları): kartlarla aynı
// zemin ve köşe, yan yana 3 (mobilde alt alta); değer 20/26 SemiBold, altında etiket (13/18 Medium, ikincil)
function StatCards({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <li key={item.label} className="flex flex-col gap-1 rounded-[16px] bg-background-muted px-5 py-4">
          <p className="text-xl leading-[26px] font-semibold tracking-[-0.4px] text-foreground">{item.value}</p>
          <p className="text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground-secondary">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}

// Adım kartları (eski sitedeki HFT "Nasıl çalışır?" düzeni; kullanıcı isteği, 2026-12-07): numaralı kartlar yan yana,
// aralarında ok (mobilde alt alta, ok aşağı bakar). Kart: Background Muted, 16px köşe, 24px iç boşluk; üstte marka
// renginde numara kutusu, başlık (16/21 SemiBold), açıklama (14/19 Medium, ikincil); en altta değer etiketi (11px SemiBold,
// marka renginin açık tonu zeminde; sığmazsa alt satıra geçer). Değer etiketleri kartların altında hizalı; iç boşluk 20px
function StepFlow({ steps }: { steps: ServiceStep[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-6 md:flex-row">
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex min-w-0 flex-1">
          {/* Ok kartlar arasındaki 24px boşluğun ortasında (yer kaplamaz) */}
          {i > 0 && (
            <ArrowRight
              aria-hidden="true"
              className="absolute -top-5 left-1/2 size-4 -translate-x-1/2 rotate-90 text-primary md:top-1/2 md:-left-5 md:translate-x-0 md:-translate-y-1/2 md:rotate-0"
            />
          )}
          <div className="flex flex-1 flex-col gap-4 rounded-[16px] bg-background-muted p-5">
            <span className="inline-flex size-8 items-center justify-center rounded-[8px] bg-primary font-mono text-sm text-(--color-white)">
              {i + 1}
            </span>
            <div className="flex flex-col gap-2">
              <p className="text-base leading-[21px] font-semibold tracking-[-0.16px]">{step.title}</p>
              <p className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-secondary">
                {step.description}
              </p>
            </div>
            {step.metric && (
              <span className="mt-auto inline-flex min-h-7 w-fit items-center rounded-[14px] bg-blue-600-a15 px-2.5 py-1.5 text-[11px] leading-4 font-semibold tracking-[-0.1px] text-blue-200 in-data-[theme=inverse]:text-blue-700">
                {step.metric}
              </span>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

// Bir bloğun içeriği: başlık, metin, görseller ve kartlar. `sub`: bölümün içindeki alt blok (daha küçük başlık)
function BlockBody({ block, sub = false }: { block: ServiceBlock; sub?: boolean }) {
  const heading = sub ? <h4 className={SUB_TITLE}>{block.title}</h4> : <h3 className={BLOCK_TITLE}>{block.title}</h3>;
  // Başlığın üstünde varsa küçük hap etiket (ör. modül adı; eski sitedeki gibi)
  const title = block.badge ? (
    <div className="flex flex-col items-start gap-3">
      <Badge tone={block.badgeTone}>{block.badge}</Badge>
      {heading}
    </div>
  ) : (
    heading
  );
  // Metin kısmı: paragraflar ve madde listesi (sağ yan görsel varsa onunla yan yana, yoksa alt alta)
  const text = (
    <>
      {(block.lead || block.paragraphs) && (
        <div className={cn("flex flex-col gap-5 whitespace-pre-line", BODY)}>
          {block.lead && (
            <p className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">{block.lead}</p>
          )}
          {block.paragraphs?.map((p, i) => (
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
    </>
  );
  return (
    <div className="flex flex-col gap-8">
      {block.aside ? (
        // Başlık ve metin solda, görsel sağda; görselin üstü başlığın üstüyle aynı hizada
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="flex min-w-0 flex-1 flex-col gap-8">
            {title}
            {text}
            {/* Eylem butonları metin sütununda kalır (HFT Genel Bakış; kullanıcı isteği, 2026-12-07) */}
            {block.actions}
          </div>
          <div className="shrink-0">{block.aside}</div>
        </div>
      ) : (
        <>
          {title}
          {text}
          {block.actions}
        </>
      )}
      {block.visual}
      {Array.isArray(block.image) ? (
        // Birden fazla görsel (ör. web + mobil ekran): zeminsiz, yan yana, ortalı; yüksekliği ortak. `aspect` verilirse
        // görsel o orana kırpılır (üstten hizalı)
        <div className="flex h-[190px] items-center justify-center gap-4 sm:h-[260px] md:h-[340px] md:gap-6">
          {block.image.map((img) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading="lazy"
              style={{ aspectRatio: img.aspect ?? `${img.width} / ${img.height}` }}
              className="h-full w-auto min-w-0 rounded-[20px] object-cover object-top select-none"
            />
          ))}
        </div>
      ) : (
        block.image && (
          <div
            className={cn(
              "relative h-[220px] overflow-hidden rounded-[16px] md:h-[290px]",
              block.image.light ? "bg-white" : "bg-background-muted"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={block.image.src}
              alt={block.image.alt}
              width={block.image.width}
              height={block.image.height}
              loading="lazy"
              className={cn("absolute inset-0 size-full object-contain select-none", block.image.light && "p-4")}
            />
          </div>
        )
      )}
      {block.steps && <StepFlow steps={block.steps} />}
      {block.stats && <StatCards items={block.stats} />}
      {block.cards && <FeatureGrid items={block.cards} columns={block.cardColumns} />}
    </div>
  );
}

// Yan menüdeki bir bölüm: bloğun içeriği ve (varsa) altındaki alt bloklar
function Block({ block, first, last }: { block: ServiceBlock; first: boolean; last: boolean }) {
  return (
    <div
      className={cn("flex flex-col gap-12 pb-12", first ? "pt-0" : "pt-12", !last && "border-b border-secondary-border")}
    >
      <BlockBody block={block} />
      {block.subPanels ? (
        // Her alt blok kendi panelinde (20px köşe, ince çerçeve, 24 / 32px iç boşluk); paneller arası 24px
        <div className="-mt-6 flex flex-col gap-6">
          {block.sub?.map((sb) => (
            <div key={sb.title} className="rounded-[20px] border border-secondary-border p-6 md:p-8">
              <BlockBody block={sb} sub />
            </div>
          ))}
        </div>
      ) : (
        block.sub?.map((sb) => <BlockBody key={sb.title} block={sb} sub />)
      )}
    </div>
  );
}

// Ürünler (Figma "Section: Ürün içeriği" 5466:45795): koyu, 60px / 60px. Üstte "Ürünlerimiz" (35/44 SemiBold) ve sağda
// ürün sekmeleri (35px haplar; seçili ters zemin, diğerleri çerçeveli soluk yazı), altında 24px boşluk + çizgi. 60px
// altında solda 300px yan menü (seçili ürünün blok başlıkları + kartların başlığı), 60px sağda 872px içerik
// (Figma 2026-11-27'de alan 1080px'ti; kullanıcı isteğiyle 1232px).
// Yan menü (Figma 6019:50082): solda 1px Primary Border çizgi, öğeler arası 16px, öğe 10px × 4px, 16/21; seçili öğe
// SemiBold birincil yazı ve çizginin üstünde beyaz (ters zemin) parça, diğerleri Medium Text Muted.
// Kullanıcı isteği: kaydırırken solda sabit kalır (sticky), içerik ayrı kayar; ekranda okunan blok vurgulanır,
// tıklanınca o bloğa kayar. Telefon / tablette yan menü yok
export function ServiceProducts({
  title = "Ürünlerimiz",
  products,
  hideTabs = false,
}: {
  /** Sekmelerin erişilebilir adı (görünmez). Sembol detaydaki gibi görünür başlık yok, yalnızca sola yaslı ürün
   *  sekmeleri, altında çizgi yok (kullanıcı isteği, 2026-12-07; önce yalnızca HFT'deydi) */
  title?: string;
  products: ServiceProduct[];
  /** Tek ürünlü sayfalarda "Ürünlerimiz" başlığı ve ürün sekmeleri gösterilmez; yan menü ve içerik aynen kalır */
  hideTabs?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [current, setCurrent] = useState(0);
  const baseId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const product = products[active];
  // Yan menü öğeleri: bloklar ve (varsa) kart bölümü; blockRefs aynı sırada
  const sections = [...product.blocks.map((b) => b.menuLabel ?? b.title), ...(product.features ? [product.features.title] : [])];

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
    // Seçili ürün adreste de görünsün (paylaşılabilir; hashchange tetiklemez)
    const slug = products[i]?.slug;
    if (slug) window.history.replaceState(null, "", `#${slug}`);
  };

  // Adresteki "#slug" bir ürüne denk geliyorsa o ürün seçili açılır ve ürünler bölümüne kayılır (menüdeki "XML Feeder"
  // gibi linkler). Sayfa açılırken ve aynı sayfadayken hash değişince (hashchange) çalışır
  useEffect(() => {
    const sync = () => {
      const i = products.findIndex((p) => p.slug && p.slug === window.location.hash.slice(1));
      if (i < 0) return;
      setActive(i);
      setCurrent(0);
      blockRefs.current = [];
      // Yeni ürün çizildikten sonra bölümün başına kay (navbar'ın altında)
      requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-height")) || 64;
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(el, { offset: -nav, immediate: true });
        else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - nav });
      });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [products]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + products.length) % products.length;
    selectProduct(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <section ref={sectionRef} className="bg-background px-(--container-padding) py-12 text-foreground md:py-[60px]">
      {/* Yan menü + içerik toplamı 1232px (kullanıcı isteği, 2026-12-07; önceden 1080px): tüm kurumsal ürün sayfaları */}
      <div className="mx-auto flex w-full max-w-[1232px] flex-col gap-10 md:gap-[60px]">
        {!hideTabs && (
          <div className="flex flex-col gap-5">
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
                  // Sembol detaydaki sekmelerle aynı (pillTabClass; kullanıcı isteği, 2026-12-07): seçili sekme soluk dolgulu
                  className={pillTabClass(i === active)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        )}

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
                <FeatureGrid items={product.features.items} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Doküman düzeni (kullanıcı isteği, 2026-12-08: tüm kurumsal ürün sayfaları Polar dokümanları gibi). Sayfaların mevcut
// verisi (ServiceProduct / ServiceBlock) olduğu gibi kullanılır: üst bölüm sola yaslı başlık, "Nedir?" tanımı ilk bölüm,
// her blok bir bölüm (sağdaki "Bu sayfada" menüsünde), alt bloklar bölümün içinde alt başlık. Birden fazla ürün varsa
// sekme yok; ürünler alt alta, her biri kendi başlığıyla ("#slug" adresi o ürüne gider)

// Türkçe başlıktan adres parçası: "Piyasa Yapıcılık ve Hazine" → "piyasa-yapicilik-ve-hazine"
const TR: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
export function slugify(text: string) {
  return text
    .replace(/[çğıİöşüâîû]/g, (c) => TR[c] ?? c)
    .toLowerCase()
    .replace(/[çğıöşü]/g, (c) => TR[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Tek görsel: soluk (veya açık) zeminli, köşeli kutuda kırpılmadan; birden fazla görsel yan yana, yüksekliği ortak
function DocImages({ image }: { image: ServiceImage | ServiceImage[] }) {
  if (Array.isArray(image)) {
    return (
      <div className="flex h-[190px] items-center justify-center gap-4 sm:h-[260px] md:h-[340px] md:gap-6">
        {image.map((img) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            loading="lazy"
            style={{ aspectRatio: img.aspect ?? `${img.width} / ${img.height}` }}
            className="h-full w-auto min-w-0 rounded-[16px] object-cover object-top select-none"
          />
        ))}
      </div>
    );
  }
  return (
    <div
      className={cn(
        "relative h-[220px] overflow-hidden rounded-xl border border-secondary-border md:h-[290px]",
        image.light ? "bg-white" : "bg-background-muted"
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className={cn(
          "absolute inset-0 size-full select-none",
          image.cover ? "object-cover" : "object-contain",
          image.light && !image.cover && "p-4"
        )}
      />
    </div>
  );
}

// Bir bloğun içeriği doküman parçaları olarak (başlık hariç): giriş cümlesi, paragraflar, liste, butonlar, yan görsel
// (doküman sütununda metnin altında, ortalı), görseller, adımlar, değer kartları ve kartlar
function blockContent(block: ServiceBlock): DocBlock[] {
  const text: DocBlock[] = [];
  if (block.lead) text.push({ kind: "lead", text: block.lead });
  if (block.doc) text.push(...block.doc);
  else {
    block.paragraphs?.forEach((p) => text.push({ kind: "p", text: p }));
    if (block.list) text.push({ kind: "list", items: block.list });
  }
  const out: DocBlock[] = [];
  if (block.aside && block.asideRight) {
    // Metin solda, yan görsel sağda (mobilde alt alta, görsel ortalı)
    out.push({
      kind: "visual",
      node: (
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
          <DocBlocks blocks={text} />
          <div className="flex justify-center">{block.aside}</div>
        </div>
      ),
    });
  } else out.push(...text);
  if (block.actions) out.push({ kind: "visual", node: block.actions });
  if (block.aside && !block.asideRight)
    out.push({ kind: "visual", node: <div className="flex justify-center">{block.aside}</div> });
  if (block.visual) out.push({ kind: "visual", node: block.visual });
  if (block.image) out.push({ kind: "visual", node: <DocImages image={block.image} /> });
  if (block.steps) out.push({ kind: "visual", node: <StepFlow steps={block.steps} /> });
  if (block.stats) out.push({ kind: "visual", node: <StatCards items={block.stats} /> });
  if (block.cards) {
    out.push({
      kind: "visual",
      node: <DocCards items={block.cards} columns={block.cardColumns === 2 ? 2 : block.cardColumns} />,
    });
  }
  return out;
}

// Blok → bölüm: alt bloklar alt başlıkla (subPanels'te her biri çerçeveli panelde, başlığın üstünde varsa etiketi)
function blockSection(block: ServiceBlock, idPrefix = ""): DocSection {
  const blocks = blockContent(block);
  block.sub?.forEach((sb) => {
    const inner = blockContent(sb);
    const heading = (
      <div className="flex flex-col items-start gap-3">
        {sb.badge && <Badge tone={sb.badgeTone}>{sb.badge}</Badge>}
        <h3 className="text-xl leading-[26px] font-semibold tracking-[-0.5px] text-foreground">{sb.title}</h3>
      </div>
    );
    blocks.push({
      kind: "visual",
      node: block.subPanels ? (
        <div className="flex flex-col gap-5 rounded-[20px] border border-secondary-border p-6 md:p-8">
          {heading}
          <DocBlocks blocks={inner} />
        </div>
      ) : (
        <div className="flex flex-col gap-5 pt-4">
          {heading}
          <DocBlocks blocks={inner} />
        </div>
      ),
    });
  });
  return {
    id: idPrefix + slugify(block.menuLabel ?? block.title),
    title: block.title,
    menuLabel: block.menuLabel,
    badge: block.badge ? <Badge tone={block.badgeTone}>{block.badge}</Badge> : undefined,
    blocks,
  };
}

function productSections(product: ServiceProduct, idPrefix = ""): DocSection[] {
  const sections = product.blocks.map((b) => blockSection(b, idPrefix));
  if (product.features) {
    sections.push({
      id: idPrefix + slugify(product.features.title),
      title: product.features.title,
      blocks: [{ kind: "cards", items: product.features.items }],
    });
  }
  return sections;
}

export type ServiceDocIntro = {
  title: string;
  paragraphs: string[];
  /** `boxHeight`: masaüstünde kutunun yüksekliği (px; verilmezse 16:9). Görsel kutunun ortasında */
  image?: ServiceImage & { fit?: "cover" | "contain"; light?: boolean; position?: "top" | "center"; boxHeight?: number };
  visual?: ReactNode;
  /** Görselden sonra doküman parçaları (ör. bölümlere bağlantı kartları, özet tablosu) */
  blocks?: DocBlock[];
};

// Kurumsal ürün sayfasının doküman gövdesi: başlık (ServiceHero'nun başlık, alt metin ve butonu), varsa tanım bölümü
// (ServiceIntro'nun içeriği) ve ürünlerin bölümleri. SSS varsa ikincil buton ve menü bağlantısı
export function ServiceDoc({
  eyebrow,
  title,
  lead,
  cta,
  faqHref,
  intro,
  products,
  extraSections = [],
  tocExtra = [],
}: {
  /** Kurumsal menüdeki grup adı, ör. "Kurumsal altyapı" */
  eyebrow: string;
  title: string;
  lead: string;
  cta: { label: string; href: string };
  /** Sayfada SSS varsa adresi (ör. "#sss") */
  faqHref?: string;
  intro?: ServiceDocIntro;
  products: ServiceProduct[];
  /** Ürün bölümlerinden sonra gelen ek bölümler */
  extraSections?: DocSection[];
  /** "Bu sayfada" menüsünün altındaki ek bağlantılar (ör. dokümanın dışındaki karşılaştırma tablosu) */
  tocExtra?: { label: string; href: string }[];
}) {
  const FAQ = "Sık sorulan sorular";
  const introSection: DocSection[] = intro
    ? [
        {
          id: slugify(intro.title),
          title: intro.title,
          blocks: [
            ...intro.paragraphs.map((p): DocBlock => ({ kind: "p", text: p })),
            ...(intro.visual ? [{ kind: "visual", node: intro.visual } as DocBlock] : []),
            ...(intro.image
              ? [
                  {
                    kind: "visual",
                    node: (
                      // Doküman sütununda 16:9 kutu (tanım bölümündeki gibi: kırpılır veya "contain" ile sığar)
                      <div
                        className={cn(
                          "relative aspect-video overflow-hidden rounded-xl border border-secondary-border",
                          intro.image.boxHeight && "md:aspect-auto md:h-(--intro-h)",
                          intro.image.light ? "bg-white" : "bg-background-muted"
                        )}
                        style={
                          intro.image.boxHeight
                            ? ({ "--intro-h": `${intro.image.boxHeight}px` } as CSSProperties)
                            : undefined
                        }
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={intro.image.src}
                          alt={intro.image.alt}
                          width={intro.image.width}
                          height={intro.image.height}
                          loading="lazy"
                          className={cn(
                            "absolute inset-0 size-full select-none",
                            intro.image.fit === "contain"
                              ? "object-contain p-6"
                              : intro.image.position === "top"
                                ? "object-cover object-top"
                                : "object-cover"
                          )}
                        />
                      </div>
                    ),
                  } as DocBlock,
                ]
              : []),
            ...(intro.blocks ?? []),
          ],
        },
      ]
    : [];
  const multi = products.length > 1;
  const sections = [...introSection, ...(multi ? [] : productSections(products[0])), ...(multi ? [] : extraSections)];
  const parts: DocPart[] = multi
    ? products.map((p) => {
        const id = p.slug ?? slugify(p.name);
        return { id, title: p.name, sections: productSections(p, `${id}-`) };
      })
    : [];
  return (
    <DocArticle
      eyebrow={eyebrow}
      title={title}
      lead={lead}
      actions={
        <>
          <DocButton href={cta.href}>{cta.label}</DocButton>
          {faqHref && (
            <DocButton href={faqHref} variant="secondary">
              {FAQ}
            </DocButton>
          )}
        </>
      }
      sections={multi ? [...introSection] : sections}
      parts={parts}
      tocLinks={[...tocExtra, ...(faqHref ? [{ label: FAQ, href: faqHref }] : []), { label: cta.label, href: cta.href }]}
    />
  );
}
