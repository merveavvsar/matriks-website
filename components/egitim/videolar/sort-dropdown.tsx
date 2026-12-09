"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Sıralama açılır listesi (Figma "Kurumsal/Açılır liste — hap" 6544:940 / bileşen 6374:1869). Kapalı: 44px hap, 1px
 * Primary Border, 18px sol / 14px sağ boşluk, seçili değer (14/19 Medium, soluk) ve 10px yanında 16px ok. Açık: 8px
 * altında sağa hizalı panel (14px köşe, Secondary Border, 6px iç boşluk, yumuşak gölge); seçenek 10px köşe, etkin satır
 * Background Secondary, seçili satırda Primary onay. Açılış opaklık + 6px kayma + .98 ölçek (.22s); ok 180° döner.
 * Klavye: oklar, Home/End, Enter/Boşluk, Esc.
 */
export function SortDropdown<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const choose = (i: number) => {
    onChange(options[i]);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        setActive(Math.max(0, options.indexOf(value)));
        setOpen(true);
        e.preventDefault();
      }
      return;
    }
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") setActive((i) => Math.min(options.length - 1, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(options.length - 1);
    else if (e.key === "Enter" || e.key === " ") choose(active);
    else if (e.key === "Tab") return setOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${value}`}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => {
          setActive(Math.max(0, options.indexOf(value)));
          setOpen((o) => !o);
        }}
        onKeyDown={onKeyDown}
        className="flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-primary-border pr-3.5 pl-[18px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap text-foreground-dimmed transition-colors hover:text-foreground"
      >
        {value}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <ul
        id={listId}
        role="listbox"
        aria-label={label}
        className={cn(
          "absolute top-[calc(100%+8px)] right-0 z-20 min-w-40 origin-top-right rounded-[14px] border border-secondary-border bg-background p-1.5 shadow-[0_12px_32px_rgba(10,10,10,0.08)] transition-[opacity,translate,scale] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1.5 scale-[0.98] opacity-0"
        )}
      >
        {options.map((o, i) => (
          <li
            key={o}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={o === value}
            onMouseEnter={() => setActive(i)}
            onClick={() => choose(i)}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground",
              i === active && "bg-background-secondary"
            )}
          >
            {o}
            {o === value && <Check aria-hidden="true" strokeWidth={2} className="size-4 text-primary" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
