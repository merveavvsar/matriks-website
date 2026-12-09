"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type YearOption = { value: string; label: string };

/**
 * Yıl süzgeci (Figma "Kurumsal/Açılır liste — hap" 6374:1869, Matriks Blog başlığının sağı 6442:36243). Kapalı: 44px
 * hap, 1px Primary Border, 18px sol / 14px sağ boşluk, 14/19 Medium soluk yazı (Text Dimmed) ve 10px yanında 16px
 * chevron. Bir yıl seçiliyken ters zemin. Açık: butonun 8px altında, sağa hizalı panel (14px köşe, Secondary Border,
 * gölge, 6px iç boşluk); seçenek 10px köşe, etkin satır Background Secondary, seçili satırda ana renkte onay. Klavye:
 * oklar, Home/End, Enter/Boşluk, Esc
 */
export function YearSelect({
  options,
  value,
  onChange,
  className,
}: {
  /** İlk seçenek "tümü" (boş değer) */
  options: YearOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const openList = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const choose = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") setActive((i) => Math.min(options.length - 1, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(options.length - 1);
    else if (e.key === "Enter" || e.key === " ") choose(active);
    else if (e.key === "Tab") setOpen(false);
    else return;
    e.preventDefault();
  };

  const isFiltered = value !== options[0]?.value;

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`Yıl: ${selected.label}`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openList();
          }
        }}
        className={cn(
          "flex h-11 cursor-pointer items-center gap-2.5 rounded-full border pr-3.5 pl-[18px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap transition-colors",
          isFiltered
            ? "border-transparent bg-background-inverse text-foreground-inverted"
            : "border-primary-border text-foreground-dimmed hover:text-foreground"
        )}
      >
        {selected.label}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label="Yıl"
          aria-activedescendant={`${listId}-${active}`}
          onKeyDown={onKeyDown}
          data-lenis-prevent
          className="absolute top-[calc(100%+8px)] right-0 z-20 max-h-80 min-w-full origin-top-right animate-[year-select-in_.22s_cubic-bezier(.16,1,.3,1)] overflow-y-auto rounded-[14px] border border-secondary-border bg-background p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] outline-none"
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={o.value === value}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-4 rounded-[10px] px-2.5 py-2 text-sm leading-[19px] tracking-[-0.14px] whitespace-nowrap text-foreground",
                i === active && "bg-background-secondary"
              )}
            >
              {o.label}
              {o.value === value && <Check aria-hidden="true" strokeWidth={2} className="size-4 text-primary" />}
            </li>
          ))}
        </ul>
      )}
      {/* Açılış: opacity 0→1, y −6→0, scale .98→1 (Figma bileşen açıklaması) */}
      <style>{`@keyframes year-select-in{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
