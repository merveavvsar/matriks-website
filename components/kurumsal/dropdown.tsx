"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// Açılır liste: tarayıcının kendi seçim menüsü (işletim sisteminin gri listesi) yerine sitenin panel dilinde.
// Panel, Haberler ve Piyasalar'daki arama listeleriyle aynı (components/news/news-search.tsx): 1px Secondary Border
// çerçeve, Background zemin, 14px köşe, 6px iç boşluk; seçenekler 10px köşeli, üzerine gelince Background Secondary.
// Seçili seçeneğin sağında Primary onay işareti. Açılırken hafifçe aşağı kayarak belirir.
// İki görünüm: "field" (form alanı; iletişim formundaki alanlarla aynı) ve "pill" (Basında biz süzgecindeki haplarla aynı;
// bir değer seçiliyken ters zemin).
// Klavye: ok tuşları, Home/End, Enter/Boşluk (seç), Esc (kapat); harfle yazınca o harfle başlayan seçeneğe gider.
// Formda zorunluysa görünmez bir alan tarayıcının "lütfen doldurun" uyarısını listenin üstünde gösterir

export type DropdownOption = { value: string; label: string };

export function Dropdown({
  label,
  placeholder,
  options,
  value,
  onChange,
  name,
  required,
  variant = "field",
  align = "left",
  className,
}: {
  /** Ekran okuyucu adı */
  label: string;
  /** Seçim yokken görünen metin (yoksa label) */
  placeholder?: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  /** Form gönderiminde kullanılacak alan adı */
  name?: string;
  required?: boolean;
  /** "pill" görünümünde boş değer ("Tüm yıllar" gibi) seçili sayılmaz, hap ters zemine geçmez */
  variant?: "field" | "pill";
  align?: "left" | "right";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const id = useId();
  const listId = `${id}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;
  const filled = variant === "pill" ? !!value : !!selected;

  // Dışarı tıklayınca kapanır
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Etkin seçenek görünür kalsın
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    setActive(Math.max(0, selectedIndex));
    setOpen(true);
  };
  const choose = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    const last = options.length - 1;
    if (e.key === "ArrowDown") setActive((i) => Math.min(last, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter" || e.key === " ") choose(active);
    else if (e.key === "Escape") setOpen(false);
    else if (e.key === "Tab") return setOpen(false);
    else if (e.key.length === 1) {
      const key = e.key.toLocaleLowerCase("tr");
      const from = options.findIndex((o, i) => i > active && o.label.toLocaleLowerCase("tr").startsWith(key));
      const next = from >= 0 ? from : options.findIndex((o) => o.label.toLocaleLowerCase("tr").startsWith(key));
      if (next >= 0) setActive(next);
      else return;
    } else return;
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className={cn("relative", variant === "pill" ? "inline-flex w-fit" : "w-full", className)}>
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          "flex cursor-pointer items-center text-left text-sm leading-[19px] tracking-[-0.14px] outline-none",
          variant === "field" &&
            "h-11 w-full rounded-[10px] bg-background pr-11 pl-3 focus-visible:ring-2 focus-visible:ring-primary/40",
          variant === "field" && (filled ? "text-foreground" : "text-foreground-secondary"),
          variant === "pill" &&
            "h-[35px] rounded-full border pr-10 pl-[18px] font-medium whitespace-nowrap transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary",
          variant === "pill" &&
            (filled
              ? "border-transparent bg-background-inverse text-foreground-inverted"
              : "border-primary-border text-foreground-dimmed hover:text-foreground-secondary"),
        )}
      >
        <span className="truncate">{selected?.label ?? placeholder ?? label}</span>
      </button>
      <ChevronDown
        aria-hidden="true"
        strokeWidth={variant === "field" ? 1.67 : 1.75}
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 transition-transform duration-300",
          open && "rotate-180",
          variant === "field" ? "right-3 size-5 text-foreground" : "right-3.5 size-4",
          variant === "pill" && (filled ? "text-foreground-inverted" : "text-foreground-dimmed"),
        )}
      />

      {/* Zorunlu alan için tarayıcı doğrulaması (görünmez, odaklanınca listeye geçer) */}
      {name && (
        <input
          tabIndex={-1}
          aria-hidden="true"
          name={name}
          value={value}
          required={required}
          onChange={() => {}}
          onFocus={() => buttonRef.current?.focus()}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0"
        />
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "absolute top-[calc(100%+8px)] z-30 min-w-full overflow-hidden rounded-[14px] border border-secondary-border bg-background text-foreground shadow-[0_16px_40px_-16px_color-mix(in_srgb,var(--color-grey-1100)_28%,transparent)]",
              align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left",
            )}
          >
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label={label}
              className="max-h-[320px] overflow-y-auto p-1.5"
              data-lenis-prevent
            >
              {options.map((o, i) => {
                const isSelected = o.value === value;
                return (
                  <li
                    key={o.value}
                    id={`${listId}-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={isSelected}
                    onPointerEnter={() => setActive(i)}
                    onClick={() => choose(i)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-6 rounded-[10px] px-2.5 py-2.5 text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap transition-colors",
                      i === active && "bg-background-secondary",
                      isSelected ? "text-foreground" : "text-foreground-secondary",
                    )}
                  >
                    {o.label}
                    <Check
                      aria-hidden="true"
                      strokeWidth={2}
                      className={cn("size-4 shrink-0 text-primary", !isSelected && "invisible")}
                    />
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
