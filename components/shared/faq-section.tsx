"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: string };

type FaqSectionProps = {
  id?: string;
  /** Gömülü görünümde (bare) kullanılmaz */
  title?: string;
  /** Başlığın sağındaki kısa metin; sonunda link */
  description?: string;
  link?: { label: string; href: string };
  items: FaqItem[];
  /** Yeni tasarım (Figma 5493:50354): başlık ve metin ortalı, 960px'lik ortalı liste, numarasız, sorular Medium */
  centered?: boolean;
  /** Ortalı görünümde başlık ile liste arası (masaüstü, px; varsayılan 60, IQx sayfası 80) */
  gap?: number;
  /** Ortalı görünümde liste genişliği (px; varsayılan 960, IQx sayfası 900) */
  listWidth?: number;
  /** Yalnızca soru listesi (başlık, metin ve bölüm boşlukları yok): bir sayfanın içine gömülür (Yatırımcı ilişkileri SSS).
   *  Ortalı görünümün satırları, tam genişlik */
  bare?: boolean;
  className?: string;
};

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

// Sık sorulan sorular (Figma "Section: SSK" 5420:41110): açık tema, üstte ve altta 200px. 1232px'lik alanda solda
// başlık (46/54 Inter Regular, -1px), sağda alt hizalı kısa metin (15/20, soluk) ve mavi link; 80px altında liste. Her
// soru: üstte sıra numarası (11/14 Geist Mono) ve yanında 1px çizgi (Secondary Border), 24px altında soldan 160px
// içeride soru (15/20, ikincil renk) ve sağda artı; altta 25px. Aynı anda tek soru açık; hepsi kapalı başlar.
// `centered` (Figma 5493:50354, ana sayfa): başlık SemiBold ortada, 20px altında ortalı metin; 60px altında 960px'lik
// ortalı liste, numara yok, sorular Medium ve soldan girintisiz. IQx sayfası (Figma 5639:70891) aynı görünümde 80px
// boşluk ve 900px liste (gap / listWidth). Figma 5907:27468 güncellemesi (ortalı görünüm): her soru üstte 1px kesikli
// çizgi (Primary Border) ve 25px dikey boşluklu. Zemin sayfaya göre: Piyasalar sayfalarında Background Muted
// (className), diğerlerinde Background Primary (varsayılan)
export function FaqSection({
  id,
  title,
  description,
  link,
  items,
  centered,
  gap = 60,
  listWidth = 960,
  bare,
  className,
}: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();
  // Gömülü görünüm ortalı görünümün satırlarını kullanır
  if (bare) centered = true;

  // Soru listesi: tam bölümde başlığın altında, gömülü görünümde (bare) tek başına
  const list = (
        <ul
          className={cn(centered && "mx-auto w-full", bare && className)}
          style={centered && !bare ? { maxWidth: listWidth } : undefined}
        >
          {items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-${i}`;
            return (
              <li
                key={item.question}
                className={centered ? "border-t border-dashed border-primary-border py-[25px]" : "pb-[25px]"}
              >
                {/* Sıra numarası ve çizgi (eski tasarım); ortalı görünümde üstteki kesikli çizgi li'nin kenarlığı */}
                {!centered && (
                  <div aria-hidden="true" className="flex items-center gap-2">
                    <span className="font-mono text-[11px] leading-[14px] text-foreground-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-secondary-border" />
                  </div>
                )}
                <h3 className={centered ? undefined : "mt-6"}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className={cn(
                      "flex w-full cursor-pointer justify-between gap-6 pr-3 text-left",
                      centered ? "items-center" : "items-start md:pl-40"
                    )}
                  >
                    <span
                      className={cn(
                        "text-[15px] leading-5 tracking-[-0.15px] text-foreground-secondary",
                        centered && "font-medium"
                      )}
                    >
                      {item.question}
                    </span>
                    {/* Artı: 12px'lik iki 1px çizgi; açılınca dikey çizgi döner, eksiye dönüşür */}
                    <span aria-hidden="true" className="relative size-7 shrink-0 rounded-full">
                      <span className="absolute top-[13.5px] left-2 h-px w-3 bg-foreground-secondary" />
                      <span
                        className={cn(
                          "absolute top-2 left-[13.5px] h-3 w-px bg-foreground-secondary transition-transform duration-500 motion-reduce:transition-none",
                          EASE,
                          isOpen && "rotate-90"
                        )}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none",
                    EASE,
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <p
                    className={cn(
                      "overflow-hidden text-[15px] leading-5 tracking-[-0.15px] text-foreground-muted",
                      !centered && "md:pl-40"
                    )}
                  >
                    <span className="block max-w-[760px] pt-3">{item.answer}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
  );

  if (bare) return list;

  return (
    <section
      id={id}
      className={cn("bg-background px-(--container-padding) py-28 text-foreground md:py-[200px]", className)}
    >
      <div
        className={cn("mx-auto flex w-full max-w-[1232px] flex-col gap-12", centered ? "md:gap-(--faq-gap)" : "md:gap-20")}
        style={centered ? ({ "--faq-gap": `${gap}px` } as React.CSSProperties) : undefined}
      >
        <div
          className={cn(
            "flex flex-col gap-4",
            centered ? "items-center gap-5 text-center" : "md:flex-row md:items-end md:justify-between"
          )}
        >
          <h2
            className={cn(
              "text-[34px] leading-[1.15] tracking-[-0.8px] text-foreground md:text-[46px] md:leading-[54px] md:tracking-[-1px]",
              centered ? "font-semibold" : "font-normal"
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              "text-[15px] leading-5 tracking-[-0.15px] text-foreground-muted",
              !centered && "md:text-right"
            )}
          >
            {description}
            {link && (
              <>
                {" "}
                <a href={link.href} className="font-semibold text-primary transition-opacity hover:opacity-80">
                  {link.label}
                </a>
              </>
            )}
          </p>
        </div>

        {list}
      </div>
    </section>
  );
}
