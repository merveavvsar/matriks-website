"use client";

import { ChevronRight } from "lucide-react";
import type { Menu, MenuFeature, MenuItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type NavMenuPanelProps = {
  id: string;
  menu: Menu;
  open: boolean;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onNavigate: () => void;
};

// Sütun etiketi: 14/19 Inter Medium, soluk (Figma Body M/Medium, Text Muted)
const labelClass = "text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-muted";
// Bu kadar çok linki olan grup iki sütuna yayılır (Yatırımcı ilişkileri)
const WIDE_GROUP = 10;

// Masaüstü açılır menü (kullanıcının verdiği referans menüler, 2026-12-09): navbar'ın 8px altında, içeriği kadar
// genişlikte, ortalanmış yüzen kart (beyaz zemin, ince çerçeve, köşeler 20px, hafif gölge). Solda link sütunları (en az
// 232px; Ürünler'de açıklamalar tek satır olduğundan sütun içeriği kadar genişler, aralarında 32px; üstte soluk etiket, altında ikonlu linkler), sağda çizgiyle ayrılmış öne çıkan alan; varsa
// en altta tam genişlikte duyuru bandı
export function NavMenuPanel({ id, menu, open, onPointerEnter, onPointerLeave, onNavigate }: NavMenuPanelProps) {
  const { columns, feature, banner } = menu;

  return (
    <div
      id={id}
      // Kart her zaman açık temada (navbar hero üzerinde saydam / koyu temadayken de)
      data-theme="inverse"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className={cn(
        "absolute top-full left-1/2 hidden w-max max-w-[calc(100vw-2*var(--container-padding))] -translate-x-1/2 pt-2 transition-[opacity,translate,visibility] duration-200 motion-reduce:transition-none lg:block",
        open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0"
      )}
    >
      <div
        className={cn(
          "overflow-hidden rounded-[20px] bg-background shadow-[0px_0px_0px_1px_rgba(10,9,11,0.05),0px_2px_2px_-1px_rgba(10,9,11,0.04),0px_2px_12px_-1px_rgba(10,9,11,0.1)]",
          // Öne çıkan alan varsa çerçeve içe gölge olarak çizilir: sağdaki görsel alanı çerçevenin üstünü kaplar, kenarlarda
          // çizgi kalmaz (kullanıcı isteği, 2026-12-09)
          feature ? "inset-ring inset-ring-secondary-border" : "border border-secondary-border"
        )}
      >
        <div className="flex">
          {/* Geniş grup yoksa sütunlar eşit genişlikte: en geniş sütun kadar (ör. Ürünler'de Mobil, Web, Masaüstü;
              kullanıcı isteği, 2026-12-16) */}
          <div
            className={cn(
              "gap-8 px-8 py-6",
              columns.some((group) => group.items.length > WIDE_GROUP) ? "flex" : "grid auto-cols-fr grid-flow-col"
            )}
          >
            {columns.map((group, i) => {
              const wide = group.items.length > WIDE_GROUP;
              return (
                <div key={group.label ?? i} className={cn("flex flex-col gap-4", wide ? "w-[496px]" : "min-w-[232px]")}>
                  {group.label && <p className={labelClass}>{group.label}</p>}
                  {/* Geniş grupta linkler sütun sütun dizilir (sıra yukarıdan aşağı, sonra sağdaki sütun) */}
                  <ul
                    className={cn("grid gap-x-8 gap-y-1", wide && "grid-flow-col grid-cols-2")}
                    style={
                      wide
                        ? {
                            gridTemplateRows: `repeat(${Math.ceil(group.items.length / 2)}, auto)`,
                          }
                        : undefined
                    }
                  >
                    {group.items.map((item) => (
                      <li key={item.href} className="flex">
                        <MenuLink item={item} onNavigate={onNavigate} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {feature && <FeatureColumn feature={feature} onNavigate={onNavigate} />}
        </div>

        {banner && <BannerLink banner={banner} onNavigate={onNavigate} />}
      </div>
    </div>
  );
}

// Duyuru bandı (referans: menünün altında tek satır): kartın dibinde, üstünde ince çizgi, soluk zeminde; solda mavi
// rozet (ör. "Kampanyalar"), kalın başlık ve soluk kısa metin (sığmazsa üç noktayla kısalır), sağda ok. Tümü tek link.
// Bant kartın genişliğini belirlemez (inline-size containment); kart link sütunları kadar
function BannerLink({ banner, onNavigate }: { banner: MenuFeature; onNavigate: () => void }) {
  const external = banner.external && {
    target: "_blank",
    rel: "noopener noreferrer",
  };

  return (
    <a
      href={banner.href}
      onClick={onNavigate}
      {...external}
      className="group/banner flex items-center gap-3 [contain:inline-size] border-t border-secondary-border bg-background-secondary px-6 py-4 transition-colors hover:bg-background-muted"
    >
      <span className="shrink-0 rounded-full bg-blue-600-a10 px-2 py-[3px] text-xs leading-4 font-medium tracking-[-0.12px] text-primary-strong">
        {banner.eyebrow}
      </span>
      <span className="min-w-0 flex-1 truncate text-sm leading-[19px] tracking-[-0.14px] text-foreground-muted">
        <span className="font-semibold text-foreground">{banner.title}:</span> {banner.description}
      </span>
      <ChevronRight
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-4 shrink-0 text-foreground-muted transition-transform group-hover/banner:translate-x-0.5 motion-reduce:transition-none"
      />
    </a>
  );
}

// Link: solda 20px soluk kutuda 14px gri ikon, yanında 14/19 Medium başlık; varsa altında 12/16 soluk kısa açıklama
// (yalnızca Ürünler). Üzerine gelince satırın zemini hafifçe koyulaşır
function MenuLink({ item, onNavigate }: { item: MenuItem; onNavigate: () => void }) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      onClick={onNavigate}
      // Site dışı bağlantılar (Yatırımcı ilişkileri: KAP, MKK) yeni sekmede
      {...(/^https?:/.test(item.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group/link -mx-2 flex w-[calc(100%+16px)] gap-2.5 rounded-[10px] px-2 py-2 transition-colors hover:bg-background-muted"
    >
      {Icon && (
        <span
          aria-hidden="true"
          className="flex size-5 shrink-0 items-center justify-center rounded-[5px] bg-background-muted text-foreground-secondary transition-colors group-hover/link:bg-background"
        >
          <Icon strokeWidth={1.75} className="size-3.5" />
        </span>
      )}
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-sm leading-5 font-medium tracking-[-0.14px] text-foreground">{item.title}</span>
        {item.description && (
          <span className="text-xs leading-4 tracking-[-0.12px] whitespace-nowrap text-foreground-muted">
            {item.description}
          </span>
        )}
      </span>
    </a>
  );
}

// Öne çıkan alan (Figma Navbar, 2026-12-09): 272px, soluk zemin (Background Muted); piksel görsel alanı kenarlarda çizgi
// bırakmadan tamamen kaplar (alta yaslı; görseldeki boşluklardan soluk zemin görünür). Üstte soluk etiket ve sağında mavi link (ör. "Keşfet", "İzle"); altında görsel. Görsel varsa beyaz çerçevede
// (4px, köşeler 14px, hafif gölge) ve altında boşluk; yoksa ikon 224 × 148 soluk kutunun ortasında. Başlık ve kısa metin
// gösterilmez (yalnızca ekran okuyucu ve mobil menü için)
function FeatureColumn({ feature, onNavigate }: { feature: MenuFeature; onNavigate: () => void }) {
  const external = feature.external && {
    target: "_blank",
    rel: "noopener noreferrer",
  };

  return (
    <div className="relative flex w-[272px] shrink-0 flex-col gap-4 overflow-hidden bg-background-muted p-6">
      {/* Sütunu kaplayan görsel (Kurumsal: Figma 6738:2262, Eğitim: 6738:2332) */}
      {feature.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={feature.cover}
          alt=""
          aria-hidden="true"
          width={550}
          height={878}
          loading="lazy"
          className="pointer-events-none absolute inset-0 size-full object-cover object-bottom"
        />
      )}
      {feature.background && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={feature.background}
          alt=""
          aria-hidden="true"
          width={544}
          height={feature.image ? 586 : 878}
          loading="lazy"
          className="pointer-events-none absolute inset-0 size-full object-cover object-bottom"
        />
      )}
      <div className="relative z-10 flex items-start justify-between gap-4">
        {/* Koyu / renkli görselin üstünde etiket beyaz (Kurumsal; Figma: Text Primary Inverted) */}
        <p className={cn(labelClass, feature.inverted && "text-(--color-white)")}>{feature.eyebrow}</p>
        {/* Text Link: 14/19 Inter SemiBold, marka mavisi (Primary), sağında 20px ok */}
        <a
          href={feature.href}
          onClick={onNavigate}
          {...external}
          className="inline-flex shrink-0 items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
        >
          {feature.cta}
          <span className="sr-only">: {feature.title}</span>
          <ChevronRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
        </a>
      </div>
      {/* Görsel de aynı linke gider (klavyede tek durak: üstteki link) */}
      <a
        href={feature.href}
        onClick={onNavigate}
        {...external}
        tabIndex={-1}
        aria-hidden="true"
        // Kaplayan görselde sütunun tamamı tıklanır
        className={cn("group block", feature.cover ? "absolute inset-0" : "relative")}
      >
        {feature.cover ? (
          // Kaplayan görselde bağlantı alanı sütunun tamamı
          <span className="absolute inset-0" />
        ) : feature.image ? (
          <span className="mt-4 mb-12 block rounded-[14px] bg-background p-1 shadow-[0px_5px_13px_-5px_rgba(10,9,11,0.05),0px_2px_4px_-1px_rgba(10,9,11,0.02)]">
            <span className="relative block h-[137px] overflow-hidden rounded-xl bg-background-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={feature.image}
                alt=""
                width={800}
                height={600}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </span>
          </span>
        ) : (
          feature.icon && (
            // Görsel yoksa ikon soluk kutunun ortasında (Figma: 58 × 73)
            <span className="relative block h-[148px] rounded-xl bg-background-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={feature.icon}
                alt=""
                width={58}
                height={73}
                className="absolute top-1/2 left-1/2 h-[73px] w-[58px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </span>
          )
        )}
      </a>
    </div>
  );
}
