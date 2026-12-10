"use client";

import { ArrowUpRight } from "lucide-react";
import type { Menu, MenuFeature } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type NavMenuPanelProps = {
  id: string;
  menu: Menu;
  open: boolean;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onNavigate: () => void;
};

// Sütun etiketi: 12/14 Geist Mono, ikincil renk (Text Secondary; Figma 2026-11-17 güncellemesi); sıra numarası: 11/14
// Geist Mono, soluk (Text Muted)
const labelClass = "font-mono text-xs leading-[14px] text-foreground-secondary";
const numberClass = "font-mono text-[11px] leading-[14px] text-foreground-muted";
// Sütun: solda 1px çizgi (Secondary Border), yanlarda 10px; etiket, linkler ve sıra numarası arasında 24px. Son
// sütunun sağında da çizgi. En az 320px; numaralar sütunun dibinde
const columnClass = "flex min-h-[320px] flex-col gap-6 border-l border-secondary-border px-2.5 last:border-r";

// Masaüstü açılır menü (Figma: Ürünler 5390:35848, Eğitim 5390:36548, Bize Ulaşın 5394:37266): navbar'ın altında
// tam genişlikte açık zemin; 32px altında 1232px'lik alanda sütunlar (aralarında 32px), altta 48px boşluk.
// Link sütunları eşit genişlikte; öne çıkan alan (Ürünler) 400px
export function NavMenuPanel({ id, menu, open, onPointerEnter, onPointerLeave, onNavigate }: NavMenuPanelProps) {
  const { columns, feature } = menu;

  return (
    <div
      id={id}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className={cn(
        "absolute inset-x-0 top-[calc(100%+1px)] hidden bg-background pt-8 pb-12 transition-[opacity,translate,visibility] duration-200 motion-reduce:transition-none lg:block",
        open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0"
      )}
    >
      <div className="mx-auto flex w-full max-w-[calc(1232px+2*var(--container-padding))] gap-8 px-(--container-padding)">
        {columns.map((group, i) => (
          <div key={group.label ?? i} className={cn(columnClass, "min-w-0 flex-1")}>
            {group.label && <p className={labelClass}>{group.label}</p>}
            {/* Linkler: 14/19 Inter Medium (harf aralığı -0.14px), ana yazı rengi; aralarında 6px */}
            <ul className="flex flex-1 flex-col gap-1.5">
              {group.items.map((item) => (
                <li key={item.href} className="flex">
                  <a
                    href={item.href}
                    onClick={onNavigate}
                    // Site dışı bağlantılar (Yatırımcı ilişkileri: KAP, MKK) yeni sekmede
                    {...(/^https?:/.test(item.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground transition-colors hover:text-foreground-muted"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className={numberClass}>{String(i + 1).padStart(2, "0")}</p>
          </div>
        ))}

        {feature && <FeatureColumn feature={feature} index={columns.length + 1} onNavigate={onNavigate} />}
      </div>
    </div>
  );
}

// Öne çıkan alan (400px; solda 10px, sağda 24px): etiket, 341 × 153 görsel (soluk zemin, sağ köşeleri 10px, kırpılarak
// doldurur), 16px altında başlık (14/19 Medium, ana renk) ve 6px altında kısa metin (14/19 Regular, soluk); en altta sıra
// numarası ve sağda mavi link (ör. "Hemen izle")
function FeatureColumn({
  feature,
  index,
  onNavigate,
}: {
  feature: MenuFeature;
  index: number;
  onNavigate: () => void;
}) {
  const external = feature.external && { target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className={cn(columnClass, "w-[400px] shrink-0 pr-6")}>
      <p className={labelClass}>{feature.eyebrow}</p>
      {/* Görsel ve metin de aynı linke gider (klavyede tek durak: "Keşfet") */}
      <a
        href={feature.href}
        onClick={onNavigate}
        {...external}
        tabIndex={-1}
        aria-hidden="true"
        className="group flex flex-1 flex-col gap-4"
      >
        <div className="relative h-[153px] w-[341px] max-w-full overflow-hidden rounded-r-[10px] bg-background-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={feature.image}
            alt=""
            width={800}
            height={600}
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
        <span className="flex flex-col gap-1.5 text-sm leading-[19px] tracking-[-0.14px]">
          <span className="font-medium text-foreground">{feature.title}</span>
          <span className="text-foreground-muted">{feature.description}</span>
        </span>
      </a>
      <div className="flex items-end justify-between">
        <p className={numberClass}>{String(index).padStart(2, "0")}</p>
        {/* Text Link: 14/19 Inter Regular, marka mavisi (Primary), sağında 20px ok */}
        <a
          href={feature.href}
          onClick={onNavigate}
          {...external}
          className="inline-flex items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
        >
          {feature.cta}
          <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
        </a>
      </div>
    </div>
  );
}
