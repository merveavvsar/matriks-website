"use client";

// Kurumsal ürün kartlarının illüstrasyonları. Stil: beyaz, hafif gölgeli yüzen pencereler; gri tonlar,
// sadece canlı/doğrulandı gibi durumlarda yeşil vurgu; küçük teknik etiketler Geist Mono.
// Not: Rakamlar ve semboller temsilidir.

import * as React from "react";
import { Activity, ArrowDown, ArrowUp, Check, FileText, LineChart, Send, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const surface = "rounded-[14px] border border-secondary-border bg-white shadow-[0_16px_40px_-20px] shadow-grey-1100/20";
const chip = "rounded-[12px] border border-secondary-border bg-white shadow-[0_8px_24px_-14px] shadow-grey-1100/20";
const monoLabel = "font-mono text-[11px] tracking-[0.14em] text-foreground-muted uppercase";
const num = "font-mono tabular-nums";

const useReducedMotion = () => {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
};

/** Pencere başlığı: üç nokta, ortada başlık, sağda rozet */
function WindowBar({ title, badge }: { title: string; badge?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-secondary-border px-4 py-3">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-background-muted" />
        ))}
      </div>
      <span className="text-[12px] text-foreground-muted">{title}</span>
      <div className="flex justify-end">{badge}</div>
    </div>
  );
}

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-md bg-background-secondary px-2 py-0.5 text-[11px] text-foreground-muted">{children}</span>
);

const LiveBadge = ({ children = "Canlı" }: { children?: React.ReactNode }) => (
  <span className="flex items-center gap-1.5 rounded-md bg-success/10 px-2 py-0.5 text-[11px] text-success">
    <span className="size-1.5 rounded-full bg-success" />
    {children}
  </span>
);

const fmt = (n: number, digits = 2) =>
  n.toLocaleString("tr-TR", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/* 1. Veri ve İçerik Sağlayıcı Servisler — canlı veri akışı penceresi */
const FEED = [
  { s: "THYAO", p: 305.5, c: 1.24 },
  { s: "GARAN", p: 128.9, c: -0.62 },
  { s: "ASELS", p: 62.35, c: 2.11 },
  { s: "BIMAS", p: 512.0, c: 0.38 },
  { s: "EREGL", p: 47.82, c: -1.05 },
];

export function DataFeedDemo() {
  const reduced = useReducedMotion();
  const [rows, setRows] = React.useState(FEED);
  const [flash, setFlash] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      const i = Math.floor(Math.random() * FEED.length);
      const delta = (Math.random() - 0.45) * 0.4;
      setRows((r) => r.map((row, j) => (j === i ? { ...row, p: row.p * (1 + delta / 100), c: row.c + delta } : row)));
      setFlash(i);
    }, 1600);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div className={cn(surface, "-mb-6 overflow-hidden")}>
      <WindowBar title="Veri akışı" badge={<LiveBadge />} />
      <ul className="px-4 py-2">
        {rows.map((row, i) => (
          <li
            key={row.s}
            className={cn(
              "-mx-2 flex items-center justify-between rounded-md px-2 py-1.5 text-[13px] transition-colors duration-700",
              flash === i ? "bg-background-secondary" : "bg-transparent"
            )}
          >
            <span className="font-mono text-foreground">{row.s}</span>
            <span className="flex gap-4">
              <span className={cn(num, "text-foreground")}>{fmt(row.p)}</span>
              <span className={cn(num, "w-14 text-right", row.c >= 0 ? "text-success" : "text-foreground-muted")}>
                {row.c >= 0 ? "+" : ""}
                {fmt(row.c)}%
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 2. Ürün Geliştirme — yapılandırma dokümanı (alt kenardan taşar) */
export function ProductDevDemo() {
  return (
    <div className={cn(surface, "-mb-10 overflow-hidden")}>
      <WindowBar title="Proje planı" badge={<Badge>Taslak</Badge>} />
      <div className="space-y-3 px-5 pt-4 pb-8">
        <p className={monoLabel}>## İhtiyaç</p>
        <p className="text-[14px] leading-relaxed text-foreground">Kuruma özel emir ve raporlama ekranları.</p>
        <p className={monoLabel}>## Geliştirme</p>
        <p className="text-[14px] leading-relaxed text-foreground">
          Mevcut sistemlerle API üzerinden entegrasyon.
          <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-foreground-muted motion-reduce:animate-none" />
        </p>
        <p className={monoLabel}>## Yayın</p>
      </div>
    </div>
  );
}

/* 3. Algoritmik İşlem Platformları — sinyalden emre bağlantı akışı */
export function AlgoFlowDemo() {
  return (
    <div className="relative mx-auto mb-8 h-[190px] w-full max-w-[340px]">
      {/* Kesikli bağlantılar */}
      <svg viewBox="0 0 340 190" className="absolute inset-0 h-full w-full text-primary-border" fill="none">
        <path d="M44 95 C 90 95, 100 30, 140 28" stroke="currentColor" strokeDasharray="4 4" />
        <path d="M44 95 C 90 95, 100 160, 140 162" stroke="currentColor" strokeDasharray="4 4" />
        <path d="M44 95 H 300" stroke="currentColor" strokeDasharray="4 4" />
      </svg>
      <span className={cn(chip, "absolute top-[75px] left-0 grid size-10 place-items-center rounded-full bg-background-secondary")}>
        <Activity className="size-4 text-foreground-muted" />
      </span>
      <span className={cn(chip, "absolute top-2.5 left-[140px] flex items-center gap-2 px-3 py-2 font-mono text-[12px] text-foreground")}>
        <span className="size-1.5 rounded-full bg-primary-border" /> rsi_sinyali
      </span>
      {[
        { x: 120, icon: <LineChart className="size-4" /> },
        { x: 190, icon: <ShieldCheck className="size-4" /> },
        { x: 260, icon: <Send className="size-4" /> },
      ].map((n, i) => (
        <span
          key={i}
          className={cn(chip, "absolute top-[77px] grid size-9 place-items-center rounded-[10px] text-foreground")}
          style={{ left: n.x }}
        >
          {n.icon}
        </span>
      ))}
      <span className={cn(chip, "absolute top-[146px] left-[140px] flex items-center gap-2 px-3 py-2 font-mono text-[12px] text-foreground")}>
        <span className="size-1.5 rounded-full bg-primary-border" /> emir_gonder
      </span>
    </div>
  );
}

/* 4. İçerik Yönetim Sistemi (geniş) — içerik bırakma alanı + yayın kanalları */
export function CmsDemo() {
  const channels = [
    { k: "Web sitesi", on: true },
    { k: "Mobil uygulama", on: true },
    { k: "Terminal", on: false },
  ];
  return (
    <div className="mb-8 grid items-end gap-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="relative">
        <div className="rounded-[14px] border border-dashed border-primary-border px-5 pt-8 pb-6 text-center">
          <FileText className="mx-auto size-4 text-foreground-muted" />
          <p className="mt-2 text-[14px] text-foreground-secondary">İçerikleri sürükleyip bırakın</p>
          <p className={cn(monoLabel, "mt-1 text-[10px]")}>Haber · Analiz · Duyuru</p>
        </div>
        <span className={cn(chip, "absolute -top-4 right-2 flex rotate-6 items-center gap-2 px-3 py-2 text-[12px] text-foreground")}>
          <FileText className="size-3.5 text-foreground-muted" /> Acilis_Bulteni.pdf
        </span>
        <div className={cn(chip, "mt-3 px-4 py-3")}>
          <div className="flex justify-between text-[12px]">
            <span className="text-foreground">Haftalik_Analiz.docx</span>
            <span className={cn(num, "text-foreground-muted")}>72%</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-background-muted">
            <div className="h-full w-[72%] rounded-full bg-foreground-muted" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2">
        {channels.map((c) => (
          <div key={c.k} className={cn(chip, "flex items-center justify-between px-4 py-3")}>
            <span className="text-[13px] text-foreground">{c.k}</span>
            {c.on ? (
              <span className="flex items-center gap-1 text-[11px] text-success">
                <Check className="size-3.5" /> Yayında
              </span>
            ) : (
              <span className="text-[11px] text-foreground-muted">Planlandı</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 5. OMS Ürünleri — emir defteri penceresi + yeni gelen emir etiketi */
export function OmsDemo() {
  const orders = [
    { s: "THYAO", side: "AL", q: "1.000", p: "305,50", status: "done" },
    { s: "ASELS", side: "AL", q: "750", p: "62,35", status: "partial", fill: 60 },
    { s: "EREGL", side: "SAT", q: "4.000", p: "47,82", status: "sent" },
  ] as const;
  return (
    <div className="relative -mb-8">
      <span className={cn(chip, "absolute -top-5 left-8 z-10 flex -rotate-[3deg] items-center gap-2 px-3 py-2 text-[12px] text-foreground")}>
        <span className="size-1.5 rounded-full bg-success" />
        Yeni emir · <span className="font-mono">GARAN SAT 2.500</span>
      </span>
      <div className={cn(surface, "overflow-hidden")}>
        <WindowBar title="Emir defteri" badge={<Badge>Bugün · 24</Badge>} />
        <ul className="divide-y divide-secondary-border px-4 pb-6">
          {orders.map((o) => (
            <li key={o.s} className="flex items-center gap-3 py-2.5 text-[13px]">
              <span
                className={cn(
                  "w-9 rounded-md py-0.5 text-center font-mono text-[10px]",
                  o.side === "AL" ? "bg-foreground text-background" : "bg-background-muted text-foreground"
                )}
              >
                {o.side}
              </span>
              <span className="w-14 font-mono text-foreground">{o.s}</span>
              <span className={cn(num, "flex-1 text-foreground-muted")}>
                {o.q} @ {o.p}
              </span>
              {o.status === "done" && (
                <span className="flex items-center gap-1 text-[11px] text-success">
                  <Check className="size-3.5" /> Gerçekleşti
                </span>
              )}
              {o.status === "partial" && (
                <span className="flex items-center gap-2 text-[11px] text-foreground-muted">
                  <span className="h-1 w-10 overflow-hidden rounded-full bg-background-muted">
                    <span className="block h-full rounded-full bg-foreground-muted" style={{ width: `${o.fill}%` }} />
                  </span>
                  Kısmi
                </span>
              )}
              {o.status === "sent" && (
                <span className="flex items-center gap-1.5 text-[11px] text-foreground-muted">
                  <span className="size-1.5 rounded-full bg-primary-border" /> İletildi
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* 6. Mobil SDK — kod penceresi + eğik platform etiketi */
export function MobileSdkDemo() {
  return (
    <div className="relative -mb-6">
      <span className={cn(chip, "absolute -top-5 left-6 z-10 flex -rotate-[4deg] items-center gap-2 px-3 py-2 text-[12px] text-foreground")}>
        iOS · Android
      </span>
      <div className={cn(surface, "overflow-hidden")}>
        <WindowBar title="App.tsx" badge={<Badge>SDK</Badge>} />
        <div className="space-y-1 px-5 pt-4 pb-10 font-mono text-[12px] leading-6 text-foreground-secondary">
          <p>
            <span className="text-foreground-muted">import</span> {"{ "}
            <span className="text-foreground">MatriksChart</span>
            {" }"}
          </p>
          <p>
            <span className="text-foreground-muted">from</span> &quot;matriks-mobile-sdk&quot;
          </p>
          <p className="pt-2">
            {"<"}
            <span className="text-foreground">MatriksChart</span> symbol=&quot;THYAO&quot; {"/>"}
          </p>
        </div>
      </div>
    </div>
  );
}

/* 7. Veri Hesaplama ve Yayınlama Hizmetleri — istek / sonuç baloncukları */
export function CalculationDemo() {
  return (
    <div className="mb-8 flex flex-col gap-3">
      <div className="ml-auto max-w-[85%] rounded-[14px] bg-background-muted px-4 py-3 text-[13px] leading-relaxed text-foreground">
        Özel endeksi her 5 saniyede hesapla ve yayınla.
      </div>
      <div className="max-w-[85%] rounded-[14px] border border-success/20 bg-success/10 px-4 py-3 text-[13px] leading-relaxed text-foreground">
        Hesaplandı: <span className={num}>1.284,56</span> — tüm kanallarda yayında.
      </div>
      <span className="mx-auto mt-1 flex items-center gap-1.5 rounded-full border border-success/30 bg-white px-3 py-1 text-[11px] text-success">
        <ShieldCheck className="size-3.5" /> Doğrulandı
      </span>
    </div>
  );
}

/* 8. FX Trader — tek parite kartı, al/sat butonları */
export function FxTraderDemo() {
  return (
    <div className={cn(chip, "mb-10 flex items-center justify-between rounded-[14px] px-5 py-4")}>
      <div>
        <p className="text-[14px] text-foreground">USD/TRY</p>
        <p className={cn(num, "mt-0.5 text-[12px] text-foreground-muted")}>34,2150 / 34,2310</p>
      </div>
      <div className="flex gap-2">
        <span className="grid size-10 place-items-center rounded-full bg-background-secondary text-foreground-muted" title="Sat">
          <ArrowDown className="size-4" />
        </span>
        <span className="grid size-10 place-items-center rounded-full bg-success text-white" title="Al">
          <ArrowUp className="size-4" />
        </span>
      </div>
    </div>
  );
}
