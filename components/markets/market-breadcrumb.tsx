import { Fragment } from "react";
import { House } from "lucide-react";
import { StockSearch } from "@/components/markets/stock-search";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

/** Dolu ev ikonu (Figma "home-05", sembol detayı kırıntı menüsü) */
function HomeFilled({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      stroke="currentColor"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16.9844 9.0625L15.625 7.70406V4.375C15.625 3.85938 15.2031 3.4375 14.6875 3.4375H13.75C13.2344 3.4375 12.8125 3.85938 12.8125 4.375V4.89344L10.9375 3.02031C10.6816 2.77844 10.4472 2.5 10 2.5C9.55281 2.5 9.31844 2.77844 9.0625 3.02031L3.01562 9.0625C2.72313 9.36719 2.5 9.58938 2.5 10C2.5 10.5278 2.905 10.9375 3.4375 10.9375H4.375V16.5625C4.375 17.0781 4.79688 17.5 5.3125 17.5H7.1875C7.70527 17.5 8.125 17.0803 8.125 16.5625V12.8125C8.125 12.2969 8.54688 11.875 9.0625 11.875H10.9375C11.4531 11.875 11.875 12.2969 11.875 12.8125V16.5625C11.875 17.0803 11.826 17.5 12.3438 17.5H14.6875C15.2031 17.5 15.625 17.0781 15.625 16.5625V10.9375H16.5625C17.095 10.9375 17.5 10.5278 17.5 10C17.5 9.58938 17.2769 9.36719 16.9844 9.0625Z" />
    </svg>
  );
}

// Piyasalar sayfaları için kırıntı menü (Figma "Breadcrumb + search", 5279:9610): 1px çerçeve (Secondary Border), 16px
// köşe, 16px iç boşluk. Solda 20px ev ikonu → ana sayfa, ardından "/" ile ayrılan adımlar (14/19, ikincil renk;
// aralarında 8px; sonuncusu bulunulan sayfa); sağda hisse arama.
// `plain` (sembol detayı, Figma "Breadcrumb" 5802:6824): çerçevesiz ve aramasız, sadece 20px yüksekliğinde satır
export function MarketBreadcrumb({ items, plain }: { items: Crumb[]; plain?: boolean }) {
  return (
    <nav
      aria-label="Konum"
      className={cn(
        "flex items-center justify-between gap-4 text-sm leading-[19px] tracking-[-0.14px]",
        plain ? "min-h-5" : "h-[54px] rounded-[16px] border border-secondary-border px-4"
      )}
    >
      <ol className="flex min-w-0 items-center gap-2 text-foreground-secondary">
        <li>
          <a
            href="/"
            aria-label="Ana sayfa"
            className={cn("flex transition-opacity hover:opacity-70", plain ? "text-foreground-secondary" : "text-foreground")}
          >
            {plain ? (
              <HomeFilled className="size-5" />
            ) : (
              <House aria-hidden="true" strokeWidth={1.75} className="size-5" />
            )}
          </a>
        </li>
        {items.map((item, i) => {
          const current = i === items.length - 1;
          return (
            <Fragment key={item.label}>
              <li aria-hidden="true">/</li>
              <li className={current ? "truncate" : undefined} aria-current={current ? "page" : undefined}>
                {item.href && !current ? (
                  <a href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </a>
                ) : (
                  item.label
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
      {!plain && <StockSearch className="-mr-2" />}
    </nav>
  );
}
