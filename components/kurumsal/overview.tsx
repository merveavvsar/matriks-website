"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { CardLight, FIRST_COLORS, TravellingLight } from "@/components/kurumsal/firsts-light";
import Link from "next/link";
import { LogoMarquee } from "@/components/home/logo-marquee";
import { buttonVariants } from "@/components/ui/button";
import type { OverviewCta, OverviewFirst, OverviewService, OverviewStrength } from "@/lib/matrikse-bakis";
import { cn } from "@/lib/utils";

// Matriks'e bakış sayfasının bölümleri. Figma tasarımı henüz yok: ölçüler, yazı stilleri ve hareketler mevcut sayfalardan
// (ana sayfa hero, Veri ve içerik sağlayıcı servisler, IQx öne çıkan özellikler) alındı

// Dağ sahnesi ve hero, bütün Kurumsal sayfalarında ortak: components/kurumsal/kurumsal-hero.tsx
const EASE = [0.22, 1, 0.36, 1] as const;

// Ortak yazı stilleri (sitedeki karşılıkları)
const H2 = "text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[46px] md:leading-[54px]";
const BODY = "text-[15px] leading-5 font-medium tracking-[-0.15px] text-foreground-secondary md:text-base md:leading-[21px] md:tracking-[-0.16px]";

/** Ekrana girince hafif aşağıdan yerine oturan kap (bölüm başlıkları ve kartlar) */
function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Comp>
  );
}

// --- 2. Kısaca Matriks ---

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

// Tanıtım: zemini şeffaf (arkada yaklaşan dağ), 1080px'lik alanda solda başlık (kaydırırken sabit), sağda büyük
// paragraflar (24/32 Medium). Etiket yok; başlık yeterli. Kaydırdıkça kelimeler soluktan (%20) tam renge sırayla dolar; okunan yer vurgulanır
export function OverviewIntro({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = paragraphs.map((p) => p.split(" "));
  const total = words.flat().length;

  return (
    <section className="px-(--container-padding) pt-20 pb-[120px] text-foreground lg:pt-[160px] lg:pb-[240px]">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-10 lg:flex-row lg:items-start lg:gap-[60px]">
        <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--nav-height)+48px)] lg:w-[300px] lg:shrink-0">
          <h2 className="text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]">
            {title}
          </h2>
        </div>
        <div
          ref={ref}
          className="flex flex-1 flex-col gap-8 text-[20px] leading-[28px] font-medium tracking-[-0.4px] md:text-2xl md:leading-8 md:tracking-[-0.5px]"
        >
          {words.map((line, p) => {
            const offset = words.slice(0, p).reduce((n, prev) => n + prev.length, 0);
            return (
              <p key={p}>
                {reduce
                  ? paragraphs[p]
                  : line.map((word, i) => {
                      const start = (offset + i) / total;
                      return (
                        <Word key={i} word={word} progress={scrollYProgress} range={[start, start + 1 / total]} />
                      );
                    })}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// --- 3. Türkiye'nin ilkleri ---

/** Yatay akışın ölçüleri: kayma mesafesi, son karttaki bekleme payı, ekran genişliği ve kartların şerit içindeki konumları */
type FirstsLayout = { d: number; hold: number; w: number; cards: { left: number; width: number }[] };

// Son kart ışığa geldikten sonra bölüm hemen kaymasın: ekran yüksekliğinin bu kadarı boyunca son kart ışıkta kalır,
// sonra bölüm yukarı kayar (akış son kartta "tak diye" bitiyordu; ekip incelemesi 2026-12-07)
const HOLD_VH = 0.4;

/**
 * Kaydırma ilerlemesinden yatay akışın ilerlemesi. Akış sabit hızda ilerler, son kartın girişinde yavaşlayarak durur
 * (hız birden sıfırlanmaz; sabit hızdan sıfıra doğrusal azalır), ardından bekleme payı boyunca 1'de kalır.
 * u: bekleme payı dahil ölçeklenmiş ilerleme (akış sabit hızda sürseydi 1'de biterdi). Yavaşlama [a, b] aralığında;
 * aynı mesafeyi yarı ortalama hızla kat ettiği için b = 2 − a. Yavaşlama, bekleme payının en çok %60'ını kullanır
 */
const flowProgress = (p: number, l: FirstsLayout) => {
  if (l.d <= 0) return p;
  const u = (p * (l.d + l.hold)) / l.d;
  const b = Math.min(1.15, 1 + (l.hold / l.d) * 0.6);
  const a = 2 - b;
  if (u <= a) return u;
  if (u >= b) return 1;
  const t = u - a;
  return a + t - (t * t) / (2 * (b - a));
};

/** Işığın ekrandaki yatay konumu: başta ekranın ortasında, sonda son kartın ortasına varacak kadar sağda */
const lightX = (p: number, l: FirstsLayout) => l.w * (0.5 + 0.28 * p);

// Son kartta ışık kart içinde sağa doğru biraz daha ilerlesin: akış son kartta yavaşlayıp durduğunda ışık da kartla
// birlikte yavaşlıyor, son ilkin şekli kartın solunda belirip orada kalıyordu (ekip incelemesi 2026-12-07). Akışın
// yavaşlamaya başladığı andan bekleme payının sonuna kadar ışık, son kart genişliğinin bu oranı kadar sağa kayar
const LIGHT_DRIFT = 0.3;

/** Son karttaki ek kayma (px): yavaşlamanın başından bölümün sonuna kadar yumuşak başlayıp yumuşak biter */
const lightDrift = (raw: number, l: FirstsLayout) => {
  const last = l.cards[l.cards.length - 1];
  if (l.d <= 0 || !last) return 0;
  const u = (raw * (l.d + l.hold)) / l.d;
  const a = 2 - Math.min(1.15, 1 + (l.hold / l.d) * 0.6);
  const end = 1 + l.hold / l.d;
  const t = Math.min(1, Math.max(0, (u - a) / (end - a)));
  return t * t * (3 - 2 * t) * LIGHT_DRIFT * last.width;
};

/** Bir kartın ışığa yakınlığı (0–1): odak (kesirli kart sırası) karta yaklaştıkça artar; iki kart arasında ikisi de soluk */
const nearness = (focus: number, index: number) => Math.max(0, 1 - Math.abs(focus - index) * 1.6);

// Bir ilk kartı (420 × 460, 24px köşe). Sol üstte büyük soluk sıra numarası, ışıkla birlikte yanar. Yatay akışta buzlu cam (yarı saydam Background Muted + arka plan bulanıklığı):
// arkasından geçen ışık camdan yumuşayarak görünür. Işık karta geldikçe kenarı o ilkin rengiyle yanar, metin
// parlaklaşır; geçince yeniden söner. Dikey düzende (mobil) ışık kartın içindedir ve kart ekrana girince yanar
function FirstCard({
  index,
  item,
  horizontal,
  focus,
}: {
  index: number;
  item: OverviewFirst;
  horizontal: boolean;
  focus: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const near = useTransform(focus, (f) => nearness(f, index));

  // Dikey düzen: ekrana girince yanar
  const revealed = useMotionValue(0);
  useEffect(() => {
    if (horizontal) return;
    if (reduce) {
      revealed.set(1);
      return;
    }
    if (!inView) return;
    const controls = animate(revealed, 1, { duration: 1.4, ease: EASE });
    return () => controls.stop();
  }, [horizontal, inView, reduce, revealed]);

  const intensity = horizontal ? near : revealed;
  const borderOpacity = useTransform(intensity, [0, 1], [0, 0.9]);
  const textOpacity = useTransform(intensity, [0, 1], [0.3, 1]);
  const numberGlow = useTransform(intensity, [0.3, 1], [0, 1]);
  // Işıktaki kart hafifçe öne çıkar, diğerleri geri çekilir (yalnızca yatay akışta)
  const scale = useTransform(near, [0, 1], [0.94, 1.03]);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE }}
      style={horizontal && !reduce ? { scale } : undefined}
      className={cn(
        "relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[24px] border border-secondary-border p-6 md:p-8",
        horizontal ? "h-[460px] w-[420px] shrink-0 bg-background-muted/25 backdrop-blur-[5px]" : "bg-background-muted"
      )}
    >
      {!horizontal && <CardLight motif={item.motif} intensity={revealed} />}
      {/* Sıra numarası (72px SemiBold, sol üst): normalde soluk; ışık gelince renkli kopyası belirir, numara o ilkin
          rengiyle yanar */}
      <span
        aria-hidden="true"
        className="absolute top-6 left-6 text-[64px] leading-none font-semibold tracking-[-3px] tabular-nums md:top-8 md:left-8 md:text-[72px]"
      >
        <span className="text-foreground-dimmed opacity-30">{String(index + 1).padStart(2, "0")}</span>
        <motion.span className="absolute inset-0" style={{ opacity: numberGlow, color: FIRST_COLORS[item.motif] }}>
          {String(index + 1).padStart(2, "0")}
        </motion.span>
      </span>
      {/* Işık gelince yanan kenar (ilkin rengi) */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[24px] border-[1.5px]"
        style={{ opacity: borderOpacity, borderColor: FIRST_COLORS[item.motif] }}
      />
      <motion.p
        style={{ opacity: textOpacity }}
        className="relative text-2xl leading-[30px] font-semibold tracking-[-1px] md:text-[28px] md:leading-[34px]"
      >
        {item.text}
      </motion.p>
    </motion.div>
  );
}

// Koyu bölüm. Masaüstünde (1024px+) bölüm ekrana sabitlenir ve kaydırma yatay akışa dönüşür: solda başlık, ardından
// ilkler kart kart soldan geçer. Kartların arkasında tek bir ışık ilerler ve önüne gelen kartın konusuna göre şekil ve
// renk değiştirir (components/kurumsal/firsts-light.tsx). Daha dar ekranlarda ve hareket azaltılmışsa kartlar alt alta
// dizilir; her kartın ışığı kart ekrana girince yanar
export function OverviewFirsts({ title, items }: { title: string; items: OverviewFirst[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Yatay kayma mesafesi: şeridin genişliği − ekran genişliği (masaüstü değilse 0, şerit dikey kalır)
  const [distance, setDistance] = useState(0);
  const [hold, setHold] = useState(0);
  // Ölçüler sabit bir ref'te; version her ölçümde artar ve hesaplananların yenilenmesini tetikler
  const layout = useRef<FirstsLayout>({ d: 0, hold: 0, w: 0, cards: [] });
  const version = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, version], ([p]: number[]) => -flowProgress(p, layout.current) * layout.current.d);
  const light = useTransform(
    [scrollYProgress, version],
    ([p]: number[]) => lightX(flowProgress(p, layout.current), layout.current) + lightDrift(p, layout.current)
  );
  // Odak: ışığın önündeki kartın kesirli sırası (0 = ilk kart, 0,5 = ilk iki kartın arası)
  const focus = useTransform([scrollYProgress, version], ([raw]: number[]) => {
    const l = layout.current;
    const p = flowProgress(raw, l);
    const [first, second] = l.cards;
    if (!first || !second) return 0;
    const firstCenter = first.left + first.width / 2 - p * l.d;
    const f = (lightX(p, l) + lightDrift(raw, l) - firstCenter) / (second.left - first.left);
    // Işık son kartın ortasını geçse de son kart ışıkta (tam parlak) kalsın
    return Math.min(l.cards.length - 1, f);
  });

  // Masaüstü mü (yatay akış)? Şerit yatay dizilmeden genişliği ölçülemeyeceği için düzen ölçümden önce belirlenir
  const [horizontal, setHorizontal] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setHorizontal(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [reduce]);

  useEffect(() => {
    const track = trackRef.current;
    const cards = cardsRef.current;
    if (!track || !cards || !horizontal) {
      setDistance(0);
      layout.current = { d: 0, hold: 0, w: 0, cards: [] };
      version.set(version.get() + 1);
      return;
    }
    const measure = () => {
      const d = Math.max(0, track.scrollWidth - window.innerWidth);
      const hold = Math.round(window.innerHeight * HOLD_VH);
      setDistance(d);
      setHold(hold);
      // offsetLeft dönüşümden (x) etkilenmez: kartların şerit içindeki sabit konumu
      layout.current = {
        d,
        hold,
        w: window.innerWidth,
        cards: Array.from(cards.children as HTMLCollectionOf<HTMLElement>).map((c) => ({
          left: cards.offsetLeft + c.offsetLeft,
          width: c.offsetWidth,
        })),
      };
      version.set(version.get() + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [horizontal, version]);

  return (
    <section
      ref={sectionRef}
      className="bg-background text-foreground"
      style={horizontal && distance > 0 ? { height: `calc(100vh + ${distance + hold}px)` } : undefined}
    >
      <div
        className={cn(
          "py-20",
          horizontal && "sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-0"
        )}
      >
        {horizontal && <TravellingLight items={items} x={light} focus={focus} />}
        <motion.div
          ref={trackRef}
          style={horizontal ? { x } : undefined}
          className={cn(
            "relative flex flex-col gap-4 px-(--container-padding)",
            horizontal &&
              "w-max flex-row items-stretch gap-6 pr-[max(var(--container-padding),8vw)] pl-[max(var(--container-padding),calc((100vw-1232px)/2))]"
          )}
        >
          <div className={cn("flex flex-col justify-center pb-8", horizontal && "w-[420px] shrink-0 pr-10 pb-0")}>
            <Reveal>
              <h2 className={H2}>{title}</h2>
            </Reveal>
          </div>
          {/* Kartlar ayrı bir kapta: offsetLeft'leri bu kaba göre ölçülür */}
          <div ref={cardsRef} className={cn("flex flex-col gap-4", horizontal && "relative flex-row gap-6")}>
            {items.map((item, i) => (
              <FirstCard key={item.text} index={i} item={item} horizontal={horizontal} focus={focus} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --- 4. Hizmetler ---

const r1 = (n: number) => Math.round(n * 10) / 10;

// Ortadaki buzlu cam panel: yarı saydam beyaz, ince açık kenar, yumuşak gölge. Metinler mono ve gri; her panelde tek
// bir marka mavisi vurgu
const PANEL =
  "w-full rounded-[14px] border border-background/70 bg-background/80 p-3.5 font-mono text-[12px] leading-4 text-foreground-secondary shadow-[0_8px_32px_rgb(0_0_0/0.06)] backdrop-blur-xl";
// Panellerdeki mavi vurgu: koyu panelde de açık panelde de okunan marka mavisi (Primary koyu zeminde fazla sönük
// kalıyordu)
const ACCENT_TEXT = "text-(--color-blue-500)";
const ACCENT_BG = "bg-(--color-blue-500)";
const DOT = `size-1.5 shrink-0 rounded-full ${ACCENT_BG}`;

// Panel başlığı: mavi nokta ve kısa durum. Altında ayırıcı çizgi yok; boşluk yeterli ayrım sağlıyor
function PanelHeader({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 pb-1 text-foreground">
      <span className={DOT} />
      {children}
    </span>
  );
}

// Kullanıcı platformları panelindeki cihazların içi: ortak grafik çizgisi (her cihazda aynı şekil, kendi alanına
// ölçeklenmiş) ve gri arayüz çizgileri
function chartLine(x: number, y: number, w: number, h: number) {
  const shape = [
    [0, 0.8],
    [0.2, 0.6],
    [0.35, 0.68],
    [0.55, 0.35],
    [0.72, 0.45],
    [1, 0.1],
  ];
  return shape.map(([px, py]) => `${r1(x + px * w)},${r1(y + py * h)}`).join(" ");
}
// Çizgi kalınlığı cihazın ekrandaki boyundan bağımsız (non-scaling-stroke): üç cihazda da aynı incelikte görünür
const UI_LINE = {
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeOpacity: 0.7,
  vectorEffect: "non-scaling-stroke" as const,
};
const CHART = {
  className: "stroke-(--color-blue-500)",
  strokeWidth: 1.5,
  vectorEffect: "non-scaling-stroke" as const,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

const PLATFORM_DEVICES = [
  {
    label: "Masaüstü",
    w: 124,
    h: 80,
    rx: 6,
    ui: (
      <>
        {/* Üst çubuk, yan liste, grafik, alt satırlar */}
        <path d="M1 12 H123" {...UI_LINE} strokeOpacity={0.4} />
        <path d="M9 22 H27 M9 30 H23 M9 38 H27 M9 46 H21 M9 54 H25" {...UI_LINE} />
        <path d="M34 16 V74" {...UI_LINE} strokeOpacity={0.4} />
        <polyline points={chartLine(42, 22, 74, 32)} {...CHART} />
        <path d="M42 64 H84 M92 64 H116" {...UI_LINE} />
      </>
    ),
  },
  {
    label: "Tablet",
    w: 60,
    h: 80,
    rx: 6,
    ui: (
      <>
        <path d="M9 12 H33" {...UI_LINE} />
        <polyline points={chartLine(9, 22, 42, 24)} {...CHART} />
        <path d="M9 58 H51 M9 66 H40" {...UI_LINE} />
      </>
    ),
  },
  {
    label: "Mobil",
    w: 36,
    h: 66,
    rx: 6,
    ui: (
      <>
        {/* Tabletle aynı düzen: başlık, grafik, iki satır */}
        <path d="M7 12 H20" {...UI_LINE} />
        <polyline points={chartLine(7, 22, 22, 18)} {...CHART} />
        <path d="M7 48 H29 M7 56 H22" {...UI_LINE} />
      </>
    ),
  },
];

function ServicePanel({ kind }: { kind: OverviewService["kind"] }) {
  switch (kind) {
    case "data":
      // Canlı fiyat listesi: veri toplanır, işlenir, anlık dağıtılır
      return (
        <div className={cn(PANEL, "flex flex-col gap-2.5")}>
          <PanelHeader>Canlı veri</PanelHeader>
          {[
            ["BIST 100", "+0,84%"],
            ["USD/TRY", "+0,12%"],
            ["Altın", "+0,46%"],
            ["Brent", "−0,37%"],
          ].map(([name, change]) => (
            <span key={name} className="flex justify-between gap-6">
              <span>{name}</span>
              <span>{change}</span>
            </span>
          ))}
        </div>
      );
    case "platforms":
      // Aynı hesap üç ekranda: her cihazda kendi düzeninde aynı grafik (mavi) ve listeler. Üstte senkron bilgisi.
      // Cihaz adları tek satırda, cihazların altında: telefon sütunu çok dar olduğu için ad her cihazın altına
      // yazılınca komşusuna değiyordu
      return (
        <div className={cn(PANEL, "flex flex-col gap-3")}>
          <PanelHeader>Senkron</PanelHeader>
          {/* Cihazlar gerçek oranlarıyla, aynı ölçekte */}
          <div className="grid grid-cols-[minmax(0,124fr)_minmax(0,60fr)_minmax(0,36fr)] items-end gap-2.5">
            {PLATFORM_DEVICES.map((d) => (
              <svg key={d.label} viewBox={`0 0 ${d.w} ${d.h}`} fill="none" className="h-auto w-full text-foreground-muted">
                <rect x={0.75} y={0.75} width={d.w - 1.5} height={d.h - 1.5} rx={d.rx} stroke="currentColor" strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
                {d.ui}
              </svg>
            ))}
          </div>
          {/* Panel metninden 2px küçük: dar kartta bile tek satırda rahat sığsın */}
          <span className="text-center text-[10px] leading-3 whitespace-nowrap">
            {PLATFORM_DEVICES.map((d) => d.label).join(" · ")}
          </span>
        </div>
      );
    case "corporate":
      // Emir fişi ve risk limiti: kurumların emir ve risk altyapısı
      return (
        <div className={cn(PANEL, "flex flex-col gap-2.5")}>
          <PanelHeader>Emir iletildi</PanelHeader>
          {[
            ["Yön", "Alış"],
            ["Tür", "Limit"],
            ["Hesap", "Kurumsal"],
          ].map(([k, v]) => (
            <span key={k} className="flex justify-between gap-6">
              <span>{k}</span>
              <span className="text-foreground">{v}</span>
            </span>
          ))}
          <span className="flex flex-col gap-1.5 pt-1">
            <span className="flex justify-between">
              <span>Risk limiti</span>
              <span>%38</span>
            </span>
            <span className="h-1 overflow-hidden rounded-full bg-secondary-border">
              <span className="block h-full w-[38%] rounded-full bg-foreground-dimmed" />
            </span>
          </span>
        </div>
      );
    case "algo":
      // Kısa bir strateji kodu: koşul gerçekleşince emir kendiliğinden gider (Algoritmik İşlem)
      return (
        <div className={cn(PANEL, "flex flex-col gap-2")}>
          {[
            // Satırlar kısa tutuldu: tablette dar kartta panelden taşmasın
            <>
              <span className={ACCENT_TEXT}>strateji</span>(&quot;Kırılım&quot;)
            </>,
            <>&nbsp;&nbsp;.kosul(fiyat &gt; ort20)</>,
            <>&nbsp;&nbsp;.al(100)</>,
          ].map((line, i) => (
            <span key={i} className="flex gap-3 whitespace-nowrap">
              <span className="text-foreground-dimmed">{i + 1}</span>
              <span className="text-foreground">{line}</span>
            </span>
          ))}
        </div>
      );
    case "ai":
      // Soru ve özet yanıt: kullanıcı sorar, yapay zeka veriyi tarayıp kısa bir özet yazar (Yapay Zeka). Yanıt diğer
      // panellerdeki gibi metin (çubuklar koyu panelde okunmuyordu); son satırın sonunda yazıyor imleci
      return (
        <div className={cn(PANEL, "flex flex-col gap-2.5")}>
          <PanelHeader>Asistan</PanelHeader>
          <span className="truncate text-foreground">BIST 100 neden yükseldi?</span>
          <span className="flex flex-col gap-1">
            <span>Bankacılık endeksi öncü,</span>
            <span className="flex items-center gap-1">
              işlem hacmi yüksek
              <span className={cn("inline-block h-3 w-[2px] rounded-full motion-safe:animate-pulse", ACCENT_BG)} />
            </span>
          </span>
        </div>
      );
    case "services":
      // Kurumun kendi kanallarına giden anlık bildirim: başlık, kısa içerik ve gönderildiği kanallar (Kurumsal servisler,
      // içerik ve bildirim yönetimi). Düzen diğer panellerle aynı: başlık, satırlar, altta durum
      return (
        <div className={cn(PANEL, "flex flex-col gap-2.5")}>
          <PanelHeader>Bildirim</PanelHeader>
          <span className="truncate text-foreground">Temettü ödemesi hesabınızda</span>
          {[
            ["Mobil uygulama", "İletildi"],
            ["Web", "İletildi"],
          ].map(([k, v]) => (
            <span key={k} className="flex justify-between gap-6">
              <span>{k}</span>
              <span>{v}</span>
            </span>
          ))}
        </div>
      );
  }
}

/**
 * Tek hizmet kartı. Üstte bilgi paneli, altta başlık ve açıklama; şekil ya da görsel yok.
 * Normalde kart açık, bilgi paneli koyu. Üzerine gelince ikisi yer değiştirir: kart çok az büyüyüp koyu temaya geçer,
 * panel açılır (renkler yumuşakça döner) ve imlecin altında mavi bir ışık hüzmesi belirir. Işığın konumu React durumuna değil CSS değişkenine yazılır: imleç her kıpırdadığında yeniden
 * çizim olmaz. Dokunmatik ekranlarda üzerine gelme olmadığı için kart açık temada kalır
 */
function ServiceCard({ item }: { item: OverviewService }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      data-theme={hovered ? "default" : undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={onPointerMove}
      className={cn(
        "relative isolate flex h-full flex-col gap-8 lg:min-h-[340px] lg:gap-10 overflow-hidden rounded-[24px] bg-background-muted p-3 text-foreground",
        "transition-[background-color,color,scale] duration-500 ease-out [&_*]:transition-[background-color,border-color,color] [&_*]:duration-500",
        "motion-safe:hover:scale-[1.03]"
      )}
    >
      {/* İmlecin altındaki mavi ışık hüzmesi */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500",
          hovered ? "opacity-100" : "opacity-0"
        )}
        style={{
          background:
            "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--color-blue-500) 38%, transparent), transparent 70%)",
        }}
      />
      {/* Bilgi paneli kartın tersi: kart açıkken koyu, üzerine gelince kart koyulaşır ve panel açılır */}
      <div aria-hidden="true" data-theme={hovered ? "inverse" : "default"}>
        <ServicePanel kind={item.kind} />
      </div>
      <div className="mt-auto flex flex-col gap-2 px-2 pb-2">
        <h3 className="text-2xl leading-[30px] font-semibold tracking-[-1px] lg:text-xl lg:leading-7 lg:tracking-[-0.6px]">
          {item.title}
        </h3>
        <p className="text-[15px] leading-5 tracking-[-0.15px] text-foreground-secondary">{item.description}</p>
      </div>
    </div>
  );
}

// Açık tema, 1232px'lik alan: üstte başlık ve açıklama, altında 5 bilgi kartı. Masaüstünde tek sırada beş eşit kart,
// tablette iki sütun (son kart tam genişlik), telefonda tek sütun; aralarında 16px
export function OverviewServices({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: OverviewService[];
}) {
  return (
    <section className="bg-background px-(--container-padding) py-20 text-foreground lg:py-[130px]">
      <div className="mx-auto flex w-full max-w-[1232px] flex-col gap-12 lg:gap-[60px]">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className={cn(H2, "max-w-[560px]")}>{title}</h2>
          <p className={cn(BODY, "max-w-[420px]")}>{description}</p>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 0.08}
              // Tablette iki sütun: son kart tek kalmasın diye tam genişlik
              className={cn(i === items.length - 1 && "sm:col-span-2 lg:col-span-1")}
            >
              <ServiceCard item={item} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

// --- "Kısaca Matriks" içerik dokümanıyla eklenen bölümler (Word, 2026-12-14). Figma tasarımı yok; hizmetlerin
// devamında açık temada, aynı 1232px alan, yazı stilleri (H2, BODY) ve Reveal hareketiyle ---

/**
 * Bizi farklı kılanlar: solda başlık, sağda üç madde (masaüstünde yan yana). Madde: üstte 1px çizgi, başlık
 * (24/30 SemiBold) ve metin. Kariyer sayfasındaki çalışma maddeleriyle aynı dil (components/kariyer/life.tsx)
 */
export function OverviewStrengths({ title, items }: { title: string; items: OverviewStrength[] }) {
  return (
    <section className="bg-background px-(--container-padding) pb-20 text-foreground lg:pb-[130px]">
      <div className="mx-auto flex w-full max-w-[1232px] flex-col gap-10 lg:gap-[60px]">
        <Reveal>
          <h2 className={H2}>{title}</h2>
        </Reveal>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-6">
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.08} className="flex flex-col gap-3 border-t border-secondary-border pt-6">
              <h3 className="text-2xl leading-[30px] font-semibold tracking-[-0.5px]">{item.title}</h3>
              <p className={BODY}>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Çalıştığımız borsalar: büyük başlık ve altında ana sayfadaki kayan logo şeridi (components/home/logo-marquee.tsx).
 * Logolar henüz yok; hücrelerde adlar yazılı, logolar gelince src ile değiştirilir. Üst boşluk yok: önceki bölümün alt
 * boşluğu yeterli (kullanıcı revizesi 2026-12-14: etiketli ızgara yerine kayan bant)
 */
export function OverviewPartners({ title, names }: { title: string; names: string[] }) {
  // Başlık diğer bölümlerdeki gibi büyük (H2, ortalı; kullanıcı revizesi 2026-12-14); şeridin kendi küçük başlığı kullanılmıyor
  return (
    <section className="flex flex-col gap-10 bg-background text-foreground lg:gap-[60px]">
      <Reveal className="px-(--container-padding)">
        <h2 className={cn(H2, "mx-auto max-w-[760px] text-center")}>{title}</h2>
      </Reveal>
      <LogoMarquee logos={names.map((name) => ({ name }))} className="pt-0" />
    </section>
  );
}

/**
 * Kapanış: ortalı başlık, altında iki kart (masaüstünde yan yana). Kart: etiket (13/16 Geist Mono, soluk), başlık
 * (35/44 SemiBold; Figma Heading 3), metin ve buton; zemin soluk (hizmet kartlarıyla aynı), 24px köşe. Bireysel kartında ikincil,
 * Kurumsal kartında vurgulu buton
 */
export function OverviewClosing({ title, items }: { title: string; items: OverviewCta[] }) {
  return (
    // Üstte kayan şerit var (alt boşluğu yok); bu yüzden üst boşluk burada
    <section className="bg-background px-(--container-padding) py-20 text-foreground lg:py-[130px]">
      <div className="mx-auto flex w-full max-w-[1232px] flex-col gap-10 lg:gap-[60px]">
        <Reveal>
          <h2 className={cn(H2, "mx-auto max-w-[760px] text-center")}>{title}</h2>
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 0.08}
              className="flex flex-col items-start gap-4 rounded-[24px] bg-background-muted p-6 md:p-10"
            >
              <span className="font-mono text-[13px] leading-4 text-foreground-muted uppercase">{item.eyebrow}</span>
              <h3 className="text-[24px] leading-[30px] font-semibold tracking-[-0.5px] md:text-[35px] md:leading-[44px] md:tracking-[-1px]">
                {item.title}
              </h3>
              <p className={cn(BODY, "max-w-[440px]")}>{item.text}</p>
              <Link
                href={item.href}
                className={cn(buttonVariants({ variant: i === items.length - 1 ? "accent" : "outline" }), "mt-4")}
              >
                {item.label}
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
