"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * İçindekiler (Figma "İçindekiler" 6449:673): beyaz zemin, 1px çerçeve, 24px köşe ve iç boşluk; "Bu yazıda" (16/25
 * SemiBold), 4px altında bölümler (9px dikey boşluk): 2 × 20px gösterge ve 12px yanında başlık (14/19). Okunan bölüm
 * ana renkte (gösterge + SemiBold yazı), diğerleri Secondary Border gösterge ve ikincil yazı. Okunan bölüm kaydırmayla
 * güncellenir (ekranın üst üçte birine giren son ara başlık)
 */
export function BlogToc({ items, className }: { items: { id: string; title: string }[]; className?: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight / 3;
      let current = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = it.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav
      aria-labelledby="bu-yazida"
      className={cn("flex flex-col gap-1 rounded-[24px] border border-secondary-border bg-background p-6", className)}
    >
      <h2 id="bu-yazida" className="text-base leading-[25px] font-semibold tracking-[-0.16px] text-foreground">
        Bu yazıda
      </h2>
      <ol>
        {items.map((it) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "location" : undefined}
                className="group flex items-center gap-3 py-[9px]"
              >
                <span
                  aria-hidden="true"
                  className={cn("h-5 w-0.5 shrink-0 rounded-[1px] transition-colors", on ? "bg-primary" : "bg-secondary-border")}
                />
                <span
                  className={cn(
                    "text-sm leading-[19px] tracking-[-0.14px] transition-colors",
                    on ? "font-semibold text-primary" : "text-foreground-secondary group-hover:text-foreground"
                  )}
                >
                  {it.title}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
