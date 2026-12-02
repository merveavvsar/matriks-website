"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronRight } from "lucide-react";
import { FallingStars } from "@/components/home/falling-stars";
import { HERO_STARS, LIGHT_PATH, LINE_PATH } from "@/lib/hero-scene";
import { addScrollInterceptor, getLenis } from "@/lib/scroll-control";
import { cn } from "@/lib/utils";

const IMG = "/images/hero-v3";

// Sahne Figma'daki 1920 × 1200 karede çizilir; katmanlar bu karedeki yerlerine yüzdeyle oturur, sahne bölümle ölçeklenir
const SW = 1920;
const SH = 1200;
const box = (x: number, y: number, w: number, h: number) => ({
  left: `${(x / SW) * 100}%`,
  top: `${(y / SH) * 100}%`,
  width: `${(w / SW) * 100}%`,
  height: `${(h / SH) * 100}%`,
});

// Turuncu çizgi (Figma "Orange line" 5615:69891): 1921.55 genişliğinde yol, sahnede (0, 697)'de. Figma'da çizginin
// yalnızca sırttaki bölümü görünür (yatay gradyan penceresi %28,1 → %63,9, uçları yumuşak); iki ucunda 16px nokta.
// Animasyonda bu pencere yolun başından sonuna kayar (referans video)
const LINE_X0 = 1.05043;
const LINE_SPAN = 1921.55 - LINE_X0;
const LINE_SCALE_X = 1920.5 / 1921.55;
const WINDOW = { start: 0.281207, end: 0.638848 };
// Noktaların merkezleri pencerenin yumuşak uçlarında (Figma: 562 ve 1211)
const DOTS = [0.2921, 0.63];
const DX_FROM = -(WINDOW.end * LINE_SPAN) - 40;
const DX_TO = (1 - WINDOW.start) * LINE_SPAN + 40;
// Zamanlama (ms): her tur sırtın başından sonuna kayar, kısa bekler, baştan başlar
// İlk tur sayfa açılır açılmaz başlar ve ışık sırta girmiş halde gelir (kullanıcı isteği: geç başlıyordu); tur
// ortasındaki bu noktadan (yolculuğun %30'u) devam eder, sonraki turlar baştan
const LINE_PHASE = 0.3;
// Kullanıcı isteğiyle yarı hız (önce 5200)
const LINE_TRAVEL = 10400;
const LINE_PAUSE = 1400;
// Işık katmanları (kullanıcı isteği: çizgi parlak bir ışık gibi): alttan üste geniş hale, parıltı, çizgi, sıcak çekirdek
const GLOW_LAYERS = [
  { id: "bloom", color: "var(--color-orange-500)", width: 30, blur: 16, opacity: 0.55 },
  { id: "glow", color: "var(--color-orange-400)", width: 12, blur: 5, opacity: 0.9 },
  { id: "core", color: "var(--color-orange-500)", width: 4, blur: 0, opacity: 1 },
  { id: "hot", color: "var(--color-orange-100)", width: 1.6, blur: 0, opacity: 0.95 },
];

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

const TITLE_DELAY = 350;
const WORD_STAGGER = 80;
const INTRO = "animate-hero-fade motion-reduce:animate-none";

// Figma 5634:70277 (2026-12-02): iki satır, 57/70 SemiBold
const TITLE_LINES = ["Piyasaları anlamanın gücü,", "Matriks teknolojisiyle sizinle"];

// Sırttaki turuncu çizgi: gradyan penceresi ve iki nokta requestAnimationFrame ile kaydırılır (ekranda değilken durur)
function RidgeLine({ reduce }: { reduce: boolean }) {
  const pathRef = useRef<SVGPathElement>(null);
  const gradRefs = useRef<(SVGLinearGradientElement | null)[]>([]);
  const dotRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    // Yol üzerinde x → y tablosu (noktalar yolun üstünde kalsın)
    const total = path.getTotalLength();
    const samples: { x: number; y: number }[] = [];
    for (let i = 0; i <= 800; i++) {
      const p = path.getPointAtLength((total * i) / 800);
      samples.push({ x: p.x, y: p.y });
    }
    samples.sort((a, b) => a.x - b.x);
    const yAt = (x: number) => {
      let lo = 0;
      let hi = samples.length - 1;
      if (x <= samples[lo].x) return samples[lo].y;
      if (x >= samples[hi].x) return samples[hi].y;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (samples[mid].x < x) lo = mid;
        else hi = mid;
      }
      const a = samples[lo];
      const b = samples[hi];
      return a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x || 1);
    };

    const draw = (dx: number) => {
      for (const g of gradRefs.current) g?.setAttribute("gradientTransform", `translate(${dx} 0)`);
      DOTS.forEach((offset, i) => {
        const el = dotRefs.current[i];
        if (!el) return;
        const x = LINE_X0 + offset * LINE_SPAN + dx;
        // Yolun dışına çıkarken söner
        const edge = Math.min(x - LINE_X0, LINE_X0 + LINE_SPAN - x);
        el.setAttribute("transform", `translate(${x} ${yAt(x)})`);
        el.style.opacity = String(Math.max(0, Math.min(1, edge / 60)));
      });
    };

    if (reduce) {
      draw(0);
      return;
    }

    draw(DX_FROM);
    let raf = 0;
    let visible = true;
    const t0 = performance.now() - LINE_PHASE * LINE_TRAVEL;
    const tick = (now: number) => {
      const t = now - t0;
      if (t >= 0) {
        const cycle = t % (LINE_TRAVEL + LINE_PAUSE);
        const p = Math.min(1, cycle / LINE_TRAVEL);
        draw(DX_FROM + (DX_TO - DX_FROM) * easeInOut(p));
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(path);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduce]);

  // Figma gradyanı; durakları pencerenin yeri ve uçlarının yumuşaklığı. Her ışık katmanı kendi renginde aynı pencereyi
  // kullanır (hepsi birlikte kayar)
  const stops = (color: string) => (
    <>
      <stop offset={WINDOW.start} stopColor={color} stopOpacity="0" />
      <stop offset="0.300764" stopColor={color} />
      <stop offset="0.628446" stopColor={color} />
      <stop offset={WINDOW.end} stopColor={color} stopOpacity="0" />
    </>
  );

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${SW} ${SH}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <defs>
        {GLOW_LAYERS.map((layer, i) => (
          <linearGradient
            key={layer.id}
            id={`hero-line-${layer.id}`}
            ref={(el) => {
              gradRefs.current[i] = el;
            }}
            x1={LINE_X0}
            y1="145"
            x2="1921.55"
            y2="145"
            gradientUnits="userSpaceOnUse"
            gradientTransform={`translate(${reduce ? 0 : DX_FROM} 0)`}
          >
            {stops(layer.color)}
          </linearGradient>
        ))}
        {GLOW_LAYERS.filter((l) => l.blur).map((layer) => (
          <filter key={layer.id} id={`hero-blur-${layer.id}`} x="-10%" y="-150%" width="120%" height="400%">
            <feGaussianBlur stdDeviation={layer.blur} />
          </filter>
        ))}
        <filter id="hero-blur-dot" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <g transform={`translate(0 697) scale(${LINE_SCALE_X} 1)`}>
        {/* Işık: geniş yumuşak hale → parlak parıltı → turuncu çizgi → beyaza yakın sıcak çekirdek */}
        {GLOW_LAYERS.map((layer) => (
          <path
            key={layer.id}
            ref={layer.id === "core" ? pathRef : undefined}
            d={LINE_PATH}
            stroke={`url(#hero-line-${layer.id})`}
            strokeWidth={layer.width}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={layer.blur ? `url(#hero-blur-${layer.id})` : undefined}
            opacity={layer.opacity}
            fill="none"
          />
        ))}
        {/* Uçlardaki noktalar: parlayan ışık noktası (hale + turuncu + beyaza yakın merkez) */}
        {DOTS.map((_, i) => (
          <g
            key={i}
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
            style={{ opacity: 0 }}
          >
            <circle r="26" fill="var(--color-orange-400)" opacity="0.6" filter="url(#hero-blur-dot)" />
            <circle r="9" fill="var(--color-orange-500)" />
            <circle r="4" fill="var(--color-orange-100)" />
          </g>
        ))}
      </g>
    </svg>
  );
}

// Fare hareketiyle yıldızlar hafifçe kayar (derinlik hissi; zemin sadece kaydırmayla hareket eder)
function usePointerParallax(reduce: boolean) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, px, py]);
  return { sx, sy };
}

const useShift = (v: MotionValue<number>, px: number) => useTransform(v, (n) => n * px);

// Hero → Ne yapıyoruz geçişi (kullanıcının referans videosu): masaüstünde (lg+) kaydırdıkça hero (görsel + metin)
// ekranda yerinde sabit kalır, ölçeklenmez; üzerindeki maske daralıp köşeleri yuvarlanarak "Ne yapıyoruz"daki yapay zeka
// kartının çerçevesine dönüşür (kartın zemini hero'nun o bölgesi olur). Maske hero kutusundan kart kutusuna doğrusal
// ilerler. İlerleme (0 → 1) bölüme --morph olarak yazılır (başlık, yan kartlar ve kart katmanları buna göre belirir,
// components/home/what-we-do-cards.tsx); hero katmanına da --hero-p (hero metni maskenin içinde kalıp sonlara doğru söner)
const MORPH_QUERY = "(min-width: 1024px)";
// Tek kaydırmayla geçiş (kullanıcının Revolut örneği): hero'dayken aşağı kaydırma geçişi baştan sona zamanlı oynatır, sayfa
// kartların oturduğu yerde durur; aşağı inmek için yeni bir kaydırma gerekir (o hareketin süren ataleti yutulur). Ne
// yapıyoruz'dan yukarı kaydırınca aynı şekilde hero'ya döner
const SNAP_DURATION = 1.2;
// Atalet bitti sayılması için tekerlek olayları arasında gereken sessizlik (ms)
const SNAP_IDLE = 180;
const snapEase = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function useHeroMorph(
  sectionRef: React.RefObject<HTMLElement | null>,
  visualRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean
) {
  useEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;
    const target = document.querySelector<HTMLElement>("[data-hero-morph]");
    const card = target?.querySelector<HTMLElement>("[data-hero-morph-target]");
    if (!enabled || !section || !visual || !target || !card) return;

    type Geometry = { top: number; W: number; H: number; cx: number; cy: number; cw: number; ch: number; S: number };
    let g: Geometry | null = null;
    let raf = 0;

    const reset = () => {
      visual.style.transform = "";
      visual.style.clipPath = "inset(0px)";
      visual.style.willChange = "";
      visual.style.removeProperty("--hero-p");
      target.style.removeProperty("--morph");
      delete target.dataset.morph;
    };

    const measure = () => {
      const hr = section.getBoundingClientRect();
      const cr = card.getBoundingClientRect();
      const title = target.querySelector("h2")?.getBoundingClientRect();
      // Navbar satırı (piyasa şeridi kaydırırken gizlendiği için yalnızca 64px'lik satır)
      const nav = 64;
      const vh = window.innerHeight;
      const cy = cr.top - hr.top;
      // Geçiş bittiğinde kartın ekrandaki yeri: dikeyde ortada, ama başlık navbar'ın altında kalsın ve kart sığsın
      const titleSpace = title ? cr.top - title.top : 168;
      const rest = Math.min(Math.max((vh - cr.height) / 2, nav + 24 + titleSpace), vh - cr.height - 24);
      g = {
        top: hr.top + window.scrollY,
        W: hr.width,
        H: hr.height,
        cx: cr.left - hr.left,
        cy,
        cw: cr.width,
        ch: cr.height,
        S: Math.max(1, cy - rest),
      };
    };

    const update = () => {
      raf = 0;
      if (!g) return;
      const { W, H, cx, cy, cw, ch, S } = g;
      const p = Math.min(1, Math.max(0, (window.scrollY - g.top) / S));
      // Hero kaydırma kadar aşağı itilir: ekranda yerinde durur (geçiş bitince kartla birlikte kayar)
      const ty = S * p;
      // Maske: hero kutusundan kart kutusuna (hero koordinatlarında), sonra katmanın kendi koordinatına çevrilir
      const L = cx * p;
      const T = cy * p;
      const R = W + (cx + cw - W) * p;
      const B = H + (cy + ch - H) * p;
      // Kart köşesi (Figma 2026-12-02: 20px)
      const r = 20 * p;
      const px = (n: number) => `${n.toFixed(2)}px`;
      visual.style.transform = `translate3d(0, ${px(ty)}, 0)`;
      visual.style.clipPath = `inset(${px(T - ty)} ${px(W - R)} ${px(H - (B - ty))} ${px(L)} round ${px(r)})`;
      visual.style.setProperty("--hero-p", p.toFixed(4));
      target.style.setProperty("--morph", p.toFixed(4));
      // Kartlar yerine oturunca "done": bölüm başlığı o an belirir
      const state = p >= 0.999 ? "done" : "on";
      if (target.dataset.morph !== state) target.dataset.morph = state;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const mq = window.matchMedia(MORPH_QUERY);
    const apply = () => {
      if (!mq.matches) {
        g = null;
        reset();
        return;
      }
      // Ölçüm dönüşümsüz yapılır
      visual.style.transform = "";
      measure();
      visual.style.willChange = "transform, clip-path";
      update();
    };

    // Tek kaydırmayla geçiş: Lenis'in tekerlek olayları yakalanır (Lenis yoksa, ör. hareket azaltma, normal kaydırma)
    let snapping = false;
    let settling = false;
    let lastWheel = 0;
    const swallow = (event: Event) => {
      if (event.cancelable) event.preventDefault();
      return false;
    };
    const removeInterceptor = addScrollInterceptor(({ deltaY, event }) => {
      const lenis = getLenis();
      if (!g || !lenis || !event.type.includes("wheel") || deltaY === 0) return true;
      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      if (snapping) return swallow(event);
      if (settling) {
        // Geçiş bitti: aynı hareketin ataleti sayfayı kaydırmasın, ancak yeni bir kaydırma geçsin
        if (gap < SNAP_IDLE) return swallow(event);
        settling = false;
      }
      const start = g.top;
      const end = g.top + g.S;
      const y = lenis.scroll;
      let to: number | null = null;
      if (deltaY > 0 && y >= start - 2 && y < end - 2) to = end;
      else if (deltaY < 0 && y > start + 2 && lenis.targetScroll + deltaY < end - 2) to = start;
      if (to === null) return true;
      snapping = true;
      lenis.scrollTo(to, {
        duration: SNAP_DURATION,
        easing: snapEase,
        lock: true,
        force: true,
        onComplete: () => {
          snapping = false;
          settling = true;
          lastWheel = performance.now();
        },
      });
      return swallow(event);
    });

    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(document.body);
    mq.addEventListener("change", apply);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeInterceptor();
      ro.disconnect();
      mq.removeEventListener("change", apply);
      window.removeEventListener("scroll", schedule);
      reset();
    };
  }, [enabled, sectionRef, visualRef]);
}

// Hero (Figma "Section: Hero" 5509:53397): koyu. Masaüstü / tablette sahne tam genişlikte ve 1920:1200 oranında, alta
// hizalı: ekran daraldıkça görseller kırpılmadan küçülür (kullanıcı isteği). Bölüm en az 760px + piyasa şeridi; sahnenin
// üstünde kalan alanı gökyüzünün en üst rengi doldurur. Telefonda sahne bölümü kaplar (yanlardan kırpılır). Katmanlar:
// gökyüzü, yıldızlar, sırt ışığı, dağ, turuncu çizgi + noktalar, yürüyen adam, altta koyu geçiş. Metin 1232px'lik alanın
// solunda, navbar'ın 76px altında (başlık 57/62 SemiBold, alt metin 16/21 Medium, 40px altında butonlar). Logolar
// hero'nun altındaki ayrı şeritte (Figma 5656:78600). Giriş: yıldızlar düşer, başlık kelime kelime, dağ yükselir, ışık
// sırt boyunca kayar. Kaydırınca katmanlar farklı hızlarda hareket eder (parallax)
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const { sx, sy } = usePointerParallax(reduce);

  // Masaüstünde hero maskelenerek "Ne yapıyoruz" kartına dönüşür; bu sırada katmanlar ve metin kaymaz (parallax yok)
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(MORPH_QUERY);
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useHeroMorph(ref, visualRef, !reduce);
  // useTransform dönüştürücüyü ilk çizimde yakalıyor; güncel değer ref'ten okunur ve değişince yeniden hesaplanır
  const stillRef = useRef(true);
  stillRef.current = reduce || wide;
  const shift = (v: number, percent: number) => (stillRef.current ? "0%" : `${(v * percent).toFixed(3)}%`);
  const skyY = useTransform(scrollYProgress, (v) => shift(v, 45));
  const starsY = useTransform(scrollYProgress, (v) => shift(v, 55));
  const groundY = useTransform(scrollYProgress, (v) => shift(v, 14));
  const textY = useTransform(scrollYProgress, (v) => shift(v, 60));
  const textOpacity = useTransform(scrollYProgress, (v) => (stillRef.current ? 1 : Math.max(0, 1 - v / 0.55)));
  useEffect(() => {
    // Mod değişince (ekran genişliği / hareket azaltma) değerleri yenile
    scrollYProgress.set(scrollYProgress.get() + 1e-6);
  }, [reduce, wide, scrollYProgress]);
  const starsX = useShift(sx, -14);
  const starsMY = useShift(sy, -8);

  const words = TITLE_LINES.map((line) => line.split(" "));
  const wordCount = words.flat().length;
  const afterTitle = TITLE_DELAY + wordCount * WORD_STAGGER + 250;

  return (
    <section
      ref={ref}
      data-nav-zone="dark"
      data-theme="default"
      className="@container relative isolate h-[860px] overflow-hidden bg-background text-foreground md:h-[max(760px,calc(62.5vw+var(--ticker-height)))] lg:overflow-visible"
    >
      {/* Hero katmanı (gökyüzü + sahne + alttaki geçiş + metin): masaüstünde kaydırınca maskelenip "Ne yapıyoruz" kartına
          dönüşür. Maske hero kutusunda başlar (bölüm masaüstünde taşmaya açık) */}
      <div
        ref={visualRef}
        className="absolute inset-0 origin-top-left"
        style={{ clipPath: "inset(0px)" }}
      >
        {/* Gökyüzü (Figma gradyanı; renkleri token'da olmadığı için görsel): masaüstünde sahne yüksekliğinde (62,5cqw) alta
            hizalı, üstte kalan alan gökyüzünün en üst rengiyle dolar; telefonda bölümü kaplar */}
        <motion.div
          aria-hidden="true"
          style={{ y: skyY, backgroundImage: `url(${IMG}/sky.png?v=2), url(${IMG}/sky-top.png)` }}
          className="absolute inset-x-0 -top-[2%] -bottom-[2%] bg-size-[100%_100%,100%_100%] bg-position-[bottom,top] bg-no-repeat md:bottom-0 md:bg-size-[100%_62.5cqw,100%_100%]"
        />

        {/* Sahne: masaüstünde tam genişlik, 1920:1200 oranında, alta hizalı (görseller ekranla birlikte küçülür). Telefonda
            bölüm yüksekliğinde; adam metnin altında görünsün diye biraz sola ve aşağı kaydırılmış (kırpılır) */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 aspect-[1920/1200] h-full -translate-x-[36%] translate-y-[8%] md:inset-x-0 md:h-auto md:w-full md:translate-x-0 md:translate-y-0"
        >
          {/* Yıldızlar (Figma'da grup %30 saydam; parlarken %12–50 arası): sürekli düşüp parlar */}
          <motion.div style={{ y: starsY }} className="absolute inset-0">
            <motion.div style={{ x: starsX, y: starsMY }} className="absolute inset-0 opacity-50">
              <FallingStars stars={HERO_STARS} sceneWidth={SW} sceneHeight={SH} />
            </motion.div>
          </motion.div>
          {/* Zemin: sırt ışığı, dağ, çizgi, adam birlikte yükselir ve birlikte kayar */}
          <motion.div style={{ y: groundY }} className="absolute inset-0">
            <motion.div
              initial={reduce ? false : { y: "16%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0">
                {/* Sırt ışığı (Figma "Light"): bulanık turuncu alan, artı-aydınlatma karışımıyla; dağın arkasında */}
                <svg
                  viewBox={`0 0 ${SW} ${SH}`}
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 size-full overflow-visible mix-blend-plus-lighter"
                >
                  <defs>
                    <filter id="hero-light-blur" x="-5%" y="-20%" width="110%" height="140%">
                      <feGaussianBlur stdDeviation="15" />
                    </filter>
                  </defs>
                  <path
                    transform="translate(-30 682)"
                    d={LIGHT_PATH}
                    fill="var(--color-orange-500)"
                    filter="url(#hero-light-blur)"
                  />
                </svg>
                {/* Dağ: Figma'daki kaynak görsel (2065 × 631), JPEG + saydamlık maskesi olarak (PNG'si 1,4 MB) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}/mountain.jpg`}
                  alt=""
                  width={2065}
                  height={631}
                  fetchPriority="high"
                  className="absolute max-w-none select-none"
                  style={{
                    ...box(0, 613, 1920, 587),
                    maskImage: `url(${IMG}/mountain-mask.png)`,
                    maskSize: "100% 100%",
                  }}
                />
                <RidgeLine reduce={reduce} />
              </div>
              {/* Yürüyen adam (Figma "Man Object") */}
              <div style={box(660, 586, 125.1, 216)} className="absolute">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${IMG}/man.png?v=2`}
                  alt=""
                  width={577}
                  height={1024}
                  className="size-full max-w-none object-cover select-none"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
        {/* Altta koyu geçiş (Figma "Gradient": 1200'ün 222px'i, %82'de Background Primary); bölümün altına sabit */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[22.5%] bg-linear-to-b from-transparent to-background to-82% md:h-[11.5625cqw]"
        />

        {/* Geçişte metin maskenin içinde yerinde kalır, sonlara doğru söner (--hero-p; yoksa 0 = görünür) */}
        <div style={{ opacity: "clamp(0, calc((0.85 - var(--hero-p, 0)) / 0.3), 1)" }}>
          {/* Metin: masaüstünde 1232px'lik alanın solunda, navbar'ın 76px altında (Figma: hero tepesinden 140px) */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="relative z-10 mx-auto flex w-full max-w-[calc(1232px+2*var(--container-padding))] flex-col gap-8 px-(--container-padding) pt-[calc(var(--nav-height)+24px)] lg:absolute lg:inset-x-0 lg:top-[calc(var(--nav-height)+76px)] lg:gap-10 lg:pt-0"
          >
            <div className="flex flex-col gap-4">
              <h1 className="text-[36px] leading-[1.15] font-semibold tracking-[-1px] md:text-[48px] lg:text-[57px] lg:leading-[70px]">
                {words.map((line, l) => {
                  const offset = words.slice(0, l).reduce((n, prev) => n + prev.length, 0);
                  return (
                    // Figma (5517:53894): iki satır tek metin bloğu (57/62)
                    <span key={l} className="md:block lg:whitespace-nowrap">
                      {line.map((word, i) => (
                        <span key={i}>
                          <span
                            className="inline-block animate-hero-word motion-reduce:animate-none"
                            style={{ animationDelay: `${TITLE_DELAY + (offset + i) * WORD_STAGGER}ms` }}
                          >
                            {word}
                          </span>
                          {i < line.length - 1 && " "}
                        </span>
                      ))}
                      {l < words.length - 1 && " "}
                    </span>
                  );
                })}
              </h1>
              {/* Alt metin Figma'dan (5517:53894) */}
              <p
                className={cn(
                  "max-w-[702px] text-[15px] leading-[21px] font-medium tracking-[-0.16px] md:text-base md:leading-[25px]",
                  INTRO
                )}
                style={{ animationDelay: `${afterTitle}ms` }}
              >
                Anlık verilerden derinlemesine analizlere, piyasa haberlerinden işlem araçlarına; yatırım sürecinizin her
                adımında Matriks yanınızda.
              </p>
            </div>

            {/* Butonlar (kullanıcı isteği: Figma'nın tersine): önce "Ürünleri incele" (ikincil: Background Primary -
                Muted, siyah yazı), sonra "Ücretsiz dene" (marka mavisi, beyaz yazı, sağda ok); 44px hap, 14/19 Medium,
                aralarında 12px */}
            <div
              className={cn("flex flex-wrap items-center gap-3", INTRO)}
              style={{ animationDelay: `${afterTitle + 120}ms` }}
            >
              <a
                href="#urunlerimiz"
                className="inline-flex h-11 items-center rounded-full bg-background-primary-muted px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-black transition-opacity hover:opacity-85"
              >
                Ürünleri incele
              </a>
              <a
                href="#indir"
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-(--color-white) transition-opacity hover:opacity-85"
              >
                Ücretsiz dene
                <ChevronRight aria-hidden="true" strokeWidth={2} className="size-[18px]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
