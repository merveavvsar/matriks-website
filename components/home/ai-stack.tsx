"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Matriks AI bölümündeki katman (stack) animasyonu (Figma "stack animation" 5425:41357, 5 kare). Hareket, eskiden
// hero'da kullandığımız stack animasyonuyla aynı (kullanıcının referans videosu): 900 × 442'lik alanın ortasında
// 5 katman (292 × 193, aralarında 45px) sırayla öne çıkar. Aktif katman renkli yan yüzü ve ürün ikonuyla görünür,
// üstündekiler kesik çizgili ("geçmiş"), altındakiler düz. Aktif katmanın etiketine giden çizgide renkli ışık akar ve
// etiket siyah hapa döner. Son katmandan sonra başa döner. Yalnızca `playing` iken ve ekrandayken çalışır.

// Eski hero stack'teki hızlandırılmış zamanlama (1,5x): adım 2,67 sn
const STEP_MS = 2667;
const LABEL_ON_MS = 600;
const LABEL_OFF_MS = 2333;

const W = 900;
const H = 442;
const LAYER_W = 292.239;
const LAYER_H = 193.016;
const LAYER_GAP = 45;
// Katman yığını: yatayda ortalı, üstten 69px
const STACK_LEFT = W / 2 - LAYER_W / 2;
const STACK_TOP = 69;

const ASSETS = "/images/ai-v3/stack";

type Step = {
  label: string;
  side: "left" | "right";
  /** Etiket satırının dikey merkezi (px, Figma) */
  y: number;
  /** Renkli ışığın başlangıcı ve genişliği (Figma "gradient") */
  glow: [left: number, width: number];
  /** Aktif katmandaki ürün ikonu: dosya, boyut, katmandaki merkezi ve Figma'daki izometrik dikey ölçek */
  icon: { src: string; w: number; h: number; cx: number; cy: number; sy?: number };
};

// Katmanlar üstten alta (Figma kareleri 1 → 5)
const STEPS: Step[] = [
  {
    label: "Matriks AI",
    side: "left",
    y: 168,
    glow: [94, 210],
    icon: { src: "icon-ai.svg", w: 51, h: 63, cx: 146.37, cy: 81.68, sy: 0.92 },
  },
  {
    label: "Qodi",
    side: "right",
    y: 214,
    glow: [596, 210],
    icon: { src: "icon-qodi.svg", w: 37.931, h: 37.931, cx: 145.52, cy: 85.05, sy: 0.92 },
  },
  {
    label: "Quantex",
    side: "left",
    y: 256,
    glow: [79, 225],
    icon: { src: "icon-quantex.svg", w: 42.09, h: 42.09, cx: 143, cy: 83.35 },
  },
  {
    label: "Qortex",
    side: "right",
    y: 303,
    glow: [596, 208],
    icon: { src: "icon-qortex.svg", w: 51.559, h: 51.559, cx: 145.85, cy: 85.59, sy: 0.92 },
  },
  {
    label: "MCP",
    side: "left",
    y: 350,
    glow: [51, 253],
    icon: { src: "icon-mcp.svg", w: 46.69, h: 50.07, cx: 146.18, cy: 85.83 },
  },
];

// Etiket hapı (Figma "Label 1/Regular"): 15/18 Geist Mono, 12px × 8px. Pasif: zemin + ince çerçeve; aktif: ters zemin
const pillClass =
  "rounded-full border px-3 py-2 font-mono text-[15px] leading-[18px] whitespace-nowrap transition-[background-color,border-color,color] duration-300";
const pillOn = "border-transparent bg-background-inverse text-foreground-inverted";
const pillOff = "border-secondary-border bg-background text-foreground";

// Etiketten katmana giden kesik çizgi (Figma: 1px, 2px dolu / 2px boşluk; #9F9FA9 → grey-400)
const dashedLine =
  "h-px flex-1 bg-[repeating-linear-gradient(90deg,var(--color-grey-400)_0_2px,transparent_2px_4px)]";

// Renkli ışık (Figma: indigo → mor → pembe → turuncu → sarı, uçlar saydam; en yakın token renkleri). Katmandan etikete akar
const glowLine =
  "absolute h-px bg-[linear-gradient(90deg,transparent_35%,var(--color-blue-500)_40%,var(--color-lavender-400)_45%,var(--color-red-400)_50%,var(--color-orange-400)_55%,var(--color-yellow-400)_60%,transparent_65%)] bg-size-[300%_100%]";

const layerImg = "absolute inset-0 size-full max-w-none transition-opacity duration-[467ms] ease-in-out";

/** Katman yığını: alttan üste çizilir, böylece üstteki kesik çizgili katmanlar aktif katmanın üzerinde görünür */
function Layers({ active }: { active: number }) {
  return (
    <div aria-hidden="true" className="relative" style={{ width: LAYER_W, height: LAYER_H + LAYER_GAP * 4 }}>
      {STEPS.map((step, i) => ({ step, i }))
        .reverse()
        .map(({ step, i }) => {
          const state = i < active ? "passed" : i === active ? "active" : "default";
          const { icon } = step;
          return (
            <div key={step.label} className="absolute left-0" style={{ top: i * LAYER_GAP, width: LAYER_W, height: LAYER_H }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${ASSETS}/default.svg?v=2`} alt="" className={cn(layerImg, state !== "default" && "opacity-0")} />
              <div className={cn(layerImg, state !== "active" && "opacity-0")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ASSETS}/active.png?v=2`} alt="" width={585} height={387} className="absolute inset-0 size-full max-w-none" />
                {/* Ürün ikonu katmanın üst yüzüne izometrik yatırılır (Figma: -33,69° döndür, 22,42° eğ) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${ASSETS}/${icon.src}`}
                  alt=""
                  width={icon.w}
                  height={icon.h}
                  className="absolute block max-w-none"
                  style={{
                    left: icon.cx - icon.w / 2,
                    top: icon.cy - icon.h / 2,
                    width: icon.w,
                    height: icon.h,
                    transform: `rotate(-33.69deg) skewX(22.42deg)${icon.sy ? ` scaleY(${icon.sy})` : ""}`,
                  }}
                />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${ASSETS}/passed.png`}
                alt=""
                width={585}
                height={387}
                className={cn(layerImg, state !== "passed" && "opacity-0")}
              />
            </div>
          );
        })}
    </div>
  );
}

export function AiStack({ playing, className }: { playing: boolean; className?: string }) {
  const [active, setActive] = useState(0);
  const [labelOn, setLabelOn] = useState(true);
  const [visible, setVisible] = useState(false);
  const [scale, setScale] = useState(1);
  const rootRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const running = playing && visible;

  // Ekranda ve sekme görünürken
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // İçerik gizlenince (geri kaydırınca) ilk kareye döner
  useEffect(() => {
    if (playing) return;
    first.current = true;
    setActive(0);
    setLabelOn(true);
  }, [playing]);

  // Adım döngüsü: katmanlar geçer → etiket aktifleşir → söner → sonraki adım
  useEffect(() => {
    if (!running) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    // İlk adımda etiket baştan aktif (Figma'daki ilk kare)
    if (first.current) first.current = false;
    else {
      setLabelOn(false);
      timers.push(setTimeout(() => setLabelOn(true), LABEL_ON_MS));
    }
    timers.push(setTimeout(() => setLabelOn(false), LABEL_OFF_MS));
    timers.push(setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS));
    return () => timers.forEach(clearTimeout);
  }, [active, running]);

  // 900 × 442'lik alan dar ekranda orantılı küçülür
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const current = STEPS[active];

  return (
    // Figma'da etiketler açık temada (beyaz hap, koyu yazı); bölüm koyu temada olduğu için burada açık tema
    <div ref={rootRef} data-theme="inverse" className={cn("w-full max-w-[900px] bg-transparent", className)}>
      <ul className="sr-only">
        {STEPS.map((step) => (
          <li key={step.label}>{step.label}</li>
        ))}
      </ul>

      {/* Tablet ve masaüstü: Figma'daki 900 × 442'lik alan, etiketler iki yanda */}
      <div aria-hidden="true" className="relative hidden md:block" style={{ height: H * scale }}>
        <div className="absolute top-0 left-1/2 origin-top" style={{ width: W, height: H, translate: "-50% 0", scale }}>
          <div className="absolute" style={{ left: STACK_LEFT, top: STACK_TOP }}>
            <Layers active={active} />
          </div>

          {STEPS.map((step, i) => {
            const on = i === active;
            const pill = <span className={cn(pillClass, on && labelOn ? pillOn : pillOff)}>{step.label}</span>;
            return (
              <div key={step.label}>
                {/* Renkli ışık (hapın altında kalır): katmanlar geçince belirir, adım bitince hemen söner */}
                <span
                  className={cn(
                    glowLine,
                    "-translate-y-1/2 animate-[underline-shimmer_1.6s_linear_infinite] transition-opacity motion-reduce:animate-none",
                    on && labelOn ? "opacity-100 duration-[333ms]" : "opacity-0 duration-[133ms]"
                  )}
                  style={{
                    top: step.y,
                    left: step.glow[0],
                    width: step.glow[1],
                    // Bant katmandan etikete doğru akar: solda sağdan sola
                    animationDirection: step.side === "left" ? "reverse" : "normal",
                  }}
                />
                {/* Etiket satırı (292px): solda hap + çizgi, sağda çizgi + hap */}
                <div
                  className="absolute flex w-[292px] -translate-y-1/2 items-center"
                  style={{ top: step.y, left: step.side === "left" ? 0 : W - 292 }}
                >
                  {step.side === "left" && pill}
                  <span className={dashedLine} />
                  {step.side === "right" && pill}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Telefon: yalnızca katmanlar; altında aktif etiket */}
      <div aria-hidden="true" className="flex flex-col items-center md:hidden">
        {/* Telefonda %75 (metinle birlikte ekrana sığsın) */}
        <div style={{ width: LAYER_W * 0.75, height: (LAYER_H + LAYER_GAP * 4) * 0.75 }}>
          <div className="origin-top-left scale-75">
            <Layers active={active} />
          </div>
        </div>
        <span className={cn(pillClass, "mt-5", labelOn ? pillOn : pillOff)}>{current.label}</span>
      </div>
    </div>
  );
}
