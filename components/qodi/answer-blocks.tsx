"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, Plus } from "lucide-react";
import { ComparisonCard } from "@/components/kurumsal/comparison-table";
import { StatGrid } from "@/components/kurumsal/stat-grid";
import {
  Appear,
  BuildBlock,
  DrawCheck,
  heroTiming,
  Streamed,
  Typed,
  useAnswerBuild,
  type BuildOptions,
  type BuildReveal,
} from "@/components/qodi/answer-build";
import { AnswerWidget } from "@/components/qodi/answer-widgets";
import { ChevronRightIcon } from "@/components/qodi/icons";
import { imageForHref } from "@/lib/qodi/images";
import type { QodiAction, QodiAnswer, QodiBlock, QodiCard, QodiImage } from "@/lib/qodi/types";
import { cn } from "@/lib/utils";

// Qodi cevap bloklarını çizen ortak bileşen (kullanıcı isteği, 2026-12-09): kutuya bağlı kısa kart (compact), yan panel ve
// /qodi sohbeti (regular), tam sayfa cevap (page). Yalnızca token renkleri; koyu ve açık (data-theme="inverse") temada
// çalışır. Linke tıklanınca onLinkClick (ör. kartı kapatmak için)
// Zengin bloklar (kullanıcı isteği, 2026-12-11): hero, media, bento, stats, steps ve görselli ürün kartları. Yan panelde ve
// kısa kartta (compact / regular) sade: küçük görselli satır kartları, dikey adımlar, iki sütunlu rakamlar. Tam sayfada
// ve overlay'de (page) web sayfası düzeni: solda etiket-başlık-özet-butonlar, sağda ince çizgiyle ayrılmış onay işaretli
// "öne çıkanlar"; bir büyük + iki küçük bento; yatay zaman çizgisi. Düzen ekrana değil cevabın genişliğine göre değişir
// (container query: overlay panelle birlikte daralıp genişler)
// Oluşma animasyonu (kullanıcı isteği, 2026-12-11): bloklar answer-build.tsx'teki sıralayıcıyla sırayla açılır; hero'da
// başlık daktiloyla, özet kelime kelime, öne çıkanlar sırayla (onay işaretleri çizilerek); metin blokları akarak

export type AnswerDensity = "compact" | "regular" | "page";

const TYPE = {
  compact: {
    gap: "gap-4",
    title: "text-[15px] leading-5 font-semibold tracking-[-0.15px]",
    body: "text-sm leading-[21px] tracking-[-0.14px]",
  },
  regular: {
    gap: "gap-5",
    title: "text-lg leading-6 font-semibold tracking-[-0.18px]",
    body: "text-base leading-[25px] tracking-[-0.16px]",
  },
  page: {
    gap: "gap-10",
    title: "text-2xl leading-8 font-semibold tracking-[-0.6px]",
    body: "text-base leading-[26px] tracking-[-0.16px]",
  },
} as const;

const LABEL = "font-mono text-xs leading-4 tracking-[0.02em] text-foreground-muted";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Sitedeki görsel; "contain" çizimler soluk zeminde boşluklu, diğerleri alanı doldurur */
function QodiImg({
  image,
  className,
  imgClassName,
  style,
}: {
  image: QodiImage;
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span className={cn("block overflow-hidden bg-background-muted", className)} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className={cn("size-full", image.fit === "contain" ? "object-contain p-[8%]" : "object-cover", imgClassName)}
      />
    </span>
  );
}

const cardImage = (card: QodiCard) => card.image ?? imageForHref(card.href);

/** Link verilmişse Link, yoksa div (kartlar) */
function MaybeLink({
  href,
  onLinkClick,
  className,
  children,
}: {
  href?: string;
  onLinkClick?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <Link href={href} onClick={onLinkClick} className={cn("group", FOCUS, className)}>
      {children}
    </Link>
  );
}

/** Dar alanda kart satırı: küçük görsel (varsa), ad, kısa açıklama, ok (panel, kısa kart, /qodi sohbeti) */
function RowCard({ card, density, onLinkClick }: { card: QodiCard; density: AnswerDensity; onLinkClick?: () => void }) {
  const image = cardImage(card);
  return (
    <MaybeLink
      href={card.href}
      onLinkClick={onLinkClick}
      className="flex items-center gap-3 rounded-2xl border border-secondary-border bg-background px-3 py-3 transition-colors hover:bg-background-muted"
    >
      {image && <QodiImg image={image} className="size-12 shrink-0 rounded-[10px]" />}
      <span className={cn("flex min-w-0 flex-1 flex-col gap-0.5", !image && "ps-1")}>
        <span
          className={cn(
            "font-semibold text-foreground",
            density === "regular" ? "text-[15px] leading-5 tracking-[-0.15px]" : "text-sm leading-5 tracking-[-0.14px]"
          )}
        >
          {card.title}
        </span>
        <span className="text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-secondary">
          {card.description}
        </span>
      </span>
      {card.href && (
        <ChevronRight
          aria-hidden="true"
          className="size-4 shrink-0 text-foreground-muted transition-transform group-hover:translate-x-0.5"
        />
      )}
    </MaybeLink>
  );
}

/** Geniş alanda görselli kart (bento ve ürün kartları). big: bentonun büyük kartı (görsel kalan yüksekliği doldurur) */
function WideCard({ card, big, onLinkClick }: { card: QodiCard; big?: boolean; onLinkClick?: () => void }) {
  const image = cardImage(card);
  return (
    <MaybeLink
      href={card.href}
      onLinkClick={onLinkClick}
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border border-secondary-border bg-background transition-colors hover:bg-background-muted",
        // Görselsiz kart: metin altta (yanındaki görselli kartla aynı yüksekliğe uzayınca boş görünmesin); büyükse soluk zemin
        !image && "justify-end",
        big && !image && "bg-background-muted"
      )}
    >
      {image && (
        <QodiImg
          image={image}
          className={cn(
            "w-full border-b border-secondary-border",
            big ? "relative aspect-[16/10] @2xl:aspect-auto @2xl:min-h-[220px] @2xl:flex-1" : "aspect-[16/9]"
          )}
          // Büyük kartın yüksekliğini görsel değil yanındaki kartlar belirler (dikey görsel kartı uzatmasın)
          imgClassName={big ? "@2xl:absolute @2xl:inset-0" : undefined}
        />
      )}
      <span className={cn("flex flex-col gap-1.5", big ? "p-6" : "p-5")}>
        <span
          className={cn(
            "flex items-center gap-1 font-semibold text-foreground",
            big ? "text-xl leading-7 tracking-[-0.4px]" : "text-base leading-6 tracking-[-0.16px]"
          )}
        >
          {card.title}
          {card.href && (
            <ChevronRight
              aria-hidden="true"
              className="size-4 shrink-0 text-foreground-muted transition-transform group-hover:translate-x-0.5"
            />
          )}
        </span>
        <span className="text-sm leading-5 tracking-[-0.14px] text-foreground-secondary">{card.description}</span>
      </span>
    </MaybeLink>
  );
}

/** Butonlar (hero ve çağrı): birincil mavi dolgu, diğerleri zemin renginde */
function Actions({
  actions,
  large,
  onLinkClick,
  onMuted,
}: {
  actions: QodiAction[];
  large?: boolean;
  onLinkClick?: () => void;
  /** Soluk zeminin üstünde (ikincil buton zemin renginde); değilse ikincil buton kenarlıklı */
  onMuted?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((a) => (
        <Link
          key={a.title}
          href={a.href}
          onClick={onLinkClick}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full font-medium tracking-[-0.14px] transition-opacity hover:opacity-85",
            FOCUS,
            large ? "h-11 px-[22px] text-sm leading-[19px]" : "h-9 px-4 text-[13px] leading-[18px]",
            a.primary
              ? "bg-primary text-(--color-white)"
              : onMuted
                ? "bg-background text-foreground"
                : "border border-secondary-border bg-background text-foreground"
          )}
        >
          {a.title}
          {a.primary && <ArrowRight aria-hidden="true" className="size-4" />}
        </Link>
      ))}
    </div>
  );
}

/** Onay işaretli liste; oluşurken maddeler sırayla (start, step: ms) belirir, işaretler çizilir */
function CheckList({
  items,
  className,
  start = 0,
  step = 0,
}: {
  items: string[];
  className?: string;
  start?: number;
  step?: number;
}) {
  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item, k) => (
        <Appear as="li" key={item} delay={start + k * step} className="flex gap-2.5">
          <DrawCheck className="mt-[3px]" delay={start + k * step + 120} />
          <span>{item}</span>
        </Appear>
      ))}
    </ul>
  );
}

function Block({
  block,
  density,
  onLinkClick,
}: {
  block: QodiBlock;
  density: AnswerDensity;
  onLinkClick?: () => void;
}) {
  const t = TYPE[density];
  const wide = density === "page";
  switch (block.type) {
    case "hero": {
      const tm = heroTiming(block);
      if (!wide)
        return (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Appear as="p" className="text-xs leading-4 font-semibold tracking-[-0.12px] text-primary">
                {block.eyebrow}
              </Appear>
              <p className={t.title}>
                <Typed text={block.title} delay={tm.titleAt} duration={tm.titleMs} />
              </p>
              <p className={cn(t.body, "text-foreground-secondary")}>
                <Streamed text={block.summary} delay={tm.summaryAt} duration={tm.summaryMs} />
              </p>
            </div>
            {block.highlights && (
              <CheckList items={block.highlights} className={t.body} start={tm.highlightsAt} step={tm.step} />
            )}
            {block.actions && (
              <Appear delay={tm.actionsAt}>
                <Actions actions={block.actions} onLinkClick={onLinkClick} />
              </Appear>
            )}
          </div>
        );
      return (
        <header className="grid gap-8 @3xl:grid-cols-[minmax(0,1fr)_minmax(220px,300px)] @3xl:gap-12">
          <div className="flex flex-col gap-4">
            <Appear as="p" className="text-sm leading-5 font-semibold text-primary">
              {block.eyebrow}
            </Appear>
            <h1 className="text-[34px] leading-10 font-semibold tracking-[-1px] text-balance @2xl:text-[44px] @2xl:leading-[50px]">
              <Typed text={block.title} delay={tm.titleAt} duration={tm.titleMs} />
            </h1>
            <p className="max-w-[640px] text-lg leading-7 tracking-[-0.2px] text-balance text-foreground-secondary">
              <Streamed text={block.summary} delay={tm.summaryAt} duration={tm.summaryMs} />
            </p>
            {block.actions && (
              <Appear delay={tm.actionsAt} className="mt-2">
                <Actions actions={block.actions} large onLinkClick={onLinkClick} />
              </Appear>
            )}
          </div>
          {block.highlights && (
            <Appear
              delay={tm.highlightsAt - 100}
              className="flex flex-col gap-4 border-t border-secondary-border pt-6 @3xl:border-t-0 @3xl:border-s @3xl:ps-8 @3xl:pt-1"
            >
              <p className={LABEL}>Öne çıkanlar</p>
              <CheckList
                items={block.highlights}
                className="text-[15px] leading-[22px] tracking-[-0.15px]"
                start={tm.highlightsAt}
                step={tm.step}
              />
            </Appear>
          )}
        </header>
      );
    }
    case "media":
      return (
        <figure
          className={cn(
            "flex flex-col gap-3",
            wide && "gap-5 @3xl:grid @3xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] @3xl:items-center @3xl:gap-8"
          )}
        >
          <QodiImg
            image={block.image}
            className={cn(
              "w-full rounded-2xl border border-secondary-border",
              wide ? "aspect-[16/10]" : "aspect-[16/9] rounded-xl"
            )}
          />
          <figcaption className="flex flex-col gap-1.5">
            <span className={t.title}>{block.title}</span>
            {block.text && <span className={cn(t.body, "text-foreground-secondary")}>{block.text}</span>}
            {block.href && (
              <Link
                href={block.href}
                onClick={onLinkClick}
                className={cn("mt-1 inline-flex w-fit items-center gap-1 font-medium text-primary", t.body, FOCUS)}
              >
                Sayfaya git
                <ChevronRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </figcaption>
        </figure>
      );
    case "bento": {
      const title = block.title && <p className={t.title}>{block.title}</p>;
      if (!wide)
        return (
          <div className="flex flex-col gap-3">
            {title}
            <ul className="grid gap-2">
              {block.items.map((card) => (
                <li key={card.title}>
                  <RowCard card={card} density={density} onLinkClick={onLinkClick} />
                </li>
              ))}
            </ul>
          </div>
        );
      // Bir büyük + yanında iki küçük; 2 kartta yan yana eşit; 4-5 kartta kalanlar altta eşit sütunlarda
      const [first, ...rest] = block.items;
      const side = block.items.length === 2 ? [] : rest.slice(0, 2);
      const below = block.items.length === 2 ? rest : rest.slice(2);
      return (
        <div className="flex flex-col gap-4">
          {title}
          <ul
            className={cn(
              "grid gap-4",
              block.items.length === 2
                ? "@2xl:grid-cols-2"
                : "@2xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] @2xl:grid-rows-[auto_auto]"
            )}
          >
            <li className={cn(side.length === 2 && "@2xl:row-span-2")}>
              <WideCard card={first} big={side.length > 0} onLinkClick={onLinkClick} />
            </li>
            {side.map((card) => (
              <li key={card.title}>
                <WideCard card={card} onLinkClick={onLinkClick} />
              </li>
            ))}
            {block.items.length === 2 &&
              below.map((card) => (
                <li key={card.title}>
                  <WideCard card={card} onLinkClick={onLinkClick} />
                </li>
              ))}
          </ul>
          {block.items.length > 3 && (
            <ul className={cn("grid gap-4", below.length === 2 ? "@xl:grid-cols-2" : "@xl:grid-cols-1")}>
              {below.map((card) => (
                <li key={card.title}>
                  <WideCard card={card} onLinkClick={onLinkClick} />
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    }
    case "stats":
      return (
        <div className="flex flex-col gap-3">
          {block.title && <p className={t.title}>{block.title}</p>}
          {wide ? (
            <StatGrid items={block.items} label={block.title} />
          ) : (
            <ul aria-label={block.title} className="grid grid-cols-2 gap-2">
              {block.items.map((s, i) => (
                <li
                  key={s.title}
                  className={cn(
                    "flex flex-col gap-2 rounded-2xl border border-secondary-border bg-background p-3.5",
                    // Tek sayıda kartta sonuncu tüm satırı kaplar (yalnız kalmasın)
                    i === block.items.length - 1 && i % 2 === 0 && "col-span-2"
                  )}
                >
                  <span aria-hidden="true" className="block h-0.5 w-5 rounded-full bg-primary" />
                  <p className="flex items-baseline gap-1">
                    <span className="text-xl leading-7 font-medium tracking-[-0.4px] tabular-nums">{s.value}</span>
                    {s.unit && <span className="text-xs leading-4 font-semibold text-primary">{s.unit}</span>}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-[13px] leading-[18px] font-semibold tracking-[-0.13px]">{s.title}</p>
                    <p className="text-xs leading-4 tracking-[-0.12px] text-foreground-secondary">{s.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    case "steps":
      return (
        <div className={cn("flex flex-col gap-3", wide && "gap-6")}>
          {block.title && <p className={t.title}>{block.title}</p>}
          <ol
            style={{ "--steps": block.items.length } as React.CSSProperties}
            className={cn(
              "flex flex-col",
              wide && "@3xl:grid @3xl:grid-cols-[repeat(var(--steps),minmax(0,1fr))] @3xl:gap-0"
            )}
          >
            {block.items.map((step, i) => {
              const last = i === block.items.length - 1;
              return (
                <li key={step.title} className={cn("flex gap-4", wide && "@3xl:flex-col @3xl:gap-5")}>
                  {/* Numara ve sonraki adıma uzanan çizgi (dar alanda aşağı, geniş alanda sağa) */}
                  <div className={cn("flex flex-col items-center", wide && "@3xl:flex-row")}>
                    <span
                      className={cn(
                        "grid shrink-0 place-items-center rounded-full border border-primary font-mono text-primary tabular-nums",
                        wide ? "size-9 text-sm leading-4" : "size-7 text-xs leading-4"
                      )}
                    >
                      {i + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "my-1.5 w-px flex-1 bg-secondary-border",
                        wide && "@3xl:mx-3 @3xl:my-0 @3xl:h-px @3xl:w-auto",
                        last && (wide ? "invisible @3xl:visible @3xl:bg-transparent" : "invisible")
                      )}
                    />
                  </div>
                  <div className={cn("flex flex-col gap-1", last ? "pb-0" : "pb-5", wide && "@3xl:pe-6 @3xl:pb-0")}>
                    <p
                      className={cn(
                        "font-semibold",
                        wide ? "text-base leading-6 tracking-[-0.16px]" : "text-sm leading-5 tracking-[-0.14px]"
                      )}
                    >
                      {step.title}
                    </p>
                    <p
                      className={cn(
                        "text-foreground-secondary",
                        wide
                          ? "text-sm leading-[21px] tracking-[-0.14px]"
                          : "text-[13px] leading-[18px] tracking-[-0.13px]"
                      )}
                    >
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      );
    case "text":
      return (
        <div className="flex flex-col gap-2">
          {block.title && <p className={t.title}>{block.title}</p>}
          <p className={cn(t.body, density === "page" ? "text-foreground-secondary" : "text-foreground")}>
            <Streamed
              text={block.text}
              delay={100}
              duration={Math.min(700, Math.max(200, block.text.split(/\s+/).length * 25))}
            />
          </p>
        </div>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <div className="flex flex-col gap-2">
          {block.title && <p className={t.title}>{block.title}</p>}
          <List
            className={cn(
              "flex flex-col gap-1.5 ps-[22px] marker:text-foreground-secondary",
              block.ordered ? "list-decimal" : "list-disc",
              t.body
            )}
          >
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </List>
        </div>
      );
    }
    case "comparison":
      return (
        <div className="flex flex-col gap-3">
          {density !== "page" && <p className={t.title}>{block.title}</p>}
          {/* Dar alanda tablo yatay kayar */}
          <div className="overflow-x-auto" data-lenis-prevent>
            <ComparisonCard
              columns={block.columns}
              rows={block.rows}
              compact={density !== "page"}
              className={density === "page" ? "min-w-[720px]" : "min-w-[360px]"}
            />
          </div>
        </div>
      );
    case "table": {
      // Genel tablo (2026-12-11): ilk sütun satır başlığı; vurgulanan sütun açık mavi zeminli. Dar alanda yatay kayar
      const cell = wide ? "px-4 py-3" : "px-3 py-2.5";
      return (
        <div className="flex flex-col gap-3">
          {block.title && <p className={t.title}>{block.title}</p>}
          <div className="overflow-x-auto rounded-2xl border border-secondary-border bg-background" data-lenis-prevent>
            <table
              className={cn(
                "w-full border-collapse text-start",
                wide
                  ? "min-w-[560px] text-sm leading-5 tracking-[-0.14px]"
                  : "min-w-[340px] text-[13px] leading-[18px] tracking-[-0.13px]"
              )}
            >
              <thead>
                <tr className="bg-background-muted">
                  {block.columns.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={cn(
                        cell,
                        "text-start align-bottom font-mono text-xs leading-4 font-normal text-foreground-muted",
                        i === block.highlight && "text-primary"
                      )}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("|")} className="border-t border-secondary-border">
                    {row.map((v, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className={cn(cell, "text-start align-top font-semibold")}>
                          {v}
                        </th>
                      ) : (
                        <td
                          key={i}
                          className={cn(
                            cell,
                            "align-top text-foreground-secondary",
                            i === block.highlight && "bg-(--color-blue-600-a5) font-medium text-foreground"
                          )}
                        >
                          {v}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <p className="text-xs leading-4 tracking-[-0.12px] text-foreground-muted">{block.caption}</p>
          )}
        </div>
      );
    }
    case "gallery": {
      // Görsel galerisi (2026-12-11): geniş alanda en çok 4 görsel ızgarada; dar alanda ya da daha fazlaysa yatay şerit
      const portrait = block.shape === "portrait";
      const grid = wide && block.items.length <= 4;
      return (
        <div className="flex flex-col gap-3">
          {block.title && <p className={t.title}>{block.title}</p>}
          <ul
            aria-label={block.title}
            data-lenis-prevent
            className={cn(
              grid
                ? cn(
                    "grid gap-4",
                    portrait
                      ? cn("grid-cols-2", block.items.length === 3 ? "@2xl:grid-cols-3" : "@2xl:grid-cols-4")
                      : "grid-cols-1 @2xl:grid-cols-2"
                  )
                : "qodi-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
            )}
          >
            {block.items.map((img) => (
              <li
                key={img.src}
                className={cn(
                  "flex flex-col gap-2",
                  !grid && "shrink-0 snap-start",
                  !grid && (portrait ? (wide ? "w-[200px]" : "w-[132px]") : wide ? "w-[min(520px,80%)]" : "w-[80%]")
                )}
              >
                {/* Görselin kendi oranında (kırpılmasın) */}
                <QodiImg
                  image={img}
                  className={cn("w-full border border-secondary-border", portrait ? "rounded-[20px]" : "rounded-2xl")}
                  style={{ aspectRatio: `${img.width} / ${img.height}` }}
                />
                {(img.caption || img.text) && (
                  <span className="flex flex-col gap-0.5">
                    {img.caption && (
                      <span
                        className={cn(
                          img.text ? "font-medium text-foreground" : "text-foreground-secondary",
                          wide ? "text-sm leading-5 tracking-[-0.14px]" : "text-xs leading-4 tracking-[-0.12px]"
                        )}
                      >
                        {img.caption}
                      </span>
                    )}
                    {img.text && (
                      <span
                        className={cn(
                          "text-foreground-secondary",
                          wide
                            ? "text-[13px] leading-[18px] tracking-[-0.13px]"
                            : "text-xs leading-4 tracking-[-0.12px]"
                        )}
                      >
                        {img.text}
                      </span>
                    )}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      );
    }
    case "faq":
      // Sık sorulan sorular (2026-12-11): sitedeki SSS'nin dili (kesikli ayırıcı, artı ikonu); aynı anda birden çok açılabilir
      return (
        <div className="flex flex-col gap-2">
          {block.title && <p className={t.title}>{block.title}</p>}
          <ul className="flex flex-col">
            {block.items.map((item) => (
              <li key={item.question} className="border-t border-dashed border-primary-border last:border-b">
                <details className="group">
                  <summary
                    className={cn(
                      "flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden",
                      FOCUS,
                      wide ? "py-4 text-base leading-6 tracking-[-0.16px]" : "py-3 text-sm leading-5 tracking-[-0.14px]"
                    )}
                  >
                    {item.question}
                    <Plus
                      aria-hidden="true"
                      className="size-4 shrink-0 text-foreground-secondary transition-transform duration-200 group-open:rotate-45"
                    />
                  </summary>
                  <p className={cn(t.body, "pe-8 text-foreground-secondary", wide ? "pb-5" : "pb-3")}>{item.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      );
    case "widget":
      // Sitedeki hazır bileşen (2026-12-11): dar alanda şemalar küçültülerek
      return (
        <div className={cn("flex flex-col gap-3", wide && "gap-5")}>
          {(block.title || block.text) && (
            <div className="flex flex-col gap-1.5">
              {block.title && <p className={t.title}>{block.title}</p>}
              {block.text && <p className={cn(t.body, "text-foreground-secondary")}>{block.text}</p>}
            </div>
          )}
          <AnswerWidget widget={block.widget} compact={!wide} />
          {block.href && (
            <Link
              href={block.href}
              onClick={onLinkClick}
              className={cn("inline-flex w-fit items-center gap-1 text-sm leading-5 font-medium text-primary", FOCUS)}
            >
              Sayfada gör
              <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          )}
        </div>
      );
    case "productCards":
      return (
        <div className="flex flex-col gap-3">
          {block.title && <p className={t.title}>{block.title}</p>}
          <ul className={cn("grid gap-2", wide && "gap-4 @xl:grid-cols-2")}>
            {/* Birden çok ürün aynı bölüme gidebilir ("/#urunlerimiz"): anahtar adres + ad */}
            {block.items.map((item) => (
              <li key={item.href + item.title}>
                {wide ? (
                  <WideCard card={item} onLinkClick={onLinkClick} />
                ) : (
                  <RowCard card={item} density={density} onLinkClick={onLinkClick} />
                )}
              </li>
            ))}
          </ul>
        </div>
      );
    case "sources":
      return (
        <div className="flex flex-col gap-2">
          <p className={LABEL}>Kaynaklar</p>
          <ul className="flex flex-wrap gap-2">
            {block.items.map((item) => (
              <li key={item.href + item.title}>
                <Link
                  href={item.href}
                  onClick={onLinkClick}
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-secondary-border bg-background px-3 text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground transition-colors hover:bg-background-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {item.title}
                  <ChevronRightIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      );
    case "cta":
      return (
        <div
          className={cn(
            "flex flex-col gap-3 rounded-2xl bg-background-muted",
            density === "page" ? "items-center p-10 text-center" : "p-4"
          )}
        >
          <div className="flex flex-col gap-1">
            <p className={t.title}>{block.title}</p>
            {block.text && <p className={cn(t.body, "text-foreground-secondary")}>{block.text}</p>}
          </div>
          <Actions actions={block.actions} large={wide} onMuted onLinkClick={onLinkClick} />
        </div>
      );
    case "navigate":
      return (
        <Link
          href={block.href}
          onClick={onLinkClick}
          className={cn("inline-flex items-center gap-1 font-medium text-primary", t.body)}
        >
          {block.title} sayfasına git
          <ChevronRight aria-hidden="true" className="size-4" />
        </Link>
      );
  }
}

/** Cevabın blokları. hideCta: çağrı tam sayfada ayrı bölümde gösterilir.
 *  Oluşma (2026-12-11): build verilirse bloklar sırayla açılır (bir kez); reveal + offset ile dışarıdaki bir sıralayıcıya
 *  bağlanır (tam sayfada hero ve diğer bloklar ayrı yerlerde, tek sıralama) */
export function AnswerBlocks({
  answer,
  density = "regular",
  onLinkClick,
  hideCta,
  build,
  reveal,
  offset = 0,
}: {
  answer: Pick<QodiAnswer, "blocks">;
  density?: AnswerDensity;
  onLinkClick?: () => void;
  hideCta?: boolean;
  build?: BuildOptions;
  reveal?: BuildReveal;
  offset?: number;
}) {
  const own = useAnswerBuild(answer.blocks, build);
  const r = reveal ?? own.reveal;
  return (
    // "Atla": oluşan bloklar yeniden bağlanır, animasyonsuz hazır gelir
    <div
      key={build?.skip ? "skip" : "build"}
      className={cn("@container flex w-full flex-col text-foreground", TYPE[density].gap)}
    >
      {answer.blocks.map((b, i) =>
        offset + i < r.shown && !(hideCta && b.type === "cta") ? (
          <BuildBlock key={i} block={b} instant={r.instant}>
            <Block block={b} density={density} onLinkClick={onLinkClick} />
          </BuildBlock>
        ) : null
      )}
    </div>
  );
}

/** Her cevabın altındaki not (kullanıcı isteği, 2026-12-09) */
export function QodiDisclaimer({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs leading-4 tracking-[-0.12px] text-foreground-muted", className)}>
      Qodi yapay zeka ile yanıt verir; yatırım tavsiyesi değildir.
    </p>
  );
}

/** "Cevap hazırlanıyor": dönen üç nokta + soluklaşan yazı ışıltısı (/qodi sohbetindeki stil) */
export function QodiThinking({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)} role="status">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/qodi/loading.svg"
        alt=""
        width={20}
        height={20}
        className="size-5 animate-spin [animation-duration:1.6s] motion-reduce:animate-none"
      />
      <span className="flex items-center gap-0.5 text-foreground-muted">
        <span
          className="animate-[underline-shimmer_1.6s_linear_infinite] bg-size-[200%_100%] bg-clip-text text-[15px] leading-5 tracking-[-0.075px] text-transparent motion-reduce:animate-none"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--text-secondary) 0%, color-mix(in srgb, var(--text-secondary) 15%, transparent) 25%, var(--text-secondary) 50%, color-mix(in srgb, var(--text-secondary) 15%, transparent) 75%, var(--text-secondary) 100%)",
          }}
        >
          Cevap hazırlanıyor
        </span>
        <ChevronRightIcon />
      </span>
    </div>
  );
}
