"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FeatureCards } from "@/components/kurumsal/feature-cards";
import { buttonVariants } from "@/components/ui/button";
import { lifeBenefits, type LifeBlock } from "@/lib/kariyer";
import { cn } from "@/lib/utils";

// Matriks'te hayat sayfasının bölümleri (giriş metni Matriks'e bakış'taki OverviewIntro ile). Figma tasarımı yok; ölçü ve
// yazı stilleri Kurumsal sayfalarından (components/kurumsal/overview.tsx)

const EASE = [0.22, 1, 0.36, 1] as const;
const H2 = "text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[46px] md:leading-[54px]";
const BODY = "text-[15px] leading-6 font-medium tracking-[-0.15px] text-foreground-secondary md:text-base md:leading-[26px]";

/**
 * Sayan rakam: ekrana girince 0'dan hedefe yumuşakça sayar (metindeki ilk sayı; önü ve arkası, ör. "%" ve "+", sabit).
 * Ekran okuyucu baştan doğru metni okur. Hareket azaltılmışsa doğrudan metin.
 * (İlk sürümde karakterler karışık başlayıp çözülüyordu; arkadaki veri akışıyla birlikte fazla karışık bulundu, ekip
 * incelemesi 2026-12-10)
 */
function CountUp({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const match = text.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!inView || reduce || !match) return;
    const start = performance.now();
    const DURATION = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / DURATION);
      setValue(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setValue(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, target]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{match ? `${match[1]}${value}${match[3]}` : text}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

/**
 * Bağlılık rakamı: kapı sahnesinin önünde (zemin şeffaf, arkada koyulaşmış akış). Büyük rakam (Geist Mono, mavi),
 * 0'dan sayarak belirir; yanında cümle (24/32 Medium) ve açıklama
 */
export function LifeStat({ value, label, description }: { value: string; label: string; description: string }) {
  return (
    <section className="px-(--container-padding) pb-[120px] text-foreground lg:pb-[200px]">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-6 lg:flex-row lg:items-end lg:gap-[60px]">
        <CountUp
          text={value}
          className="font-mono text-[72px] leading-none tracking-[-3px] text-primary-strong tabular-nums md:text-[120px] lg:w-[300px] lg:shrink-0"
        />
        <div className="flex flex-col gap-3 lg:pb-3">
          <p className="text-[20px] leading-[28px] font-medium tracking-[-0.4px] md:text-2xl md:leading-8 md:tracking-[-0.5px]">
            {label}
          </p>
          <p className={BODY}>{description}</p>
        </div>
      </div>
    </section>
  );
}

/**
 * Çalışma hayatı (açık tema): solda bölüm başlığı (kaydırırken sabit), sağda üç madde. Madde: üstte 1px çizgi, sıra
 * numarası (13/16 Geist Mono, soluk), başlık (24/30 SemiBold) ve metin. Maddeler ekrana girince aşağıdan yerine oturur
 */
export function LifeBlocks({ title, items }: { title: string; items: LifeBlock[] }) {
  const reduce = useReducedMotion();
  return (
    <section className="bg-background px-(--container-padding) py-20 text-foreground lg:py-[140px]">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-10 lg:flex-row lg:items-start lg:gap-[60px]">
        <h2 className={cn(H2, "lg:sticky lg:top-[calc(var(--nav-height)+48px)] lg:w-[300px] lg:shrink-0")}>{title}</h2>
        <ol className="flex flex-1 flex-col">
          {items.map((item, i) => (
            <motion.li
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="flex flex-col gap-4 border-t border-secondary-border py-10 first:pt-0 first:border-t-0 last:pb-0"
            >
              <span className="font-mono text-[13px] leading-4 text-foreground-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-2xl leading-[30px] font-semibold tracking-[-0.5px]">{item.title}</h3>
              <p className={BODY}>{item.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// İkonlar Figma ikon setinden (laptop-01, trend-up-01, heart, lightbulb-01, medal-ribbons-star, calendar-check), SVG
// olarak dışa aktarıldı; kartta maske olarak yazı rengiyle boyanır. Figma ile tek kaynak olsun diye lucide yerine
const ICON = "/images/kariyer";
const BENEFIT_ICONS: Record<(typeof lifeBenefits)[number], string> = {
  "Hibrit çalışma modeli": `${ICON}/hibrit.svg`,
  "Kariyer odaklı gelişim desteği": `${ICON}/gelisim.svg`,
  "Kapsayıcı yan haklar": `${ICON}/yan-haklar.svg`,
  "İnovasyon programları": `${ICON}/inovasyon.svg`,
  "Performans değerlendirme ve ödüllendirme": `${ICON}/performans.svg`,
  "Sosyal izin hakları": `${ICON}/sosyal-izin.svg`,
};

/** Yan haklar: başlık + Kurumsal özellik kartları (components/kurumsal/feature-cards.tsx; Figma: Kariyer/Yan hak kartı) */
export function LifeBenefits({ title }: { title: string }) {
  return (
    <section className="bg-background pt-4 text-foreground">
      <h2 className={cn(H2, "mx-auto w-full max-w-[1232px] px-(--container-padding) xl:px-0")}>{title}</h2>
      <FeatureCards
        className="pt-10 md:pt-12"
        items={lifeBenefits.map((t) => ({ title: t, icon: BENEFIT_ICONS[t] }))}
      />
    </section>
  );
}

/** Açık pozisyonlara çağrı (açık tema, ortalı): mevcut sitedeki "tıklayın" cümlesinin yerine */
export function LifeCta({ title, description, href, label }: { title: string; description: string; href: string; label: string }) {
  return (
    <section className="bg-background px-(--container-padding) pt-10 pb-20 text-center text-foreground lg:pb-[140px]">
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 rounded-[24px] border border-secondary-border px-6 py-12 md:px-12">
        <h2 className="text-[24px] leading-[30px] font-semibold tracking-[-0.5px] md:text-[30px] md:leading-[38px]">
          {title}
        </h2>
        <p className={BODY}>{description}</p>
        <Link href={href} className={cn(buttonVariants({ variant: "accent" }), "mt-2")}>
          {label}
        </Link>
      </div>
    </section>
  );
}
