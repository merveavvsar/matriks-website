"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { pillTabClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

type Tab = { label: string; href?: string };

/** Kenar solması genişliği: sığmayan sekmeler kesik görünmesin diye kaydırılabilen kenar 64px boyunca zemine doğru
 *  solar (kullanıcı isteği). Maske olduğu için zeminin rengi ne olursa olsun ona karışır (açık temada beyaz) */
const FADE = 64;

/** Hap sekmeler (sembol detayındaki bölüm sekmeleriyle aynı): aralarında 12px, sığmazsa yatay kayar; kaydırılabilen
 *  kenarda (sağda, kaydırınca solda da) yumuşak solma. `href` verilen sekmeler link (ayrı liste sayfaları arasında
 *  geçiş, ör. Yükselen / Düşen hisseler), diğerleri buton */
export function PillTabs({
  tabs,
  active,
  onSelect,
  label,
  className,
  size,
}: {
  tabs: Tab[];
  active: number;
  onSelect?: (index: number) => void;
  label: string;
  className?: string;
  /** "lg": 43px yükseklik (Matriks Haber kategori sekmeleri; Figma güncellemesi, 2026-12-10). Varsayılan 35px */
  size?: "lg";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      // Kaydırma değeri küsuratlı olabiliyor: 2px tolerans
      setEdges({ left: el.scrollLeft > 2, right: Math.ceil(el.scrollLeft + el.clientWidth) < el.scrollWidth - 2 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [tabs.length]);

  // Maske: opak (siyah) alan görünür, saydam alan solar; renk olarak görünmez
  const mask =
    edges.left || edges.right
      ? `linear-gradient(to right, ${edges.left ? "transparent" : "black"}, black ${edges.left ? FADE : 0}px, black calc(100% - ${edges.right ? FADE : 0}px), ${edges.right ? "transparent" : "black"})`
      : undefined;

  return (
    <div
      ref={ref}
      style={mask ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
      role="tablist"
      aria-label={label}
      className={
        "flex min-w-0 flex-1 items-center gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
        (className ?? "")
      }
    >
      {tabs.map((t, i) =>
        t.href ? (
          <Link
            key={t.label}
            href={t.href}
            role="tab"
            aria-selected={i === active}
            aria-current={i === active ? "page" : undefined}
            className={cn(pillTabClass(i === active), size === "lg" && "h-[43px]")}
          >
            {t.label}
          </Link>
        ) : (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => onSelect?.(i)}
            className={cn(pillTabClass(i === active), size === "lg" && "h-[43px]")}
          >
            {t.label}
          </button>
        )
      )}
    </div>
  );
}
