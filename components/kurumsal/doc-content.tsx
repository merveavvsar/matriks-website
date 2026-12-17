import { ArrowRight, Check, CircleAlert, Info, Lightbulb, Minus } from "lucide-react";
import type { ReactNode } from "react";
import { DocToc, DocTocMobile } from "@/components/kurumsal/doc-toc";
import { cn } from "@/lib/utils";

// Doküman düzenindeki kurumsal ürün sayfaları (kullanıcı isteği, 2026-12-08: Polar dokümanları gibi; ör.
// polar.sh/docs/integrate/mcp). Dokümanlardaki gibi sola yaslı başlık, okunaklı tek metin sütunu ve sağda sabit
// "Bu sayfada" menüsü; dokümanların sol site menüsü yok (sayfa sitenin içinde, üstte sitenin navbar'ı). Öne çıkacak
// bilgiler tablo, özet listesi, not kutusu ve kartlarla. Renkler tasarım tokenları; koyu tema

/** İçerik parçaları; metinler sayfadan gelir (bu bileşen metin üretmez) */
export type DocBlock =
  | { kind: "p"; text: ReactNode }
  /** Paragrafların üstünde kalın giriş cümlesi (17/24 SemiBold, ana renk) */
  | { kind: "lead"; text: string }
  | { kind: "h3"; text: string }
  /** Madde listesi */
  | { kind: "list"; items: string[] }
  /** Kapsam listesi: "Ad (ayrıntı)" maddeleri iki sütunlu satırlar; parantez içi ayrıntı altta soluk */
  | { kind: "items"; items: string[] }
  /** Onay işaretli kısa liste (ör. gereksinimler); `groups` verilirse yan yana kutular */
  | { kind: "checklist"; groups: { title: string; items: string[] }[] }
  /** Tablo; hücreler metin veya <DocCode> gibi öğeler. `wrap`: ilk sütun da satır kaydırır (uzun adlar; sütunun 2/5'i) */
  | { kind: "table"; columns: string[]; rows: ReactNode[][]; wrap?: boolean }
  /** Özet: solda etiket, sağda değer satırları */
  | { kind: "specs"; items: { label: string; value: ReactNode }[] }
  /** Vurgulu not kutusu: bilgi (gri), uyarı (turuncu) veya ipucu (yeşil); varsa kalın başlık */
  | { kind: "callout"; text: ReactNode; tone?: CalloutTone; title?: string }
  /** Onay işaretli madde listesi (çerçevesiz); `columns: 2` ile iki sütun */
  | { kind: "checks"; items: string[]; columns?: 1 | 2 }
  /** Karşılaştırma tablosu: satırlarda özellik, sütunlarda ürün; true onay işareti, false çizgi */
  | { kind: "matrix"; columns: string[]; rows: { label: string; values: boolean[] }[] }
  /** Hap etiketler, ör. desteklenen enstrümanlar */
  | { kind: "tags"; items: string[] }
  /** Akış: kutular yan yana, aralarında ok (mobilde alt alta) */
  | { kind: "flow"; items: { title: string; description?: string }[] }
  /** Öne çıkan değerler: büyük değer, altında etiket */
  | { kind: "stats"; items: { value: string; label: string }[] }
  | { kind: "cards"; items: DocCard[]; columns?: 2 | 3 }
  /** Şema vb. özel görsel */
  | { kind: "visual"; node: ReactNode };

export type CalloutTone = "info" | "warning" | "tip";

// Renkli etiket tonları: rengin %10 opak zemini, yazı açık temada koyu, koyu temada açık ton
const BADGE_TONES = {
  blue: "bg-blue-600-a10 text-blue-300 in-data-[theme=inverse]:text-blue-700",
  lavender: "bg-lavender-400-a10 text-lavender-300 in-data-[theme=inverse]:bg-lavender-300 in-data-[theme=inverse]:text-lavender-900",
  green: "bg-green-500-a10 text-green-300 in-data-[theme=inverse]:text-green-700",
  orange: "bg-orange-500-a10 text-orange-300 in-data-[theme=inverse]:text-orange-800",
} as const;
export type BadgeTone = keyof typeof BADGE_TONES;

/** Küçük hap etiket (ör. "Yeni", modül adı); `tone` ile renkli, `highlight` ile marka renginde */
export function DocBadge({ children, highlight = false, tone }: { children: ReactNode; highlight?: boolean; tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 w-fit shrink-0 items-center rounded-full px-2.5 text-xs leading-4 font-semibold tracking-[-0.12px] whitespace-nowrap",
        highlight ? "bg-primary text-(--color-white)" : tone ? BADGE_TONES[tone] : "bg-primary-border text-foreground"
      )}
    >
      {children}
    </span>
  );
}

/** Sayfa içi bağlantı (tablo hücrelerinde ürün adı vb.) */
export function DocLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="underline decoration-foreground-muted underline-offset-4 hover:decoration-foreground">
      {children}
    </a>
  );
}

// Not kutusu tonları: zemin, çerçeve ve ikon rengi tasarım tokenlarından
const CALLOUT_TONES: Record<CalloutTone, { box: string; icon: string; Icon: typeof Info }> = {
  info: { box: "border-secondary-border bg-background-muted", icon: "text-foreground-muted", Icon: Info },
  warning: { box: "border-orange-500/30 bg-orange-500-a10", icon: "text-warning", Icon: CircleAlert },
  tip: { box: "border-green-500/30 bg-green-500-a10", icon: "text-success", Icon: Lightbulb },
};

export type DocCard = {
  title: string;
  description?: string;
  /** Kartın altında küçük, eş aralıklı (mono) bilgi, ör. protokol adları */
  meta?: string;
  /** 20px tek renk ikon (maske; yazı rengiyle boyanır) */
  icon?: string;
  /** Verilirse kart bağlantı olur (ör. sayfadaki bölüm: "#mqtt") */
  href?: string;
  /** Başlığın üstünde küçük etiket, ör. adım numarası ("01") */
  eyebrow?: string;
  /** Başlığın üstünde hap etiket (ikon yerine), ör. "Sorun" / "Çözüm" */
  badge?: string;
  /** Vurgulu kart: marka renginin açık tonu zemin ve çerçeve (ör. "Çözüm" kartı) */
  highlight?: boolean;
};

export type DocSection = {
  id: string;
  title: string;
  /** "Bu sayfada" menüsündeki ad (verilmezse başlık) */
  menuLabel?: string;
  /** Başlığın üstünde öğe, ör. renkli modül etiketi */
  badge?: ReactNode;
  blocks: DocBlock[];
};

/** Birden fazla ürünlü sayfalarda ürün: kendi başlığı ve bölümleri (ör. HFT'de Full FPGA ve Hibrit). `id` ürünün adresi
 *  ("#app-in-app" bağlantıları o ürüne gider) */
export type DocPart = { id: string; title: string; sections: DocSection[] };

// Gövde yazısı: 16/26, ikincil
const BODY = "text-base leading-[26px] tracking-[-0.1px] text-foreground-secondary";

/** Satır içi kod / teknik terim (ör. protokol adı) */
export function DocCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md border border-secondary-border bg-background-muted px-1.5 py-px font-mono text-[12.5px] leading-5 whitespace-nowrap text-foreground">
      {children}
    </code>
  );
}

function Icon({ src, className }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("shrink-0 bg-current mask-contain mask-center mask-no-repeat", className)}
      style={{ maskImage: `url(${src})` }}
    />
  );
}

// "Ad (ayrıntı)" → ad ve ayrıntı; sonda parantez yoksa yalnızca ad
function splitItem(item: string) {
  const m = item.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
  return m ? { name: m[1], detail: m[2] } : { name: item, detail: undefined };
}

/** Kart ızgarası: ince çerçeveli kartlar; ikon veya etiket, başlık, açıklama */
export function DocCards({ items, columns }: { items: DocCard[]; columns?: 2 | 3 }) {
  // Sütun verilmediyse: 3'ün katı kartlar 3 sütun, diğerleri 2
  const three = columns === 3 || (!columns && items.length % 3 === 0 && items.length > 0);
  const cols = three ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <ul className={cn("grid gap-3", cols)}>
      {items.map((card) => {
        const body = (
          <>
            {card.badge ? (
              <span
                className={cn(
                  "inline-flex h-6 w-fit items-center rounded-full px-2.5 text-xs leading-4 font-semibold tracking-[-0.12px]",
                  card.highlight ? "bg-primary text-(--color-white)" : "bg-primary-border text-foreground"
                )}
              >
                {card.badge}
              </span>
            ) : card.icon ? (
              <Icon src={card.icon} className="size-5 text-foreground" />
            ) : card.eyebrow ? (
              <span className="font-mono text-[13px] leading-4 text-foreground-muted">{card.eyebrow}</span>
            ) : null}
            <div className="flex flex-col gap-1.5">
              <p className="text-[15px] leading-5 font-semibold tracking-[-0.15px] text-foreground">{card.title}</p>
              {card.description && (
                <p className="text-sm leading-5 tracking-[-0.1px] text-foreground-secondary">{card.description}</p>
              )}
            </div>
            {card.meta && <p className="mt-auto font-mono text-xs leading-4 text-foreground-muted">{card.meta}</p>}
          </>
        );
        const cls = cn(
          "flex h-full flex-col gap-4 rounded-xl border p-5",
          card.highlight ? "border-blue-600/60 bg-blue-600-a15" : "border-secondary-border"
        );
        return (
          <li key={card.title}>
            {card.href ? (
              <a
                href={card.href}
                className={cn(cls, "transition-colors hover:border-primary-border hover:bg-background-muted")}
              >
                {body}
              </a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Block({ block }: { block: DocBlock }) {
  switch (block.kind) {
    case "p":
      return <p className={cn(BODY, "whitespace-pre-line")}>{block.text}</p>;
    case "lead":
      return <p className="text-[17px] leading-6 font-semibold tracking-[-0.2px] text-foreground">{block.text}</p>;
    case "h3":
      return (
        <h3 className="pt-3 text-lg leading-6 font-semibold tracking-[-0.3px] text-foreground">{block.text}</h3>
      );
    case "list":
      return (
        <ul className={cn("flex flex-col gap-2 ps-5", BODY)}>
          {block.items.map((item) => (
            <li key={item} className="list-disc marker:text-foreground-muted">
              {item}
            </li>
          ))}
        </ul>
      );
    case "items":
      // Kapsam listesi: iki sütun, her madde ince çizgiyle ayrılmış satır; parantez içi ayrıntı soluk, altta
      return (
        <ul className="grid border-t border-secondary-border sm:grid-cols-2 sm:gap-x-8">
          {block.items.map((item) => {
            const { name, detail } = splitItem(item);
            return (
              <li key={item} className="flex flex-col gap-0.5 border-b border-secondary-border py-3">
                <span className="text-[15px] leading-[22px] font-medium tracking-[-0.15px] text-foreground">{name}</span>
                {detail && <span className="text-[13px] leading-[18px] text-foreground-muted">{detail}</span>}
              </li>
            );
          })}
        </ul>
      );
    case "checklist":
      return (
        <div className={cn("grid gap-3", block.groups.length > 1 && "sm:grid-cols-2")}>
          {block.groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-4 rounded-xl border border-secondary-border p-5">
              <p className="text-[15px] leading-5 font-semibold tracking-[-0.15px] text-foreground">{group.title}</p>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-5 text-foreground-secondary">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-foreground-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="-mx-(--container-padding) overflow-x-auto px-(--container-padding) sm:mx-0 sm:px-0">
          {/* İki sütunlu tablolar dar sütunda da sığar; daha çok sütunluysa mobilde yatay kaydırılır */}
          <table
            className={cn(
              "w-full border-collapse text-left text-sm leading-5",
              block.columns.length > 2 && "min-w-[560px]"
            )}
          >
            <thead>
              <tr>
                {block.columns.map((c) => (
                  <th
                    key={c}
                    className={cn(
                      "border-b border-primary-border py-3 pr-4 font-semibold text-foreground",
                      block.wrap && c === block.columns[0] && "w-2/5"
                    )}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={cn(
                        "border-b border-secondary-border py-3 pr-4 align-top",
                        j === 0
                          ? cn("font-medium text-foreground", !block.wrap && "whitespace-nowrap")
                          : "text-foreground-secondary"
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "specs":
      return (
        <dl className="grid grid-cols-[minmax(110px,160px)_1fr] border-t border-secondary-border text-sm leading-5">
          {block.items.map((item) => (
            <div key={item.label} className="col-span-2 grid grid-cols-subgrid border-b border-secondary-border py-3">
              <dt className="pr-4 font-medium text-foreground">{item.label}</dt>
              <dd className="text-foreground-secondary">{item.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "callout": {
      const tone = CALLOUT_TONES[block.tone ?? "info"];
      return (
        <div
          className={cn(
            "flex gap-3 rounded-xl border px-4 py-3.5 text-[15px] leading-6 tracking-[-0.1px] text-foreground",
            tone.box
          )}
        >
          <tone.Icon aria-hidden="true" className={cn("mt-1 size-4 shrink-0", tone.icon)} />
          <div className="flex flex-col gap-1">
            {block.title && <p className="font-semibold">{block.title}</p>}
            <p className={block.title ? "text-foreground-secondary" : undefined}>{block.text}</p>
          </div>
        </div>
      );
    }
    case "checks":
      return (
        <ul className={cn("grid gap-x-8 gap-y-3", block.columns === 2 && "sm:grid-cols-2")}>
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-[22px] tracking-[-0.1px] text-foreground-secondary">
              <span className="mt-0.5 inline-flex size-[18px] shrink-0 items-center justify-center rounded-full bg-blue-600-a15">
                <Check aria-hidden="true" strokeWidth={2.5} className="size-3 text-primary" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      );
    case "matrix":
      return (
        <div>
          {/* Ürün sütunları dar: mobilde de yatay kaydırmadan sığar */}
          <table className="w-full border-collapse text-left text-sm leading-5">
            <thead>
              <tr>
                {block.columns.map((c, i) => (
                  <th
                    key={c}
                    className={cn(
                      "border-b border-primary-border py-3 font-semibold text-foreground",
                      i === 0 ? "pr-3" : "w-12 px-1 text-center sm:w-20 sm:px-2"
                    )}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.label}>
                  <td className="border-b border-secondary-border py-3 pr-3 text-foreground-secondary">{row.label}</td>
                  {row.values.map((v, j) => (
                    <td key={j} className="border-b border-secondary-border px-1 py-3 text-center sm:px-2">
                      {v ? (
                        <Check aria-label="Var" strokeWidth={2.5} className="mx-auto size-4 text-primary" />
                      ) : (
                        <Minus aria-label="Yok" className="mx-auto size-4 text-foreground-muted" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "tags":
      return (
        <ul className="flex flex-wrap gap-2">
          {block.items.map((item) => (
            <li
              key={item}
              className="rounded-full border border-secondary-border px-3 py-1 text-[13px] leading-[18px] font-medium text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      );
    case "flow":
      return (
        <ol className="flex flex-col items-stretch gap-6 md:flex-row">
          {block.items.map((item, i) => (
            <li key={item.title} className="relative flex min-w-0 flex-1">
              {i > 0 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -top-5 left-1/2 size-4 -translate-x-1/2 rotate-90 text-primary md:top-1/2 md:-left-5 md:translate-x-0 md:-translate-y-1/2 md:rotate-0"
                />
              )}
              <div
                className={cn(
                  "flex flex-1 flex-col gap-1.5 rounded-xl border p-4",
                  // Ortadaki kutu (ürün) vurgulu
                  block.items.length === 3 && i === 1 ? "border-blue-600/60 bg-blue-600-a15" : "border-secondary-border"
                )}
              >
                <p className="text-[15px] leading-5 font-semibold tracking-[-0.15px] text-foreground">{item.title}</p>
                {item.description && (
                  <p className="text-[13px] leading-[18px] text-foreground-secondary">{item.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      );
    case "stats":
      return (
        <ul className={cn("grid gap-3", block.items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
          {block.items.map((item) => (
            <li key={item.label} className="flex flex-col gap-1 rounded-xl border border-secondary-border px-5 py-4">
              <p className="text-[28px] leading-9 font-semibold tracking-[-0.8px] text-foreground">{item.value}</p>
              <p className="text-[13px] leading-[18px] font-medium text-foreground-secondary">{item.label}</p>
            </li>
          ))}
        </ul>
      );
    case "cards":
      return <DocCards items={block.items} columns={block.columns} />;
    case "visual":
      return <div className="py-2">{block.node}</div>;
  }
}

export function DocBlocks({ blocks }: { blocks: DocBlock[] }) {
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  );
}

function Section({ s }: { s: DocSection }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-title`} className="mt-16 flex scroll-mt-32 flex-col gap-5">
      <div className="flex flex-col items-start gap-3">
        {s.badge}
        <h2
          id={`${s.id}-title`}
          className="text-2xl leading-[30px] font-semibold tracking-[-0.6px] text-foreground md:text-[26px] md:leading-8"
        >
          {s.title}
        </h2>
      </div>
      <DocBlocks blocks={s.blocks} />
    </section>
  );
}

// Sayfanın doküman gövdesi: solda başlık, giriş ve bölümler; sağda "Bu sayfada" menüsü (masaüstü). Başlık bölümü: üstte
// küçük kategori adı, başlık (44/50), giriş cümlesi (18/28) ve butonlar. Birden fazla ürünlü sayfalarda (parts) her ürün
// üstte çizgiyle ayrılan büyük başlıkla başlar; menüde ürün adı ve altında girintili bölümleri
export function DocArticle({
  eyebrow,
  title,
  lead,
  actions,
  intro,
  sections = [],
  parts = [],
  tocLinks = [],
}: {
  eyebrow: string;
  title: string;
  lead: string;
  actions?: ReactNode;
  intro?: DocBlock[];
  sections?: DocSection[];
  /** Ürünler (sections'tan sonra) */
  parts?: DocPart[];
  /** "Bu sayfada" menüsünün altındaki bağlantılar (ör. SSS, iletişim) */
  tocLinks?: { label: string; href: string }[];
}) {
  const toc = [
    ...sections.map((s) => ({ id: s.id, label: s.menuLabel ?? s.title })),
    ...parts.flatMap((p) => [
      { id: p.id, label: p.title, group: true },
      ...p.sections.map((s) => ({ id: s.id, label: s.menuLabel ?? s.title, nested: true })),
    ]),
  ];
  return (
    <section className="bg-background px-(--container-padding) pt-[calc(var(--nav-height)+48px)] pb-20 text-foreground md:pt-[calc(var(--nav-height)+72px)] md:pb-28">
      <div className="mx-auto grid w-full max-w-[1120px] gap-x-20 lg:grid-cols-[minmax(0,1fr)_220px]">
        <article className="flex min-w-0 flex-col">
          <header className="flex flex-col gap-4">
            <p className="text-sm leading-5 font-semibold text-primary">{eyebrow}</p>
            <h1 className="text-[34px] leading-10 font-semibold tracking-[-1px] text-balance md:text-[44px] md:leading-[50px]">
              {title}
            </h1>
            <p className="max-w-[680px] text-lg leading-7 tracking-[-0.2px] text-balance text-foreground-secondary">{lead}</p>
            {actions && <div className="flex flex-wrap items-center gap-3 pt-3">{actions}</div>}
          </header>
          <div className="mt-8 lg:hidden">
            <DocTocMobile items={toc} />
          </div>
          {intro && (
            <div className="mt-10 border-t border-secondary-border pt-10">
              <DocBlocks blocks={intro} />
            </div>
          )}
          {sections.map((s) => (
            <Section key={s.id} s={s} />
          ))}
          {parts.map((p) => (
            <div key={p.id} id={p.id} className="mt-20 flex flex-col border-t border-secondary-border pt-12">
              <h2 className="text-[30px] leading-9 font-semibold tracking-[-1px] text-foreground md:text-[35px] md:leading-[44px]">
                {p.title}
              </h2>
              {/* Ürünün ilk bölümü başlığa daha yakın */}
              <div className="-mt-6 flex flex-col">
                {p.sections.map((s) => (
                  <Section key={s.id} s={s} />
                ))}
              </div>
            </div>
          ))}
        </article>
        <aside className="hidden lg:block">
          <div className="sticky top-[calc(var(--nav-height)+40px)] max-h-[calc(100vh-var(--nav-height)-80px)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <DocToc items={toc} links={tocLinks} />
          </div>
        </aside>
      </div>
    </section>
  );
}

/** Başlık bölümündeki butonlar: ana (mavi dolgulu) ve ikincil (çerçeveli) */
export function DocButton({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex h-10 items-center rounded-full px-5 text-sm leading-[19px] font-medium tracking-[-0.14px] transition-opacity hover:opacity-85",
        variant === "primary"
          ? "bg-primary text-(--color-white)"
          : "border border-secondary-border text-foreground hover:bg-background-muted hover:opacity-100"
      )}
    >
      {children}
    </a>
  );
}
