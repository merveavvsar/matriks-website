"use client";

import { useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import dynamic from "next/dynamic";
import type { QodiWidget } from "@/lib/qodi/types";

// Qodi cevabına gömülen site bileşenleri (kullanıcı isteği, 2026-12-11): sitedeki hazır grafik / şema bileşenleri, cevapta
// "widget" bloğuyla (lib/qodi/types.ts QodiWidget). Yalnızca bu tablodaki bileşenler; her biri ayrı yüklenir (next/dynamic),
// Qodi paneli her sayfada olduğu için site paketini büyütmesin. Geniş şemalar (design genişliği verilenler) dar alanda
// (yan panel) kendi genişliğinde çizilip sığacak kadar küçültülür; geniş alanda (overlay, tam sayfa) olduğu gibi.

type WidgetEntry = {
  Component: ComponentType;
  /** Dar alanda küçültülerek gösterilecek tasarım genişliği (px); yoksa bileşen dar alana kendisi uyar */
  design?: number;
  /** Yüklenirken yer tutucunun yüksekliği (px; sayfa zıplamasın) */
  height: number;
};

const placeholder = (height: number) =>
  function WidgetLoading() {
    return <div aria-hidden="true" className="rounded-2xl bg-background-muted" style={{ height }} />;
  };

const WIDGETS: Record<QodiWidget, WidgetEntry> = {
  latency: {
    Component: dynamic(() => import("@/components/kurumsal/latency-comparison").then((m) => m.LatencyComparison), {
      loading: placeholder(330),
    }),
    height: 330,
  },
  fpgaDiagram: {
    Component: dynamic(
      () => import("@/components/kurumsal/fpga-architecture-diagram").then((m) => m.FpgaArchitectureDiagram),
      { loading: placeholder(360) }
    ),
    design: 640,
    height: 360,
  },
  hybridDiagram: {
    Component: dynamic(
      () => import("@/components/kurumsal/hybrid-architecture-diagram").then((m) => m.HybridArchitectureDiagram),
      { loading: placeholder(270) }
    ),
    design: 640,
    height: 270,
  },
};

/** Tasarım genişliğinde çizip kutuya sığacak kadar küçültür (yüksekliği de oranla) */
function Scaled({ width, children }: { width: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; height?: number }>({ scale: 1 });
  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const sync = () => {
      const scale = Math.min(1, o.clientWidth / width);
      setFit({ scale, height: i.offsetHeight * scale });
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={outer} className="overflow-hidden" style={{ height: fit.height }}>
      <div ref={inner} style={{ width, transform: `scale(${fit.scale})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}

/** Widget'ı çizer; compact: dar alan (yan panel, kısa kart) */
export function AnswerWidget({ widget, compact }: { widget: QodiWidget; compact?: boolean }) {
  const entry = WIDGETS[widget];
  if (!entry) return null;
  const { Component, design } = entry;
  if (compact && design)
    return (
      <Scaled width={design}>
        <Component />
      </Scaled>
    );
  return <Component />;
}
