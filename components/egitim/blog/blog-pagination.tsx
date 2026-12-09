"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Gösterilecek sayfa numaraları: ilk 5 / son 5 / ortada komşular; aralar "…" (Figma "Blog/Sayfalama" varyantları) */
function pageItems(page: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "gap", total];
  if (page >= total - 3) return [1, "gap", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "gap", page - 1, page, page + 1, "gap", total];
}

const circleClass =
  "grid size-9 shrink-0 place-items-center rounded-full font-mono text-[13px] leading-4 tabular-nums transition-colors";
const arrowClass = cn(
  circleClass,
  "cursor-pointer border border-secondary-border text-foreground hover:bg-background-muted disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
);

/**
 * Blog sayfalaması (Figma "Blog/Sayfalama" 6458:957): 36px daireler; solda ilk sayfa / önceki, sağda sonraki / son
 * sayfa okları (16px ikon; uçtayken %40 saydam), ortada sayfa numaraları (13/16 Geist Mono, ikincil renk, 1px
 * Secondary Border); seçili sayfa koyu dolgulu (Grey 1000) beyaz yazı. Gruplar arası 16px, öğeler arası 8px
 */
export function BlogPagination({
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
  const first = page <= 1;
  const last = page >= total;
  return (
    <nav aria-label="Sayfalama" className={cn("flex items-center justify-center gap-2 sm:gap-4", className)}>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="İlk sayfa" disabled={first} onClick={() => onChange(1)} className={cn(arrowClass, "max-sm:hidden")}>
          <ChevronsLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </button>
        <button type="button" aria-label="Önceki sayfa" disabled={first} onClick={() => onChange(page - 1)} className={arrowClass}>
          <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </button>
      </div>
      <ol className="flex items-center gap-1 sm:gap-2">
        {pageItems(page, total).map((p, i) =>
          p === "gap" ? (
            <li key={`gap-${i}`} aria-hidden="true" className={cn(circleClass, "text-foreground-secondary")}>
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
                  circleClass,
                  "cursor-pointer",
                  p === page
                    ? "bg-grey-1000 text-white"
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
        <button type="button" aria-label="Sonraki sayfa" disabled={last} onClick={() => onChange(page + 1)} className={arrowClass}>
          <ChevronRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </button>
        <button type="button" aria-label="Son sayfa" disabled={last} onClick={() => onChange(total)} className={cn(arrowClass, "max-sm:hidden")}>
          <ChevronsRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </button>
      </div>
    </nav>
  );
}
