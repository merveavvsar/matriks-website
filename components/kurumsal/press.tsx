"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Dropdown } from "@/components/kurumsal/dropdown";
import { Thumb } from "@/components/news/news-ui";
import { pressImageUrl, pressKindLabel, pressKinds, type PressItem, type PressKind } from "@/lib/basinda-biz";
import { cn } from "@/lib/utils";

// Basında biz bölümleri. Kart dili Haberler sayfasındaki video kartlarıyla aynı (components/news/news-page.tsx:
// 1px Secondary Border çerçeve, 24px köşe, 16px köşeli görsel, mono üst bilgi, Primary "oku" linki); görsel de aynı
// Thumb bileşeniyle, üzerine gelince hafifçe büyür. Detayı yeni sitede olan haberler kendi sayfasında, diğerleri
// mevcut sitede (yeni sekme) açılır

const containerClass = "mx-auto w-full max-w-[1080px]";

/** Kartın üst bilgisi: yayın kuruluşu (yoksa tür) · tarih */
function Meta({ item, className }: { item: PressItem; className?: string }) {
  return (
    <span
      className={cn(
        "flex flex-wrap items-center gap-x-2 font-mono text-[13px] leading-4 text-foreground-muted",
        className,
      )}
    >
      <span className="text-primary">{item.outlet ?? pressKindLabel[item.kind]}</span>
      <span aria-hidden="true" className="size-1 rounded-full bg-foreground-dimmed" />
      <span>{item.date}</span>
    </span>
  );
}

// Haberi oku: detayı yeni sitede olan haber aynı sekmede açılır (düz ok); mevcut sitede açılan haber yeni sekmede (çapraz ok)
function ReadLink({ external, label = "Haberi oku" }: { external: boolean; label?: string }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <span className="inline-flex items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity group-hover:opacity-80">
      {label}
      <Icon aria-hidden="true" strokeWidth={1.75} className="size-5" />
    </span>
  );
}

/** Kart bağlantısının hedefi: mevcut sitedeki haber yeni sekmede */
const linkProps = (item: PressItem) =>
  item.external ? { href: item.href, target: "_blank", rel: "noopener noreferrer" } : { href: item.href };

// Öne çıkan: dağın önünde (zemin şeffaf), Kısaca Matriks'teki gibi 1080px'lik alanda solda başlık, sağda açıklama;
// altında en yeni haber büyük kart olarak. Kart buzlu cam (arkada dağ hafifçe görünür), masaüstünde görsel solda
// metin sağda; mobilde alt alta
export function PressFeatured({ title, description, item }: { title: string; description: string; item: PressItem }) {
  return (
    <section className="px-(--container-padding) pt-20 pb-[120px] text-foreground lg:pt-[120px] lg:pb-[200px]">
      <div className={cn(containerClass, "flex flex-col gap-10 lg:gap-14")}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-[60px]">
          <h2 className="max-w-[520px] text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]">
            {title}
          </h2>
          <p className="max-w-[400px] text-base leading-6 font-medium tracking-[-0.16px] text-foreground-secondary">
            {description}
          </p>
        </div>

        <a
          {...linkProps(item)}
          className="group grid grid-cols-1 gap-6 rounded-[24px] border border-secondary-border bg-background/60 p-4 backdrop-blur-xl transition-colors hover:border-primary-border md:p-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10"
        >
          <Thumb src={pressImageUrl(item)} className="aspect-video w-full rounded-[16px] lg:aspect-[16/11]" />
          <span className="flex min-w-0 flex-col gap-4 lg:py-4 lg:pr-4">
            <Meta item={item} />
            <span className="text-[24px] leading-[30px] font-semibold tracking-[-0.6px] text-foreground md:text-[28px] md:leading-[34px] md:tracking-[-0.8px]">
              {item.title}
            </span>
            <span className="line-clamp-4 text-base leading-6 font-medium tracking-[-0.16px] text-foreground-secondary">
              {item.excerpt}
            </span>
            <span className="mt-auto pt-2">
              <ReadLink external={item.external} />
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}

const PAGE_SIZE = 9;

/** Arşiv kartı: Haberler sayfasındaki video kartı ölçüleri; başlık 3 satıra kadar, altında 2 satır kısa metin. Haber
 *  detayının altındaki "Basında biz'den" listesinde de kullanılır */
export function PressCard({ item }: { item: PressItem }) {
  return (
    <a
      {...linkProps(item)}
      className="group flex h-full flex-col gap-4 rounded-[24px] border border-secondary-border p-5 transition-colors hover:border-primary-border"
    >
      <Thumb src={pressImageUrl(item)} className="aspect-video w-full rounded-[16px]" />
      <span className="flex flex-1 flex-col gap-3">
        <Meta item={item} />
        <span className="line-clamp-3 text-base leading-[21px] font-semibold tracking-[-0.16px] text-foreground">
          {item.title}
        </span>
        <span className="line-clamp-2 text-sm leading-5 tracking-[-0.14px] text-foreground-secondary">
          {item.excerpt}
        </span>
        <span className="mt-auto pt-1">
          <ReadLink external={item.external} />
        </span>
      </span>
    </a>
  );
}

/** Tarih sitedeki gösterimiyle (16 Haziran 2026); yıl son dört hane */
const yearOf = (item: PressItem) => item.date.slice(-4);

// Arşiv: başlık ve karşısında süzgeçler: tür (hero sekmeleriyle aynı haplar, seçili zemin kayar) ve yıl (aynı yükseklikte
// hap biçimli, sitenin panel dilinde açılır liste; yıllar 2018–2026 arası, hap olarak dizilse kalabalık olurdu). Mevcut sitedeki tarih süzgecinin
// karşılığı. Yıl listesi seçili türde kaydı olan yıllardan oluşur; tür değişince seçili yılda kayıt kalmazsa "Tüm yıllar"a
// döner. 9'ar kart; "Daha fazla göster" sonraki 9'u ekler. Süzgeç değişince liste yumuşakça yenilenir, yeni gelen kartlar
// sırayla belirir
export function PressArchive({ title, items }: { title: string; items: PressItem[] }) {
  const reduce = useReducedMotion();
  const [kind, setKind] = useState<PressKind | "all">("all");
  const [year, setYear] = useState("");
  const [count, setCount] = useState(PAGE_SIZE);
  const ofKind = kind === "all" ? items : items.filter((item) => item.kind === kind);
  const years = [...new Set(ofKind.map(yearOf))];
  const filtered = !year ? ofKind : ofKind.filter((item) => yearOf(item) === year);
  const visible = filtered.slice(0, count);

  return (
    <section
      aria-labelledby="basin-arsivi"
      className="bg-background px-(--container-padding) py-20 text-foreground lg:py-[130px]"
    >
      <div className={containerClass}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="basin-arsivi"
            className="text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]"
          >
            {title}
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">
            <ul
              aria-label="Türe göre süz"
              className="-mx-(--container-padding) flex gap-2 overflow-x-auto px-(--container-padding) [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {pressKinds.map((k) => {
                const selected = k.kind === kind;
                return (
                  <li key={k.kind}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setKind(k.kind);
                        const next = k.kind === "all" ? items : items.filter((item) => item.kind === k.kind);
                        if (year && !next.some((item) => yearOf(item) === year)) setYear("");
                        setCount(PAGE_SIZE);
                      }}
                      className={cn(
                        "relative inline-flex h-[35px] items-center rounded-full border px-[18px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap transition-colors duration-300",
                        selected
                          ? "border-transparent text-foreground-inverted"
                          : "border-primary-border text-foreground-dimmed hover:text-foreground-secondary",
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="basin-suzgec"
                          aria-hidden="true"
                          className="absolute -inset-px rounded-full bg-background-inverse"
                          transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.5 }}
                        />
                      )}
                      <span className="relative">{k.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {/* Yıl: sitenin açılır listesi (components/kurumsal/dropdown.tsx); bir yıl seçiliyken haplar gibi ters zemin */}
            <Dropdown
              variant="pill"
              align="right"
              label="Yıla göre süz"
              placeholder="Tüm yıllar"
              options={[{ value: "", label: "Tüm yıllar" }, ...years.map((y) => ({ value: y, label: y }))]}
              value={year}
              onChange={(next) => {
                setYear(next);
                setCount(PAGE_SIZE);
              }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={`${kind}-${year}`}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3"
          >
            {visible.map((item, i) => (
              <motion.li
                key={item.href}
                // "Daha fazla göster" ile gelen kartlar sırayla belirir (ilk 9 liste ile birlikte gelir)
                initial={reduce || i < PAGE_SIZE ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: ((i % PAGE_SIZE) % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="min-w-0"
              >
                <PressCard item={item} />
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>

        {filtered.length > count && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setCount((c) => c + PAGE_SIZE)}
              className="inline-flex h-11 items-center rounded-full border border-primary-border px-6 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground transition-colors hover:bg-background-muted"
            >
              Daha fazla göster
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
