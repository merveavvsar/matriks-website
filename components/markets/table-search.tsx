"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

/**
 * Tablo arama (sembol detayındaki "Tabs 4 search" düzeninin sağı; Canlı Borsa, Hisseler, Sektörler, Fonlar): 44px
 * çerçeveli daire; tıklanınca aynı yükseklikte hap arama kutusuna açılır (yalnızca bu tabloda süzer). Esc ya da X
 * kapatır ve aramayı temizler.
 */
export function TableSearch({
  query,
  onQueryChange,
  placeholder,
}: {
  query: string;
  onQueryChange: (q: string) => void;
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    onQueryChange("");
  };

  return open ? (
    <label className="flex h-11 w-[min(280px,100%)] shrink-0 items-center gap-2 rounded-full border border-primary-border bg-background pr-1.5 pl-4 focus-within:border-foreground-muted">
      <Search aria-hidden="true" strokeWidth={1.75} className="size-[18px] shrink-0 text-foreground-muted" />
      <span className="sr-only">Tabloda ara</span>
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && close()}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent text-sm leading-[19px] tracking-[-0.14px] text-foreground outline-none placeholder:text-foreground-muted [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="button"
        aria-label="Aramayı kapat"
        onClick={close}
        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-foreground-secondary transition-colors hover:bg-background-muted hover:text-foreground"
      >
        <X aria-hidden="true" strokeWidth={1.75} className="size-4" />
      </button>
    </label>
  ) : (
    <button
      type="button"
      aria-label="Tabloda ara"
      onClick={() => setOpen(true)}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-primary-border text-foreground transition-colors hover:bg-background"
    >
      <Search aria-hidden="true" strokeWidth={1.75} className="size-[18px]" />
    </button>
  );
}

/** Türkçe küçük harfe çevirip içerir mi (arama süzgeci) */
export const matchesQuery = (q: string, ...fields: string[]) => {
  const n = q.trim().toLocaleLowerCase("tr-TR");
  return !n || fields.some((f) => f.toLocaleLowerCase("tr-TR").includes(n));
};
