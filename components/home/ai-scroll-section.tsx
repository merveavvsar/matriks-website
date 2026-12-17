"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { AiStack } from "@/components/home/ai-stack";
import { TwinklingPixels } from "@/components/home/twinkling-pixels";
import { AI_STARS } from "@/lib/hero-scene";
import { cn } from "@/lib/utils";

const IMG = "/images/ai-v3";

// Sahne Figma'daki 1920 × 1053 karede; katmanlar yüzdeyle yerleşir, sahne ekranı kaplar (cover)
const SW = 1920;
const SH = 1053;

// Kaya (Figma "Object") keyframe'leri (5577:67590 → 67588 → 67589): sol-üst köşe ve ölçek. 3. adımda kaya kemer
// açıklığından geçilmiş gibi ekranın dışına taşar
const ROCK = {
  x: ["0%", `${(-659 / SW) * 100}%`, `${(-3828 / SW) * 100}%`],
  y: ["0%", `${(-465 / SH) * 100}%`, `${(-2620 / SH) * 100}%`],
  scale: [1, 3238 / SW, 8924 / SW],
};
// Bölüm 300svh (kaydırma payı 200svh). Eskiden 260svh'ti (pay 160svh); kaya ve içerik adımları aynı hızda kalsın diye
// eski ilerleme değerleri 160/200 ile ölçekleniyor. Kalan pay son adımdan sonraki gökyüzü kaymasına ayrıldı
const TRACK_SVH = 300;
const T = (p: number) => (p * 160) / (TRACK_SVH - 100);
// Kaydırma ilerlemesindeki duraklar: 1 → 2 → 3
const STOPS = [0, T(0.42), T(0.78)];
// İçerik bu noktadan sonra tek tek belirir (geri kaydırınca gizlenir)
const REVEAL_AT = T(0.62);
const HIDE_AT = T(0.5);
// Son adımdan sonra (kullanıcının referans videosu): içerik yerinde dururken önce yalnızca arka plan (gökyüzü
// gradyanı + yıldızlar) yukarı kayar, bitince bölüm sabitlenmeden çıkar ve sayfa normal kaymaya devam eder.
// Gökyüzü sahne yüksekliğinin SKY_RISE'ı kadar çıkar; altından bölümün beyaz zemini görünür (gradyan beyazla bitiyor)
const SKY_FROM = T(0.86);
const SKY_RISE = "-20%";

// Gökyüzü gradyanı (Figma "Matriks AI" dolgusu, 180°; renkler --color-sky-* token'ları; 2026-11-26 güncel). Her karede
// duraklar farklı: 1 → 2'de ~%14 yukarı kayar (ölçek ~0,95), 2 → 3'te ~2,4 kat açılıp yukarı kayar (gradyan büyür, koyu kısım yukarıdan
// çıkar, sonda ekranda açık mavi → beyaz kalır). Duraklar kaydırmayla kareler arasında doğrusal geçer; Figma'daki eksi
// konumlar ekranın üstünde kalır
const SKY_COLORS = ["sky-1", "sky-2", "sky-3", "sky-4", "sky-5", "sky-6", "white"];
const SKY_KEYFRAMES = [
  [0, 20.826, 59.969, 80.596, 96.268, 111.06, 127.61],
  [-13.699, 6.0784, 43.285, 62.891, 77.788, 91.845, 107.58],
  [-193.79, -145.88, -55.753, -8.2593, 27.825, 61.875, 99.982],
];
/** k: 0 → 2 arası kare konumu (1. kare 0, 3. kare 2) */
const skyGradient = (k: number) => {
  const i = Math.min(1, Math.floor(k));
  const f = k - i;
  const [a, b] = [SKY_KEYFRAMES[i], SKY_KEYFRAMES[i + 1]];
  return `linear-gradient(180deg, ${SKY_COLORS.map(
    (c, j) => `var(--color-${c}) ${(a[j] + (b[j] - a[j]) * f).toFixed(3)}%`
  ).join(", ")})`;
};

// Başlıktaki "Matriks AI" (Figma 3. kare: AI gradyanı)
const AI_TITLE_GRADIENT =
  "linear-gradient(269.74deg, var(--color-ai-sky) 0%, var(--color-ai-royal) 33.504%, var(--color-ai-violet) 70.023%, var(--color-ai-purple) 98.32%)";

// Sahne kutusu: ekranı kaplayan 1920:1053 alan (yatayda ortalı); arka plan ve kaya katmanları aynı kutuyu kullanır
// Alta hizalı: ekran sahneden basıksa üstten (koyu kısım) kırpılır, beyaza dönen alt kenar hep görünür kalır
const SCENE = "absolute bottom-0 left-1/2 aspect-[1920/1053] w-[max(100%,calc(100svh*1920/1053))] -translate-x-1/2";

// Matriks AI (Figma "Component 1" 5577:67591, üç keyframe): bölüm ekrana sabitlenir; kaydırdıkça kaya kemeri yaklaşır
// (büyür ve açıklığa doğru kayar), sonunda ekranın dışına taşar ve gökyüzü gradyanı kalır. Bu sırada içerik alttan
// yükselir; son adımda başlık, açıklama, buton ve stack animasyonu sırayla belirir. Gradyanın altı beyaz: sonraki açık bölüme
// kesintisiz geçer
export function AiScrollSection({
  id,
  description,
  cta,
  className,
}: {
  id?: string;
  description: string;
  cta: { label: string; href: string };
  className?: string;
}) {
  const trackRef = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  const rockX = useTransform(scrollYProgress, STOPS, ROCK.x);
  const rockY = useTransform(scrollYProgress, STOPS, ROCK.y);
  const rockScale = useTransform(scrollYProgress, STOPS, ROCK.scale);
  const rockOpacity = useTransform(scrollYProgress, [T(0.68), T(0.78)], [1, 0]);
  // Gökyüzü: son adıma kadar sabit, sonra yukarı kayar (bkz. SKY_FROM)
  const skyY = useTransform(scrollYProgress, [SKY_FROM, 1], ["0%", SKY_RISE]);
  // Gradyan kareden kareye büyür ve yukarı kayar
  const skyK = useTransform(scrollYProgress, STOPS, [0, 1, 2]);
  const skyBg = useTransform(skyK, skyGradient);
  // İçerik: 1. adımda ekranın altında (Figma: +996,5px), 2. adımda +698,5px, 3. adımda yerinde (1053'lük karede)
  const contentY = useTransform(scrollYProgress, STOPS, ["94.6svh", "66.3svh", "0svh"]);

  const [revealed, setRevealed] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (p >= REVEAL_AT) setRevealed(true);
    else if (p < HIDE_AT) setRevealed(false);
  });
  const show = revealed || reduce;

  // Son adımda sırayla belirme (başlık → açıklama → buton → stack)
  // Kullanıcı isteğiyle yavaş ve yumuşak: her öğe 1,4 sn, aralarında 0,25 sn; gizlenirken hızlı (0,4 sn) ve birlikte
  const hidden = { opacity: 0, y: 32, filter: "blur(12px)" };
  const item = (i: number) => ({
    initial: reduce ? false : hidden,
    animate: show ? { opacity: 1, y: 0, filter: "blur(0px)" } : hidden,
    transition: show
      ? {
          duration: 1.4,
          delay: i * 0.25,
          ease: [0.22, 1, 0.36, 1] as const,
          // Opaklık yavaş başlar, ortada akar (hemen belirmesin)
          opacity: { duration: 1.3, delay: i * 0.25, ease: [0.4, 0, 0.2, 1] as const },
        }
      : { duration: 0.4, ease: "easeOut" as const },
  });

  return (
    <section
      ref={trackRef}
      id={id}
      data-theme="default"
      // Navbar bu bölümün üzerinde saydam, koyu temada
      data-nav-zone="dark"
      // Zemin beyaz ve SSS'nin üstüne 1px biner: sınırda piksel yuvarlamasından koyu çizgi görünmesin (sahne zemini örter)
      className={cn(
        "relative z-1 -mb-px bg-(--color-white) text-foreground",
        reduce ? "h-svh" : "h-[300svh]",
        className
      )}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Arka plan: gökyüzü gradyanı (kareden kareye büyüyüp yukarı kayar, skyBg) ve yıldızlar. Son adımdan sonra
            birlikte yukarı kayar (skyY); gradyanın altı beyaz olduğu için alttaki beyaz zeminle kesintisiz birleşir */}
        <div aria-hidden="true" className={SCENE}>
          <motion.div className="absolute inset-0 will-change-transform" style={reduce ? undefined : { y: skyY }}>
            <motion.div
              className="absolute inset-0"
              style={{ backgroundImage: reduce ? skyGradient(2) : skyBg }}
            />
            {/* Gökyüzü pikselleri (Figma "Dots" konumlarında, grup yarı saydam): hero'daki gibi yumuşakça yanıp söner */}
            <div className="absolute inset-0 opacity-50">
              <TwinklingPixels stars={AI_STARS} sceneWidth={SW} sceneHeight={SH} />
            </div>
          </motion.div>
        </div>

        {/* İçerik (Figma "Container" 900 × 692: metin 704 + stack animasyonu 900 × 442): navbar'ın altında kalan alanda
            dikey ortalı. Yazılar koyu (Figma 2. ve 3. kare: Text Primary Inverted) */}
        <motion.div
          style={reduce ? undefined : { y: contentY }}
          className="absolute inset-x-0 top-[calc(50%+var(--nav-height)/2)] flex -translate-y-1/2 justify-center px-(--container-padding) text-foreground-inverted"
        >
          <div className="flex w-full max-w-[900px] flex-col items-center">
            <div className="flex max-w-[704px] flex-col items-center gap-6 text-center">
              <motion.h2
                {...item(0)}
                className="flex flex-col gap-1.5 text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[46px] md:leading-[54px]"
              >
                <span>
                  {/* "Matriks AI" AI gradyanıyla (Figma 3. kare) */}
                  <span className="bg-clip-text text-transparent" style={{ backgroundImage: AI_TITLE_GRADIENT }}>
                    Matriks AI
                  </span>
                  ’ı incele.
                </span>
                <span>Daha kişisel. Daha güçlü.</span>
              </motion.h2>
              <motion.p
                {...item(1)}
                className="max-w-[528px] text-[15px] leading-[22px] tracking-[-0.17px] md:text-[17px]"
              >
                {description}
              </motion.p>
              <motion.a
                {...item(2)}
                href={cta.href}
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-background-primary-muted px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-black transition-opacity hover:opacity-85"
              >
                {cta.label}
                <ChevronRight aria-hidden="true" strokeWidth={2} className="size-[18px]" />
              </motion.a>
            </div>
            <motion.div {...item(3)} className="w-full max-md:mt-10">
              <AiStack playing={show} />
            </motion.div>
          </div>
        </motion.div>

        {/* Kaya kemeri (Figma "Object"): içeriğin önünde; kaydırdıkça büyüyüp açıklığa doğru kayar */}
        {!reduce && (
          <div aria-hidden="true" className={cn(SCENE, "pointer-events-none")}>
            <motion.div
              style={{ x: rockX, y: rockY, scale: rockScale, opacity: rockOpacity, originX: 0, originY: 0 }}
              className="absolute inset-0 will-change-transform"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${IMG}/rock.jpg)`,
                  maskImage: `url(${IMG}/rock-mask.png)`,
                  maskSize: "cover",
                  maskPosition: "center",
                  maskRepeat: "no-repeat",
                }}
              />
              {/* Figma'daki kenar kararması (Background Primary'ye, %60) */}
              <div className="absolute inset-0 bg-[radial-gradient(60.83%_82.15%_at_50%_17.85%,transparent_73.755%,color-mix(in_srgb,var(--background-primary)_60%,transparent)_100%)]" />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
