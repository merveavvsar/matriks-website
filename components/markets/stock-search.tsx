"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { stockPath } from "@/lib/market-lists";
import { stocks } from "@/lib/stock-data";
import { cn } from "@/lib/utils";

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const normalize = (s: string) => s.toLocaleLowerCase("tr-TR");

// Hisse arama: kırıntı menünün sağındaki ikon; tıklayınca menünün 8px altında, sağ kenarına hizalı panel açılır.
// Sembol veya ada göre filtreler; ok tuşlarıyla gezinilir, Enter ile hissenin sayfasına gidilir, Esc kapatır.
// `outlined` (sembol detayı sekmelerinin sağı, Figma 5802:6837): 44px, 1px çerçeveli (Primary Border) daire, 18px ikon;
// panel butonun 8px altında, sağ kenarına hizalı
export function StockSearch({ className, outlined }: { className?: string; outlined?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return stocks;
    return stocks.filter((s) => normalize(s.symbol).includes(q) || normalize(s.name).includes(q));
  }, [query]);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") setActive((i) => Math.min(results.length - 1, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Enter" && results[active]) router.push(stockPath(results[active].slug));
    else return;
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-label="Hisse ara"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
        className={cn(
          "grid cursor-pointer place-items-center rounded-full text-foreground transition-colors",
          // outlined: soluk zeminli Piyasalar sayfalarında; hover'da beyaz
          outlined ? "size-11 border border-primary-border hover:bg-background" : "size-9 hover:bg-background-muted"
        )}
      >
        {open ? (
          <X className={outlined ? "size-[18px]" : "size-5"} strokeWidth={1.75} />
        ) : (
          <Search className={outlined ? "size-[18px]" : "size-5"} strokeWidth={1.75} />
        )}
      </button>

      {open && (
        <div
          className={cn(
            "absolute z-20 w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-[14px] border border-secondary-border bg-background",
            outlined ? "top-[calc(100%+8px)] right-0" : "top-[calc(100%+18px)] right-[-9px]"
          )}
        >
          <label className="flex h-12 items-center gap-3 border-b border-secondary-border px-4">
            <Search className="size-4 shrink-0 text-foreground-muted" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-label="Hisse veya endeks ara"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={results[active] ? `${listId}-${results[active].slug}` : undefined}
              placeholder="Hisse veya endeks ara"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-foreground-muted [&::-webkit-search-cancel-button]:hidden"
            />
          </label>

          {results.length ? (
            <ul id={listId} role="listbox" className="max-h-[320px] overflow-y-auto p-1.5" data-lenis-prevent>
              {results.map((s, i) => {
                const up = s.change >= 0;
                return (
                  <li key={s.slug} id={`${listId}-${s.slug}`} role="option" aria-selected={i === active}>
                    <a
                      href={stockPath(s.slug)}
                      onMouseEnter={() => setActive(i)}
                      className={cn(
                        "flex items-center gap-3 rounded-[10px] px-2.5 py-2",
                        i === active && "bg-background-secondary"
                      )}
                    >
                      <span className="w-14 shrink-0 font-mono text-[13px] text-foreground">{s.symbol}</span>
                      <span className="min-w-0 flex-1 truncate text-sm text-foreground-secondary">{s.name}</span>
                      <span className={cn("text-[13px] tabular-nums", up ? "text-success" : "text-error")}>
                        %{up ? "+" : "−"}
                        {num2.format(Math.abs(s.change))}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-4 py-6 text-center text-sm text-foreground-muted">Sonuç bulunamadı.</p>
          )}
        </div>
      )}
    </div>
  );
}
