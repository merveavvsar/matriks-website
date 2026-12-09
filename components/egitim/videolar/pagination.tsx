"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Gösterilecek sayfalar: 7 ya da daha azsa hepsi; değilse ilk / son sayfa, açık sayfanın çevresi ve araya "…" (Figma:
 *  ilk sayfadayken 1 2 3 4 5 … 13) */
function pageItems(page: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "…", total];
  if (page >= total - 3) return [1, "…", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "…", page - 1, page, page + 1, "…", total];
}

const circle = "grid size-9 shrink-0 place-items-center rounded-full font-mono text-[13px] leading-4 tabular-nums";
const arrow = cn(
  circle,
  "cursor-pointer border border-secondary-border text-foreground transition-colors hover:bg-background-muted disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
);

/**
 * Sayfalama (Figma "Blog/Sayfalama" 6544:989): ortada; solda ilk sayfa ve önceki, sağda sonraki ve son sayfa okları
 * (36px, 1px Secondary Border; uçtayken %40 opak), aralarında 16px boşlukla sayfa numaraları (36px daire, 13/16 Geist
 * Mono; seçili Grey 1000 zemin beyaz yazı, diğerleri çerçeveli ve ikincil renk; aralarında 8px)
 */
export function Pagination({
  page,
  total,
  onChange,
  className,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
  className?: string;
}) {
  if (total <= 1) return null;
  return (
    <nav aria-label="Sayfalama" className={cn("flex items-center justify-center gap-2 sm:gap-4", className)}>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="İlk sayfa" disabled={page === 1} onClick={() => onChange(1)} className={cn(arrow, "max-sm:hidden")}>
          <ChevronsLeft aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </button>
        <button type="button" aria-label="Önceki sayfa" disabled={page === 1} onClick={() => onChange(page - 1)} className={arrow}>
          <ChevronLeft aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </button>
      </div>
      <ol className="flex items-center gap-1 sm:gap-2">
        {pageItems(page, total).map((p, i) =>
          p === "…" ? (
            <li key={`gap-${i}`} aria-hidden="true" className={cn(circle, "text-foreground-secondary")}>
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                aria-label={`Sayfa ${p}`}
                aria-current={p === page ? "page" : undefined}
                onClick={() => onChange(p)}
                className={cn(
                  circle,
                  "cursor-pointer transition-colors",
                  p === page
                    ? "bg-(--color-grey-1000) text-(--color-white)"
                    : "border border-secondary-border text-foreground-secondary hover:bg-background-muted"
                )}
              >
                {p}
              </button>
            </li>
          )
        )}
      </ol>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="Sonraki sayfa" disabled={page === total} onClick={() => onChange(page + 1)} className={arrow}>
          <ChevronRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </button>
        <button type="button" aria-label="Son sayfa" disabled={page === total} onClick={() => onChange(total)} className={cn(arrow, "max-sm:hidden")}>
          <ChevronsRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </button>
      </div>
    </nav>
  );
}
