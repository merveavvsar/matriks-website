"use client";

import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PillTabs } from "@/components/shared/pill-tabs";
import { ButtonLink } from "@/components/ui/button";
import type { FaqCategory } from "@/lib/sss";
import { cn } from "@/lib/utils";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/** Türkçe büyük/küçük harf duyarsız arama için sadeleştirme */
const norm = (s: string) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "");

// Sık sorulan sorular sayfası (Figma "Eğitim / Sık Sorulan Sorular – ana sayfa stili" 6679:2490). Ana sayfadaki SSS
// bölümüyle (FaqSection centered, Figma 5493:50354) aynı dil: ortalı başlık, 960px'lik liste, her soru üstte 1px kesikli
// çizgi ve 25px dikey boşluk, sağda artı (açılınca eksi). Başlığın altında arama kutusu, onun altında ürün sekmeleri
// (blog sayfasındaki hap sekmeler). Arama yazılınca sekmeden bağımsız tüm kategorilerde arar. En altta destek kutusu.
export function SssPage({ categories }: { categories: FaqCategory[] }) {
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  // İlk kategorinin ilk sorusu açık başlar (Figma'daki gibi)
  const [open, setOpen] = useState<string | null>(categories[0]?.items[0]?.question ?? null);
  const baseId = useId();

  const q = norm(query.trim());
  const items = useMemo(() => {
    if (!q) return categories[active]?.items.map((item) => ({ ...item, category: undefined as string | undefined })) ?? [];
    return categories.flatMap((c) =>
      c.items
        .filter((item) => norm(item.question).includes(q) || norm(item.answer).includes(q))
        .map((item) => ({ ...item, category: c.label }))
    );
  }, [q, active, categories]);

  return (
    <>
      {/* Başlık: 56px üstte; etiket (Geist Mono), 16px altında başlık (46/54 SemiBold), açıklama ve mavi link */}
      <header className="mx-auto mt-14 flex max-w-[960px] flex-col items-center gap-4 text-center">
        <p className="font-mono text-[13px] leading-4 text-foreground-muted">YARDIM MERKEZİ</p>
        <h1 className="text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] text-foreground md:text-[46px] md:leading-[54px] md:tracking-[-1px]">
          Sık sorulan sorular
        </h1>
        <p className="text-[15px] leading-5 tracking-[-0.15px] text-foreground-muted">
          Aradığınız cevabı bulamadınız mı?{" "}
          <a href="#destek" className="font-semibold text-primary transition-opacity hover:opacity-80">
            Destek ekibimize ulaşın
          </a>
        </p>
      </header>

      {/* Arama (Figma "Arama kutusu"): 640px hap, solda büyüteç, sağda koyu "Ara" butonu, hafif gölge */}
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="mx-auto mt-12 flex h-[52px] w-full max-w-[640px] items-center gap-3 rounded-full border border-secondary-border bg-background pr-1.5 pl-5 shadow-[0_12px_32px_-12px_rgba(16,24,40,0.18)]"
      >
        <Search aria-hidden="true" strokeWidth={1.75} className="size-5 shrink-0 text-foreground-muted" />
        <label htmlFor={`${baseId}-q`} className="sr-only">
          Sorularda ara
        </label>
        <input
          id={`${baseId}-q`}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Soru veya anahtar kelime yazın…"
          className="h-full min-w-0 flex-1 bg-transparent text-[15px] tracking-[-0.15px] text-foreground outline-none placeholder:text-foreground-muted"
        />
        <button
          type="submit"
          className="h-10 shrink-0 cursor-pointer rounded-full bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Ara
        </button>
      </form>

      {/* Ürün sekmeleri: ortalı; arama yazılıyken pasif görünür */}
      <div className={cn("mt-14 flex justify-center transition-opacity", q && "opacity-40")}>
        <PillTabs
          label="Ürünler"
          tabs={categories.map((c) => ({ label: c.label }))}
          active={active}
          onSelect={(i) => {
            setActive(i);
            setQuery("");
            setOpen(categories[i]?.items[0]?.question ?? null);
          }}
          className="flex-none justify-start md:justify-center"
        />
      </div>

      <div className="mx-auto mt-14 w-full max-w-[960px]">
        {q && (
          <p className="mb-4 font-mono text-[13px] leading-4 text-foreground-muted">
            “{query.trim()}” için {items.length} sonuç
          </p>
        )}
        {items.length === 0 ? (
          <p className="border-t border-dashed border-primary-border py-10 text-center text-[15px] text-foreground-muted">
            Sonuç bulunamadı. Farklı bir kelime deneyin ya da destek ekibimize ulaşın.
          </p>
        ) : (
          <ul>
            {items.map((item, i) => {
              const isOpen = open === item.question;
              const panelId = `${baseId}-${i}`;
              return (
                <li key={item.question} className="border-t border-dashed border-primary-border py-[25px]">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : item.question)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 pr-3 text-left"
                    >
                      <span className="flex flex-col gap-1">
                        {item.category && (
                          <span className="font-mono text-[11px] leading-[14px] text-foreground-muted">
                            {item.category}
                          </span>
                        )}
                        <span className="text-[15px] leading-5 font-medium tracking-[-0.15px] text-foreground-secondary">
                          {item.question}
                        </span>
                      </span>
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
                    <p className="overflow-hidden text-[15px] leading-[22px] tracking-[-0.15px] whitespace-pre-line text-foreground-muted">
                      <span className="block max-w-[800px] pt-3">{item.answer}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <div className="border-t border-dashed border-primary-border" />
      </div>

      {/* Destek kutusu (Figma "Section: Destek"): 960px, soluk zemin, 32px köşe, 64px iç boşluk; ortalı başlık, metin ve
          iki buton. TODO: "Destek talebi oluştur" linki geçici */}
      <section
        id="destek"
        className="mx-auto mt-24 flex w-full max-w-[960px] flex-col items-center gap-8 rounded-[32px] bg-background-muted px-6 py-12 text-center md:mt-[120px] md:p-16"
      >
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-[28px] leading-9 font-semibold tracking-[-0.6px] text-foreground">
            Hâlâ yardıma mı ihtiyacınız var?
          </h2>
          <p className="text-[15px] leading-5 tracking-[-0.15px] text-foreground-muted">
            Destek ekibimiz 7/24 teknik destek, hafta içi 09:00–18:30 arası eğitim desteği sunar.
          </p>
        </div>
        {/* İki buton eşit genişlikte (büyük olana göre; inline-grid'in iki eşit sütunu): solda telefon, sağda destek
            talebi (kullanıcı isteği) */}
        <div className="inline-grid grid-cols-2 gap-3">
          <ButtonLink href="tel:+902123545454" variant="outline" className="h-11 w-full rounded-full px-5">
            0212 354 54 54
          </ButtonLink>
          <ButtonLink href="#destek-talebi" className="h-11 w-full rounded-full px-5">
            Destek talebi oluştur
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
