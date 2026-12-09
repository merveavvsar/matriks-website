"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { EpisodeMeta } from "@/components/egitim/videolar/video-ui";
import { getProduct, videoPath, type EduVideo } from "@/lib/videolar";
import { cn } from "@/lib/utils";

const normalize = (s: string) => s.toLocaleLowerCase("tr-TR");

/**
 * Video arama (Figma "Haber ara" 6544:941; Matriks Haber'deki haber aramasıyla aynı görünüm ve davranış): 44px, 1px
 * çerçeveli daire, 18px ikon; tıklayınca 8px altında sağa hizalı panel (400px, 14px köşe). Başlıkta, özette ya da ürün
 * adında arar; boşken en yeni 8 video. Ok tuşlarıyla gezinilir, Enter videoyu açar, Esc kapatır.
 */
export function VideoSearch({ items, className }: { items: EduVideo[]; className?: string }) {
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
    return items.filter((v) =>
      [v.title, v.summary, getProduct(v.product).label, `bölüm ${v.episode}`].some((s) => normalize(s).includes(q))
    );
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
    else if (e.key === "Enter" && results[active]) router.push(videoPath(results[active]));
    else return;
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-label="Video ara"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
        className="grid size-11 cursor-pointer place-items-center rounded-full border border-primary-border text-foreground transition-colors hover:bg-background-muted"
      >
        {open ? <X className="size-[18px]" strokeWidth={1.75} /> : <Search className="size-[18px]" strokeWidth={1.75} />}
      </button>

      {open && (
        <div className="absolute top-[calc(100%+8px)] right-0 z-20 w-[min(400px,calc(100vw-32px))] overflow-hidden rounded-[14px] border border-secondary-border bg-background">
          <label className="flex h-12 items-center gap-3 border-b border-secondary-border px-4">
            <Search className="size-4 shrink-0 text-foreground-muted" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-label="Video ara"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
              placeholder="Video ara"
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
              {results.map((v, i) => (
                <li key={videoPath(v)} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                  <a
                    href={videoPath(v)}
                    onMouseEnter={() => setActive(i)}
                    className={cn("flex flex-col gap-1.5 rounded-[10px] px-2.5 py-2.5", i === active && "bg-background-secondary")}
                  >
                    <span className="line-clamp-2 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground">
                      {v.title}
                    </span>
                    <EpisodeMeta v={v} />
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
