"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { MOUNTAIN_OVERLAY_ID } from "@/components/kurumsal/kurumsal-hero";
import type { Milestone, MilestoneChapter } from "@/lib/kilometre-taslari";
import { cn } from "@/lib/utils";

// Kilometre taşları: "dağa tırmanış". Hero'daki dağ fotoğrafı kaydırınca yukarıdan aşağı taranarak çizgi çizime
// dönüşür (siluet + altında topoğrafik eş yükselti çizgileri). Ardından eteklerden zirveye kıvrılarak çıkan bir patika
// belirir; kaydırdıkça mavi ışık patikayı izleyerek tırmanır, her kilometre taşı patikada bir durak. Durağa gelince
// soldaki kartta o yılın bilgileri değişir. Dağ tırmanış boyunca zirveden yavaşça yaklaşır (ortak sahnedeki yaklaşma;
// app/kurumsal/(sekmeler)/layout.tsx), son durak zirvede. Çizim fotoğrafla aynı katmanda (MOUNTAIN_OVERLAY_ID) ve aynı
// koordinatlarda olduğu için fotoğrafın tam üstüne oturur.
// Tırmanışın ardından bütün yıllar düz liste olarak da durur (ekran okuyucular da bu listeyi okur; kartın değişen içeriği
// aria-hidden). Hareket azaltılmışsa tırmanış hiç gösterilmez, yalnızca liste

// Görsel koordinatları (public/images/hero-v3/mountain.jpg, 2065 × 631)
const W = 2065;
const H = 631;

// Fotoğraftaki dağın silueti: her 15 pikselde gökyüzünün bittiği nokta (görselden parlaklık eşiğiyle çıkarıldı)
const RIDGE: [number, number][] = [
  [0, 394], [15, 385], [30, 388], [45, 385], [60, 380], [75, 373], [90, 361], [105, 352], [120, 350], [135, 356],
  [150, 361], [165, 364], [180, 364], [195, 364], [210, 366], [225, 369], [240, 374], [255, 376], [270, 381], [285, 390],
  [300, 395], [315, 401], [330, 381], [345, 362], [360, 336], [375, 301], [390, 294], [405, 283], [420, 276], [435, 272],
  [450, 268], [465, 266], [480, 262], [495, 259], [510, 257], [525, 253], [540, 252], [555, 250], [570, 247], [585, 244],
  [600, 240], [615, 233], [630, 220], [645, 207], [660, 204], [675, 203], [690, 198], [705, 195], [720, 191], [735, 189],
  [750, 187], [765, 186], [780, 184], [795, 185], [810, 187], [825, 184], [840, 183], [855, 180], [870, 179], [885, 176],
  [900, 175], [915, 170], [930, 165], [945, 160], [960, 157], [975, 153], [990, 153], [1005, 151], [1020, 150], [1035, 148],
  [1050, 146], [1065, 149], [1080, 149], [1095, 152], [1110, 159], [1125, 165], [1140, 171], [1155, 179], [1170, 191],
  [1185, 202], [1200, 212], [1215, 229], [1230, 245], [1245, 263], [1260, 270], [1275, 275], [1290, 280], [1305, 282],
  [1320, 278], [1335, 284], [1350, 291], [1365, 297], [1380, 304], [1395, 313], [1410, 324], [1425, 332], [1440, 331],
  [1455, 323], [1470, 314], [1485, 319], [1500, 327], [1515, 336], [1530, 337], [1545, 332], [1560, 320], [1575, 307],
  [1590, 295], [1605, 279], [1620, 269], [1635, 266], [1650, 267], [1665, 267], [1680, 256], [1695, 252], [1710, 251],
  [1725, 247], [1740, 234], [1755, 211], [1770, 196], [1785, 190], [1800, 189], [1815, 187], [1830, 170], [1845, 160],
  [1860, 156], [1875, 158], [1890, 160], [1905, 162], [1920, 158], [1935, 153], [1950, 151], [1965, 150], [1980, 151],
  [1995, 146], [2010, 140], [2025, 118], [2040, 101], [2055, 93], [2065, 93],
];

// Patika: dağın gövdesinden başlayıp giderek daralan zikzaklarla zirveye (1050, 146) çıkar. Bütünüyle dağın ortasında
// kalır; görsel mobilde kenarlardan kırpıldığında da görünür. Başlangıcı eteğe değil gövdenin ortasına konur: dağ
// tırmanış boyunca zirveye yaklaştıkça alt kısım ekranın altına itiliyor, 900px yüksekliğinde bir ekranda eteğe yakın
// duraklar ekranın dibinde ve alttaki soru kutusunun arkasında kalıyordu (ışık ilk yıllarda görünmüyordu; ekip
// incelemesi 2026-12-07). Ardından fazla yukarıda bulundu, 1–1,5 eş yükselti çizgisi aşağı alındı. Soru kutusu aşağı
// kaydırırken gizlendiği için asıl sınır ekranın alt kenarı; ölçüm sayfadaki kontrolde (1366×768 ve 1440×900)
const TRAIL: [number, number][] = [
  [1290, 490], [800, 446], [1200, 392], [830, 338], [1140, 286], [870, 236], [1100, 190], [1050, 152],
];

/** Noktalardan yumuşak eğri (Catmull-Rom → kübik Bézier) */
function smoothPath(points: [number, number][]) {
  const f = (n: number) => Math.round(n * 10) / 10;
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

// Eş yükselti çizgileri: siluetin zemine doğru giderek yassılan kopyaları (ilki siluetin kendisi)
const CONTOURS = Array.from({ length: 9 }, (_, k) => {
  const t = Math.pow(k / 9, 1.25);
  return smoothPath(RIDGE.map(([x, y]) => [x, y + (H - y) * t]));
});
const TRAIL_D = smoothPath(TRAIL);

const ACCENT = "var(--color-blue-500)";
const EASE = [0.16, 1, 0.3, 1] as const;

/** Kaydırmada her kilometre taşına ayrılan pay (ekran yüksekliği cinsinden) */
const STEP_VH = 45;

type Intro = { range: string; description: string };
/** Dağdaki bir durak: yıl satırı ve ait olduğu dönem */
type Stop = Milestone & { chapter: MilestoneChapter };

export function MilestonesClimb({ title, intro, chapters }: { title: string; intro: Intro; chapters: MilestoneChapter[] }) {
  const reduce = useReducedMotion();
  if (reduce) return <MilestoneList title={title} intro={intro} chapters={chapters} />;
  const items: Stop[] = chapters.flatMap((chapter) => chapter.milestones.map((m) => ({ ...m, chapter })));
  // Tırmanışın ardından aynı bilgiler düz liste olarak da durur (hızlı okuma, ekran okuyucular)
  return (
    <>
      <Climb title={title} intro={intro} items={items} />
      <MilestoneList title={title} intro={intro} chapters={chapters} afterClimb />
    </>
  );
}

function Climb({ title, intro, items }: { title: string; intro: Intro; items: Stop[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  // Bölüm ekrana girerken (hero yukarı kayarken) fotoğraf çizgiye dönüşür; bölüm ekrana oturunca tırmanış başlar
  const { scrollYProgress: enter } = useScroll({ target: sectionRef, offset: ["start end", "start start"] });
  const { scrollYProgress: climb } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  // Başta ve zirvede kısa bir bekleme payı
  const progress = useTransform(climb, [0.03, 0.95], [0, 1]);
  // Durakların patika üzerindeki yeri (0–1): ilki etekte, sonuncusu zirvede
  const stops = items.map((_, i) => (items.length > 1 ? i / (items.length - 1) : 1));
  const [active, setActive] = useState(-1);
  useMotionValueEvent(progress, "change", (p) => {
    let next = -1;
    if (p > 0) stops.forEach((t, i) => p >= t - 0.0001 && (next = i));
    setActive(next);
  });

  const current = active >= 0 ? items[active] : null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="kilometre-taslari"
      className="relative text-foreground"
      style={{ height: `calc(100vh + ${items.length * STEP_VH}vh)` }}
    >
      {/* Ortak sahnenin yaklaşması tırmanışın sonunda tamamlanır; dağın üstüne çizildiği için koyulaştırma kapalı */}
      <div data-scene-end data-scene-zoom="1.7" data-scene-shade="none" className="absolute bottom-0 h-0 w-0" />

      <div className="sticky top-0 h-screen">
        <div className="mx-auto flex h-full w-full max-w-[1080px] flex-col px-(--container-padding) pt-[calc(var(--nav-height)+24px)] md:pt-[calc(var(--nav-height)+48px)]">
          {/* Bilgi kartı: Basında biz'deki öne çıkan kart gibi buzlu cam. Yıl değişince eski içerik yukarı soluklaşır,
              yenisi aşağıdan yükselir (sekme geçişindeki hareket); kart yüksekliği içeriğe yumuşakça uyar */}
          <motion.div
            layout
            transition={{ duration: 0.5, ease: EASE }}
            className="flex w-full flex-col gap-4 overflow-hidden rounded-[24px] border border-secondary-border bg-background/70 p-5 backdrop-blur-xl md:max-w-[400px] md:gap-5 md:p-6"
          >
            <motion.div layout="position" className="flex items-baseline justify-between gap-4">
              <h2 id="kilometre-taslari" className="text-[22px] leading-7 font-semibold tracking-[-0.6px] md:text-[26px] md:leading-8">
                {title}
              </h2>
              <span aria-hidden="true" className="font-mono text-[13px] leading-4 text-foreground-muted tabular-nums">
                {active >= 0 ? String(active + 1).padStart(2, "0") : "00"} / {String(items.length).padStart(2, "0")}
              </span>
            </motion.div>
            <div aria-hidden="true" className="relative">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current?.year ?? "start"}
                  initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(4px)", transition: { duration: 0.18 } }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="flex flex-col gap-3"
                >
                  {current ? (
                    <>
                      {/* Dönem: yılın ait olduğu bölüm (belgedeki ara başlık) */}
                      <span className="text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground-muted">
                        {current.chapter.range} · {current.chapter.title}
                      </span>
                      <span className="text-[44px] leading-[48px] font-semibold tracking-[-1.5px] text-(--color-blue-500) tabular-nums md:text-[56px] md:leading-[60px]">
                        {current.year}
                      </span>
                      <ul className="flex flex-col gap-2.5">
                        {current.items.map((text) => (
                          <li
                            key={text}
                            className="text-[14px] leading-5 font-medium tracking-[-0.14px] text-foreground-secondary md:text-[15px] md:leading-[22px]"
                          >
                            {text}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    // Başlangıç: belgedeki yıl aralığı ve tanıtım cümlesi
                    <>
                      <span className="font-mono text-[13px] leading-4 text-foreground-muted">{intro.range}</span>
                      <span className="text-[14px] leading-5 font-medium tracking-[-0.14px] text-foreground-secondary md:text-[15px] md:leading-[22px]">
                        {intro.description}
                      </span>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <MountainDrawing enter={enter} progress={progress} stops={stops} active={active} />
    </section>
  );
}

/** Dağın çizgi hâli ve patika: ortak sahnedeki fotoğrafın üstündeki katmana taşınır */
function MountainDrawing({
  enter,
  progress,
  stops,
  active,
}: {
  enter: MotionValue<number>;
  progress: MotionValue<number>;
  stops: number[];
  active: number;
}) {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const cx = useMotionValue(TRAIL[0][0]);
  const cy = useMotionValue(TRAIL[0][1]);

  useEffect(() => setTarget(document.getElementById(MOUNTAIN_OVERLAY_ID)), []);

  // Durakların ve ışığın patika üzerindeki konumu
  useEffect(() => {
    const path = trailRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    setPoints(stops.map((t) => path.getPointAtLength(t * length)));
    const place = (p: number) => {
      const pt = path.getPointAtLength(p * length);
      cx.set(pt.x);
      cy.set(pt.y);
    };
    place(progress.get());
    return progress.on("change", place);
    // stops her çizimde yeni dizi; uzunluğu değişmedikçe yeniden ölçmeye gerek yok
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, stops.length, progress, cx, cy]);

  // Tarama: yatay bir ışık çizgisi siluetin üstünden zemine iner; geçtiği yerde fotoğraf kaybolur, çizgiler belirir
  const scanY = useTransform(enter, [0.35, 0.95], [60, H + 20]);
  const scanOpacity = useTransform(enter, [0.35, 0.42, 0.88, 0.97], [0, 1, 1, 0]);
  const trailOpacity = useTransform(enter, [0.85, 1], [0, 1]);
  // Kırpma dikdörtgeni gökyüzünden (-400) tarama çizgisine kadar uzanır
  const clipHeight = useTransform(scanY, (y) => Math.max(0, y + 400));

  if (!target) return null;

  return createPortal(
    <svg viewBox={`0 0 ${W} ${H}`} fill="none" className="absolute inset-0 size-full overflow-visible">
      <defs>
        <clipPath id="milestones-scan">
          <motion.rect x={-200} y={-400} width={W + 400} height={clipHeight} />
        </clipPath>
        <radialGradient id="milestones-glow">
          <stop offset="0%" stopColor={ACCENT} stopOpacity={0.55} />
          <stop offset="100%" stopColor={ACCENT} stopOpacity={0} />
        </radialGradient>
      </defs>

      <g clipPath="url(#milestones-scan)">
        {/* Fotoğrafı örten zemin (fotoğrafın kenarları zaten zemine eriyor) */}
        <rect x={-200} y={-400} width={W + 400} height={H + 400} fill="var(--color-background)" />
        {CONTOURS.map((d, k) => (
          <path
            key={k}
            d={d}
            stroke="currentColor"
            className="text-foreground"
            strokeOpacity={k === 0 ? 0.75 : 0.32 - k * 0.025}
            strokeWidth={k === 0 ? 1.5 : 1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>

      {/* Tarama çizgisi */}
      <motion.line
        x1={0}
        x2={W}
        style={{ y: scanY, opacity: scanOpacity }}
        y1={0}
        y2={0}
        stroke={ACCENT}
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />

      <motion.g style={{ opacity: trailOpacity }}>
        {/* Patikanın tamamı kesikli ve soluk; tırmanılan kısmı mavi */}
        <path
          ref={trailRef}
          d={TRAIL_D}
          stroke="currentColor"
          className="text-foreground-muted"
          strokeWidth={1.25}
          strokeDasharray="3 6"
          vectorEffect="non-scaling-stroke"
        />
        <motion.path d={TRAIL_D} stroke={ACCENT} strokeWidth={4} strokeLinecap="round" style={{ pathLength: progress }} />

        {/* Duraklar: geçilenler dolu mavi, sıradakiler boş */}
        {points.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={i === active ? 9 : 6.5}
            fill={i <= active ? ACCENT : "var(--color-background)"}
            stroke={i <= active ? ACCENT : "currentColor"}
            strokeWidth={1.25}
            vectorEffect="non-scaling-stroke"
            className="text-foreground-dimmed transition-[r,fill] duration-300"
          />
        ))}

        {/* Tırmanan ışık */}
        <motion.circle cx={cx} cy={cy} r={46} fill="url(#milestones-glow)" />
        <motion.circle cx={cx} cy={cy} r={7} fill="var(--color-white)" stroke={ACCENT} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </motion.g>
    </svg>,
    target
  );
}

// Düz liste: dönem başlığı (aralık + başlık), altında yıllar; solda yıl, sağda maddeler, aralarda ince çizgi.
// İki yerde kullanılır:
// - hareket azaltılmışsa tırmanışın yerine (sahne sonu burada),
// - tırmanışın ardından, bütün yılları bir arada okumak için (kullanıcı isteğiyle 2026-12-04). Bu durumda sahne sonu
//   tırmanışta kaldığı için işaret konmaz; zemin dolu olduğu için dağ listenin arkasında kalır
function MilestoneList({
  title,
  intro,
  chapters,
  afterClimb = false,
}: {
  title: string;
  intro: Intro;
  chapters: MilestoneChapter[];
  afterClimb?: boolean;
}) {
  const headingId = afterClimb ? "kilometre-taslari-liste" : "kilometre-taslari";
  return (
    <section
      aria-labelledby={headingId}
      className={cn("px-(--container-padding) pt-20 pb-[120px] text-foreground", afterClimb && "relative bg-background")}
    >
      {!afterClimb && <div data-scene-end />}
      <div className="mx-auto flex max-w-[1080px] flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h2 id={headingId} className="text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]">
            {title}
          </h2>
          <p className="max-w-[560px] text-base leading-6 font-medium tracking-[-0.16px] text-foreground-secondary">
            {intro.description}
          </p>
        </div>
        <ol className="flex flex-col gap-12">
          {chapters.map((c) => (
            <li key={c.range} className="flex flex-col gap-4">
              <h3 className="flex flex-col gap-1">
                <span className="font-mono text-[13px] leading-4 text-foreground-muted">{c.range}</span>
                <span className="text-[20px] leading-7 font-semibold tracking-[-0.4px]">{c.title}</span>
              </h3>
              <ol className="flex flex-col">
                {c.milestones.map((m) => (
                  <li key={m.year} className="flex flex-col gap-2 border-t border-secondary-border py-6 md:flex-row md:gap-10">
                    <span className="w-[140px] shrink-0 text-2xl leading-8 font-semibold whitespace-nowrap text-(--color-blue-500) tabular-nums">
                      {m.year}
                    </span>
                    <ul className="flex flex-col gap-2">
                      {m.items.map((text) => (
                        <li key={text} className="text-base leading-6 font-medium tracking-[-0.16px] text-foreground-secondary">
                          {text}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
