"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Metric = {
  /** Barın altındaki açıklama */
  label: string;
  value: number;
  /** Değerin önüne / arkasına gelen işaretler (ör. "%", "+", "B+") */
  prefix?: string;
  suffix?: string;
  /** Barın yüksekliği, bar alanına (Figma'da 554px) oranla 0–1 */
  bar: number;
  /** Vurgulu bar (marka mavisi, beyaz yazı) */
  highlight?: boolean;
};

type MetricsProps = {
  id?: string;
  title: string;
  description: string;
  metrics: Metric[];
  /** Açıklamanın altındaki birincil buton */
  cta?: { label: string; href: string };
  className?: string;
};

const format = new Intl.NumberFormat("tr-TR");
// Kullanıcının referans videosu (14.08.43): barlar sırayla, boylarının yarısından yukarı doğru uzayarak belirir (sonunda
// yumuşar; kullanıcı isteğiyle yavaş); sayılar gizli başlar, soldan sağa tek tek belirir ve belirirken sayar
const EASE = [0.22, 1, 0.36, 1] as const;
// Bar büyümesi: yavaş başlar, ortada hızlanır, yumuşak biter (hemen tam boy görünmesin)
const BAR_EASE = [0.4, 0, 0.2, 1] as const;
const BAR_DURATION = 1.1;
const STAGGER = 0.2;
// Sayı, barı yükselmeye başladıktan biraz sonra belirir
const VALUE_DELAY = 0.35;
const VALUE_FADE = 0.45;

function CountUp({ metric, start, delay }: { metric: Metric; start: boolean; delay: number }) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (reduced) {
      setDisplay(metric.value);
      return;
    }
    const controls = animate(0, metric.value, {
      duration: 1.2,
      delay,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [start, reduced, delay, metric.value]);

  return (
    <span aria-hidden="true">
      {metric.prefix}
      {format.format(display)}
      {metric.suffix}
    </span>
  );
}

// Rakamlarla Matriks (Figma "Section: Rakamlarla Matriks" 5493:50242, 2026-11-18 güncellemesi): açık tema, üstte ve
// altta 130px. 1232px'lik alanda solda sütunların boyu kadar uzanan blok (üstte 24px, altta 42px): üstte renkli ikonlar
// (Figma'dan tek SVG; düz renk karolar, 2026-11-23), 32px altında başlık (46/54 SemiBold, -1px); en altta açıklama (16/25 Medium, ikincil) ve 32px
// altında birincil buton (44px hap, chevron). 48px sağında 3 sütun (238 × 598, sağda 1px çizgi, yanlarda 24px): altta
// etiket (15/20 SemiBold, soluk), 24px üstünde bar (24px köşe, Background Muted; vurgulu bar Primary): değer (46/54
// Medium; soluk / vurguluda beyaz) barın dibinde, en kısa barda ortada. Bölüm ekrana girince barlar sırayla uzar,
// değerler tek tek belirip sayar
export function Metrics({ id, title, description, metrics, cta, className }: MetricsProps) {
  const rowRef = useRef<HTMLUListElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.7 });
  const reduce = !!useReducedMotion();

  return (
    <section
      id={id}
      aria-label={title}
      className={cn("bg-background px-(--container-padding) py-20 text-foreground lg:py-[130px]", className)}
    >
      <div className="mx-auto flex w-full max-w-[1232px] flex-col gap-12 lg:flex-row lg:items-stretch">
        <div className="flex flex-1 flex-col justify-between gap-8 lg:pt-6 lg:pb-[42px]">
          <div className="flex flex-col gap-8">
            {/* Renkli ikonlar (Figma "icons" 5838:9750): üç düz renk ikon karosu (mavi, yeşil, turuncu; 48px, köşe 14px),
                3px beyaz çerçeveli, üst üste biner. Görselin çerçeve taşması (3px) kenarlardan geri alınır */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/metrics/icons.svg"
              alt=""
              width={136}
              height={54}
              className="-m-[3px] block h-[54px] w-[136px]"
            />
            <h2 className="text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] md:text-[46px] md:leading-[54px] md:tracking-[-1px]">
              {title}
            </h2>
          </div>
          <div className="flex flex-col items-start gap-8">
            <p className="max-w-[420px] text-[15px] leading-5 font-medium tracking-[-0.15px] text-foreground-secondary md:text-base md:leading-[25px] md:tracking-[-0.16px]">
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

        <ul ref={rowRef} className="flex">
          {metrics.map((metric, i) => (
            <li
              key={metric.label}
              className="flex h-[420px] min-w-0 flex-1 flex-col justify-end gap-4 border-r border-secondary-border px-2 sm:px-4 md:h-[598px] md:gap-6 lg:w-[238px] lg:flex-none lg:px-6"
            >
              {/* Bar alanı (masaüstünde 554px); bar bu alanın oranı kadar */}
              <div className="flex min-h-0 flex-1 items-end">
                <motion.div
                  // Bar boyunun yaklaşık yarısından, biraz aşağıdan ve soluk başlar; yukarı doğru son haline uzar
                  initial={reduce ? false : { clipPath: "inset(55% 0% 0% 0% round 24px)", opacity: 0, y: 24 }}
                  animate={
                    inView || reduce ? { clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1, y: 0 } : undefined
                  }
                  transition={{
                    duration: BAR_DURATION,
                    delay: i * STAGGER,
                    ease: BAR_EASE,
                    opacity: { duration: 0.5, delay: i * STAGGER, ease: "easeOut" },
                  }}
                  className={cn(
                    "flex w-full rounded-[16px] px-2 py-3 md:rounded-[24px] md:px-3 md:py-4",
                    metric.highlight
                      ? "bg-primary text-foreground-inverted"
                      : "bg-background-muted text-foreground-muted",
                    // Figma: en kısa barda değer dikeyde ortada, diğerlerinde dipte
                    metric.bar < 0.2 ? "items-center" : "items-end"
                  )}
                  style={{ height: `${metric.bar * 100}%`, minHeight: "fit-content" }}
                >
                  <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    animate={inView || reduce ? { opacity: 1 } : undefined}
                    transition={{ duration: VALUE_FADE, delay: VALUE_DELAY + i * STAGGER, ease: "easeOut" }}
                    className="text-[22px] leading-7 font-medium tracking-[-0.5px] whitespace-nowrap tabular-nums sm:text-[32px] sm:leading-10 md:text-[46px] md:leading-[54px] md:tracking-[-1px]"
                  >
                    <CountUp metric={metric} start={inView} delay={VALUE_DELAY + i * STAGGER} />
                    {/* Ekran okuyucular için son değer */}
                    <span className="sr-only">
                      {metric.prefix}
                      {format.format(metric.value)}
                      {metric.suffix}
                    </span>
                  </motion.p>
                </motion.div>
              </div>
              <p className="text-[13px] leading-[18px] font-semibold tracking-[-0.15px] text-foreground-muted md:text-[15px] md:leading-5">
                {metric.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
