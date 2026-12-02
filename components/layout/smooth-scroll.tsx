"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { runScrollInterceptors, setLenis } from "@/lib/scroll-control";

// Sayfa geneli yumuşak kaydırma (Lenis). Önceden eski hero bileşeninin (parallax-scrolling) içindeydi; hero yenilenince
// ayrı bileşene alındı. Hareketi azaltma tercihinde kapalı. Örnek lib/scroll-control'a kaydedilir; oradaki dinleyiciler
// kaydırma hareketlerini yakalayabilir (hero → Ne yapıyoruz geçişi)
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ virtualScroll: runScrollInterceptors });
    setLenis(lenis);
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
