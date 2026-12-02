"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { NewsMeta } from "@/components/news/news-ui";
import { categoryLabel } from "@/lib/news";
import { cn } from "@/lib/utils";

export type NewsSearchItem = { title: string; category: string; time: string; href: string };

const normalize = (s: string) => s.toLocaleLowerCase("tr-TR");

/**
 * Haber arama (Matriks Haber başlığının sağı; kullanıcı isteği: hisse değil haber arar). Görünüm sembol detayındaki
 * StockSearch `outlined` ile aynı: 44px, 1px çerçeveli daire, 18px ikon; tıklayınca butonun 8px altında, sağa hizalı
 * panel (400px, 14px köşe). Başlıkta ya da kategoride arar; boşken son 8 haber. Satırda başlık (14/19 Medium, en çok 2
 * satır) ve altında renkli kategori · tarih · saat. Ok tuşlarıyla gezinilir, Enter haberin detayını açar, Esc kapatır.
 */
export function NewsSearch({ items, className }: { items: NewsSearchItem[]; className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return items.slice(0, 8);
    return items.filter((n) => normalize(n.title).includes(q) || normalize(categoryLabel(n.category)).includes(q));
  }, [items, query]);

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
    else if (e.key === "Enter" && results[active]) router.push(results[active].href);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-label="Haber ara"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
        className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary-border text-foreground transition-colors hover:bg-background-muted"
      >
        {open ? (
          <X className="size-[18px]" strokeWidth={1.75} />
        ) : (
          <Search className="size-[18px]" strokeWidth={1.75} />
        )}
      </button>

      {open && (
        <div className="absolute top-[calc(100%+8px)] right-0 z-20 w-[min(400px,calc(100vw-32px))] overflow-hidden rounded-[14px] border border-secondary-border bg-background">
          <label className="flex h-12 items-center gap-3 border-b border-secondary-border px-4">
            <Search className="size-4 shrink-0 text-foreground-muted" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-label="Haber ara"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
              placeholder="Haber ara"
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
            <ul id={listId} role="listbox" className="max-h-[360px] overflow-y-auto p-1.5" data-lenis-prevent>
              {results.map((n, i) => (
                <li key={n.href} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                  <a
                    href={n.href}
                    onMouseEnter={() => setActive(i)}
                    className={cn("flex flex-col gap-1.5 rounded-[10px] px-2.5 py-2.5", i === active && "bg-background-secondary")}
                  >
                    <span className="line-clamp-2 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground">
                      {n.title}
                    </span>
                    <NewsMeta category={n.category} time={n.time} />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-6 text-center text-sm text-foreground-muted">Sonuç bulunamadı.</p>
          )}
        </div>
      )}
    </div>
  );
}
