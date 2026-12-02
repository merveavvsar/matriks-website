"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { marketCards, marketQuotes } from "@/lib/market";
import { cn } from "@/lib/utils";

type Row = { label: string; value: string; change: number };

const pct = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const price = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const quote = (symbol: string, label = symbol): Row => {
  const q = marketQuotes.find((m) => m.symbol === symbol);
  return { label, value: q?.value ?? "–", change: q?.change ?? 0 };
};
const stock = (symbol: string): Row => {
  const c = marketCards.find((m) => m.symbol === symbol);
  return { label: symbol, value: c ? price.format(c.price) : "–", change: c?.change ?? 0 };
};

// Şeritte sabit duran semboller (kaymaz; Figma 5892:7227 sırası). İçerik 1232px'lik alanda, aralarında 40px; ekran
// daraldıkça sondakiler gizlenir (görünmeye başladığı genişlik). Brent petrol ve EUR/USD açılır panelde
const BAR: (Row & { show?: string })[] = [
  quote("BIST 100"),
  quote("MTRKS"),
  { ...quote("Dolar/TL", "Dolar"), show: "hidden lg:flex" },
  { ...quote("Gram Altın", "Gram altın"), show: "hidden xl:flex" },
  { ...quote("Euro/TL", "Euro"), show: "hidden xl:flex" },
];

// Açılır paneldeki gruplar. TODO: veriler geçici (lib/market.ts); canlı veri servisine bağlanacak
const GROUPS: { label: string; rows: Row[] }[] = [
  { label: "Endeksler", rows: [quote("BIST 100"), quote("BIST 30")] },
  {
    label: "Döviz",
    rows: [quote("Dolar/TL", "Dolar/TL"), quote("Euro/TL", "Euro/TL"), quote("EUR/USD", "EUR/USD")],
  },
  {
    label: "Emtia",
    rows: [quote("Gram Altın", "Gram altın"), quote("Ons Altın", "Ons altın"), quote("Brent Petrol", "Brent petrol")],
  },
  { label: "Hisseler", rows: [quote("MTRKS"), stock("THYAO"), stock("ASELS"), stock("EREGL"), stock("GARAN")] },
];

// Değişim (Figma "rate"): 9px üçgen (düşüşte ters), 1px yanında "+%1,13"; 12/14 Geist Mono Medium; artışta yeşil,
// düşüşte kırmızı
function Change({ value }: { value: number }) {
  const up = value > 0;
  const down = value < 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-px font-mono text-xs leading-[14px] font-medium whitespace-nowrap tabular-nums",
        up && "text-success",
        down && "text-error",
        !up && !down && "text-foreground-muted"
      )}
    >
      <svg viewBox="0 0 9 9" aria-hidden="true" className={cn("size-[9px] fill-current", down && "rotate-180")}>
        <path d="M4.5 0 8.4 6.75H.6z" />
      </svg>
      <span className="sr-only">{up ? "yükseliş" : down ? "düşüş" : "değişim yok"}</span>
      {up ? "+" : down ? "-" : ""}%{pct.format(Math.abs(value))}
    </span>
  );
}

// Piyasa verileri şeridi (Figma "Piyasalar banner" 5892:7227): koyu bant (tam genişlik), üstte ve altta 10px, altında
// ince çizgi; içerik navbar gibi 1232px'lik alanda: solda "Piyasa verileri" (12/14 Geist Mono) ve 5px yanında 18px aşağı
// ok; sağda sabit semboller (aralarında 40px): ad (13/18 Inter Medium), 7px yanında değişim ve fiyat (12/14 Geist Mono,
// ikincil); kaymaz. Etikete tıklayınca tam genişlikte panel açılır (üstte 48px, altta 24px): 1232px'lik alanda solda
// çizgili 4 eşit sütun (Endeksler, Döviz, Emtia, Hisseler; yanlarda 10 / 32px, son sütunun sağında da çizgi): etiket
// (12/14 Geist Mono, ikincil), 24px altında satırlar (aralarında 6px: ad, 16px aralıkla değişim ve 65px'lik sağa yaslı
// fiyat), en altta sıra numarası (11/14, soluk); 24px altında not ve "Tüm piyasalar ›" linki. Arkada 6px bulanık koyu
// katman. Esc ve dışarı tıklama kapatır. Telefonda gizli
// collapsed: navbar kompakt / gizliyken şerit ekranın dışında; panel kapanır, klavye odağı almaz
export function MarketBar({ className, collapsed = false }: { className?: string; collapsed?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (collapsed) setOpen(false);
  }, [collapsed]);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      data-theme="default"
      role="region"
      aria-label="Piyasa verileri"
      inert={collapsed}
      className={cn("relative z-10 hidden text-foreground md:block", className)}
    >
      {/* Panel açıkken sayfanın üzerinde koyu katman; navbar menüleri gibi 6px bulanıklık (kullanıcı isteği). Tıklayınca
          kapanır */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 -z-10 bg-overlay backdrop-blur-[6px] transition-[opacity,visibility] duration-200 motion-reduce:transition-none",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      />

      <div className="border-b border-secondary-border bg-background">
        {/* İçerik navbar gibi 1232px'lik alanda */}
        <div className="mx-auto flex h-[calc(var(--ticker-height)-1px)] w-full max-w-[calc(1232px+2*var(--container-padding))] items-center justify-between gap-10 px-(--container-padding)">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-[5px] font-mono text-xs leading-[14px] text-foreground transition-colors hover:text-foreground-secondary"
          >
            Piyasa verileri
            <ChevronDown
              aria-hidden="true"
              strokeWidth={2}
              className={cn(
                "size-[18px] transition-transform duration-300 motion-reduce:transition-none",
                open && "rotate-180"
              )}
            />
          </button>

          {/* Veriler sağa yaslı, aralarında 40px */}
          <ul className="flex min-w-0 items-center justify-end gap-10 overflow-hidden">
            {BAR.map((row) => (
              <li key={row.label} className={cn("items-center gap-[7px] whitespace-nowrap", row.show ?? "flex")}>
                <span className="text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground">
                  {row.label}
                </span>
                <Change value={row.change} />
                <span className="font-mono text-xs leading-[14px] text-foreground-secondary tabular-nums">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Açılır panel (akordeon): şeridin altından açılır, navbar'ın ve sayfanın üzerine biner */}
      <div
        id={panelId}
        className={cn(
          "absolute inset-x-0 top-full grid border-b border-secondary-border bg-background transition-[grid-template-rows,opacity,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="mx-auto flex w-full max-w-[calc(1232px+2*var(--container-padding))] flex-col gap-6 px-(--container-padding) pt-12 pb-6">
            <div className="grid grid-cols-4">
              {GROUPS.map((group, i) => (
                <div
                  key={group.label}
                  className="flex min-w-0 flex-col gap-6 border-l border-secondary-border pr-8 pl-2.5 last:border-r"
                >
                  <p className="font-mono text-xs leading-[14px] text-foreground-secondary">{group.label}</p>
                  <ul className="flex flex-1 flex-col gap-1.5">
                    {group.rows.map((row) => (
                      <li key={row.label} className="flex items-center gap-4">
                        <span className="min-w-0 flex-1 truncate text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground">
                          {row.label}
                        </span>
                        <Change value={row.change} />
                        <span className="w-[65px] shrink-0 text-right font-mono text-xs leading-[14px] text-foreground-secondary tabular-nums">
                          {row.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-mono text-[11px] leading-[14px] text-foreground-muted">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] leading-[14px] text-foreground-muted">Veriler 15 dk gecikmelidir.</p>
              {/* Text Link: 14/19 Inter Regular, Primary (500-600), sağında 20px chevron */}
              <a
                href="/piyasalar"
                className="inline-flex items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary-strong transition-opacity hover:opacity-80"
              >
                Tüm piyasalar
                <ChevronRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
