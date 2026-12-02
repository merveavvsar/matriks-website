"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowLeftRight, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Currency = { code: string; label: string; symbol: string };

// TL karşılıkları sayfadan gelir (Piyasa özeti'ndeki Dolar/TL ve Euro/TL; 15 dk gecikmeli, geçici değerler)
const CURRENCIES: Currency[] = [
  { code: "TRY", label: "Türk lirası", symbol: "₺" },
  { code: "USD", label: "Amerikan doları", symbol: "$" },
  { code: "EUR", label: "Euro", symbol: "€" },
];

const fmt = (v: number, digits = 2) =>
  new Intl.NumberFormat("tr-TR", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);

/** "1.234,5" gibi Türkçe yazımı sayıya çevirir */
const parseAmount = (s: string) => {
  const n = Number(s.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

/** Para birimi seçici: yerel select (kod gösterir, ad erişilebilir isimde), sağda aşağı ok */
function CurrencySelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <span className="relative mt-1.5 block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full min-w-0 cursor-pointer appearance-none rounded-[12px] border border-secondary-border bg-background pr-9 pl-3 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground outline-none focus-visible:border-foreground-muted"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code} aria-label={c.label}>
            {c.code}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        strokeWidth={1.75}
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-foreground-secondary"
      />
    </span>
  );
}

/** Figma "arrow-refresh-05" (18px, 1.5px çizgi; rengi yazıdan) */
function RefreshIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" fill="none" className="size-[18px] shrink-0">
      <path
        d="M9 15.5207C5.27208 15.5207 2.25 12.6013 2.25 8.99996C2.25 6.72342 3.45765 4.71936 5.28783 3.55301M10.0226 2.55359C13.2653 3.02967 15.75 5.7345 15.75 8.99996C15.75 11.3491 14.4641 13.4081 12.5352 14.5559M9.84413 4.20815L8.05427 2.47909L9.84413 0.750019V4.20815ZM8.05355 13.7919L9.84342 15.521L8.05355 17.25L8.05355 13.7919Z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Döviz çevirici (kullanıcı isteği; Figma'da yok): Piyasalar başlığında arama butonunun solunda 44px'lik çerçeveli hap
 * buton (Figma 5894:19829: 22px yan boşluk, 14/19 Medium, 6px solunda 18px arrow-refresh-05 ikonu). Tıklayınca butonun 8px altında, sağa hizalı panel (340px, 16px köşe, 1px
 * çerçeve): tutar, kaynak ve hedef para birimi (aralarında yer değiştir butonu), sonuç (24/30 SemiBold) ve kur satırı
 * (13/16 Geist Mono, soluk). Dışarı tıklayınca ya da Esc ile kapanır. Not: kapsayıcı `relative` olmalı (panel onun sağ
 * kenarına hizalanır).
 */
export function CurrencyConverter({ rates, className }: { rates: Record<string, number>; className?: string }) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("TRY");
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelId = useId();

  // Her birimin TL karşılığı (TRY = 1)
  const tl = useMemo(() => ({ TRY: 1, ...rates }) as Record<string, number>, [rates]);
  const rate = tl[from] / tl[to];
  const result = parseAmount(amount) * rate;
  const target = CURRENCIES.find((c) => c.code === to)!;

  useEffect(() => {
    if (!open) return;
    inputRef.current?.select();
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    // Panel en yakın konumlandırılmış ataya göre sağa hizalanır (sayfada buton grubu: arama butonunun sağ kenarı)
    <div ref={rootRef} className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-primary-border px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap text-foreground transition-colors hover:bg-background",
          // Soluk zeminli Piyasalar sayfasında: hover / açıkken beyaz
          open && "bg-background"
        )}
      >
        <RefreshIcon />
        Döviz çevirici
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Döviz çevirici"
          className="absolute top-[calc(100%+8px)] right-0 z-20 w-[min(340px,calc(100vw-32px))] rounded-[16px] border border-secondary-border bg-background p-5"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">
              Döviz çevirici
            </h2>
            <button
              type="button"
              aria-label="Kapat"
              onClick={() => setOpen(false)}
              className="-mr-2 grid size-8 cursor-pointer place-items-center rounded-full text-foreground-secondary transition-colors hover:bg-background-muted hover:text-foreground"
            >
              <X aria-hidden="true" strokeWidth={1.75} className="size-4" />
            </button>
          </div>

          <label className="mt-5 block">
            <span className="text-xs leading-4 tracking-[-0.12px] text-foreground-muted">Tutar</span>
            <input
              ref={inputRef}
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-[12px] border border-secondary-border bg-background px-3 text-[15px] leading-5 font-medium tracking-[-0.15px] text-foreground tabular-nums outline-none focus-visible:border-foreground-muted"
            />
          </label>

          <div className="mt-3 flex items-end gap-2">
            <label className="min-w-0 flex-1">
              <span className="text-xs leading-4 tracking-[-0.12px] text-foreground-muted">Çevrilecek</span>
              <CurrencySelect value={from} onChange={setFrom} />
            </label>
            <button
              type="button"
              aria-label="Para birimlerini değiştir"
              onClick={() => {
                setFrom(to);
                setTo(from);
              }}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-secondary-border text-foreground-secondary transition-colors hover:bg-background-muted hover:text-foreground"
            >
              <ArrowLeftRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
            </button>
            <label className="min-w-0 flex-1">
              <span className="text-xs leading-4 tracking-[-0.12px] text-foreground-muted">Hedef</span>
              <CurrencySelect value={to} onChange={setTo} />
            </label>
          </div>

          <div className="mt-5 rounded-[12px] bg-background-muted p-4">
            <p
              aria-live="polite"
              className="text-2xl leading-[30px] font-semibold tracking-[-0.5px] text-foreground tabular-nums"
            >
              {target.symbol}
              {fmt(result)}
            </p>
            <p className="mt-1 font-mono text-[13px] leading-4 text-foreground-muted tabular-nums">
              1 {from} = {fmt(rate, 4)} {to}
            </p>
          </div>
          <p className="mt-3 text-xs leading-4 tracking-[-0.12px] text-foreground-muted">
            Kurlar 15 dakika gecikmelidir.
          </p>
        </div>
      )}
    </div>
  );
}
