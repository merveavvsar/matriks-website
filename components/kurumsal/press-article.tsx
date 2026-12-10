import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { ArticleShare } from "@/components/news/article-share";
import { Thumb } from "@/components/news/news-ui";
import {
  pressImageUrl,
  pressKindLabel,
  type PressItem,
} from "@/lib/basinda-biz";
import {
  readingMinutes,
  type PressArticle,
  type PressBlock,
} from "@/lib/basinda-biz-detay";
import {
  dataHeadRowClass,
  dataRowClass,
  dataTableClass,
  detailColumnsClass,
  detailContainerClass,
  detailGridClass,
  detailHeadingClass,
} from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

/**
 * Basında biz haber detayı (/kurumsal/basinda-biz/[slug]; kullanıcı isteği 2026-12-07). Haber detayından yola çıkıldı
 * (components/news/news-article.tsx: açık tema, kırıntı menü, başlık alanı, 16:9 kapak, 16/26 metin, paylaş), ama basın
 * haberleri yalnızca Matriks'le ilgili ve sık güncellenmediği için:
 * - sembol / hisse ve piyasa verisi yok (ilgili semboller, piyasa tablosu, yasal not, yapay zeka özeti kaldırıldı),
 * - sağ kolonda Son Haberler ve reklam yerine Basında biz'den diğer haberler (küçük görselli liste) ve arşive dönüş.
 * Künye Basında biz kartlarındaki gibi: yayın kuruluşu (yoksa tür, Primary) · tarih · tahmini okuma süresi.
 * Metin blokları: paragraf, ara başlık, madde listesi, tablo (sitedeki veri tablosu dili) ve alıntı. Metnin sonunda
 * kaynak (haberin yayınlandığı yer, bağlantısıyla) ya da basın iletişimi
 */

const paragraphClass =
  "text-base leading-[26px] tracking-[-0.16px] text-foreground-secondary";
const smallTitleClass =
  "text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground";
const pillLinkClass =
  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-primary-border px-3.5 text-[13px] leading-[18px] font-medium tracking-[-0.13px] whitespace-nowrap text-foreground transition-colors hover:bg-background-muted";

/** Tablo: haber detayındaki piyasa tablosuyla aynı kart (1px çerçeve, 24px köşe); üstünde başlık (17/22 SemiBold).
 *  Başlık satırı yapışkan değil. İlk sütun satır başlığı (Medium, ana renk), sayılar sağa yaslı ve eşit genişlikte rakamlarla. Dar ekranda yatay kayar */
function Table({ block }: { block: Extract<PressBlock, { type: "table" }> }) {
  return (
    <figure className="flex flex-col gap-4 py-2">
      {block.caption && (
        <figcaption className={smallTitleClass}>{block.caption}</figcaption>
      )}
      <div className="overflow-x-auto rounded-[24px] border border-secondary-border px-5 py-1">
        <table className={cn(dataTableClass, "min-w-[520px]")}>
          <thead>
            {/* Sitedeki veri tablolarında başlık satırı kaydırınca navbar'ın altına yapışır; bu kısa tabloda gerek yok, kaydırırken
                hareket etmesin (kullanıcı isteği, 2026-12-07) */}
            <tr className={cn(dataHeadRowClass, "lg:[&>th]:static")}>
              {block.head.map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={i === 0 ? "text-left" : "text-right"}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&>tr:last-child>*]:border-b-0">
            {block.rows.map(([label, ...values]) => (
              <tr key={label} className={cn(dataRowClass, "h-12")}>
                <th
                  scope="row"
                  className="text-left font-medium text-foreground"
                >
                  {label}
                </th>
                {values.map((v, i) => (
                  <td
                    key={i}
                    className="text-right text-foreground tabular-nums"
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function Block({ block }: { block: PressBlock }) {
  switch (block.type) {
    case "p":
      return <p className={paragraphClass}>{block.text}</p>;
    case "h2":
      // Ara başlık 20/26 SemiBold, üstünde 40px (aradaki 20px + 20px)
      return <h2 className={cn(detailHeadingClass, "mt-5")}>{block.text}</h2>;
    case "ul":
      return (
        <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-foreground-muted">
          {block.items.map((item) => (
            <li key={item} className={paragraphClass}>
              {item}
            </li>
          ))}
        </ul>
      );
    case "table":
      return <Table block={block} />;
    case "quote":
      // Alıntı: solda 2px Primary çizgi, 20/30 Medium ana renk; altında söyleyen (13/16 mono, soluk)
      return (
        <figure className="my-2 border-l-2 border-primary pl-5">
          <blockquote className="text-xl leading-[30px] font-medium tracking-[-0.4px] text-foreground">
            “{block.text}”
          </blockquote>
          {block.cite && (
            <figcaption className="mt-3 font-mono text-[13px] leading-4 text-foreground-muted">
              {block.cite}
            </figcaption>
          )}
        </figure>
      );
  }
}

export function PressArticleView({
  item,
  article: a,
  more,
}: {
  item: PressItem;
  article: PressArticle;
  more: PressItem[];
}) {
  const minutes = readingMinutes(item.title, a);
  return (
    <div className={detailContainerClass}>
      <MarketBreadcrumb
        plain
        items={[
          { label: "Kurumsal", href: "/kurumsal/matrikse-bakis" },
          { label: "Basında biz", href: "/kurumsal/basinda-biz" },
          // Son adım bağlantısız (bulunulan sayfa); başlık uzun olduğu için haberin türü
          { label: pressKindLabel[item.kind] },
        ]}
      />

      {/* Haber detayıyla aynı ızgara: 804px ana kolon + 48px yanında 380px sağ kolon */}
      <div className={cn(detailGridClass, detailColumnsClass)}>
        <article className="min-w-0">
          {/* Başlık alanı: künye, 12px altında başlık (35/44 SemiBold; telefonda 28/36), 16px altında spot (17/26) */}
          <header>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[13px] leading-4 text-foreground-muted">
              <span className="text-primary">
                {item.outlet ?? pressKindLabel[item.kind]}
              </span>
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-foreground-dimmed"
              />
              <span>{item.date}</span>
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-foreground-dimmed"
              />
              <span>{minutes} dk okuma</span>
            </p>
            <h1 className="mt-3 text-[28px] leading-9 font-semibold tracking-[-0.8px] text-foreground md:text-[35px] md:leading-[44px] md:tracking-[-1px]">
              {item.title}
            </h1>
            {a.lead && (
              <p className="mt-4 text-[17px] leading-[26px] tracking-[-0.17px] text-foreground-secondary">
                {a.lead}
              </p>
            )}
          </header>

          {/* Kapak: 16:9, 24px köşe (sade yapıda yok) */}
          {!a.noCover && (
            <figure className="mt-8">
              <Thumb
                src={pressImageUrl(item)}
                className="aspect-video w-full rounded-[24px]"
              />
              {a.imageCaption && (
                <figcaption className="mt-3 text-xs leading-4 tracking-[-0.12px] text-foreground-muted">
                  {a.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Metin: bloklar arasında 20px */}
          <div className="mt-8 flex flex-col gap-5">
            {a.body.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>

          {/* Kaynak ve basın iletişimi: 1px çerçeveli satır (16px köşe, 16px iç boşluk); solda etiket (13/16 mono, soluk) ve
            ad (17/22 SemiBold), sağda bağlantı hapı */}
          {(a.source || a.contact) && (
            <div className="mt-10 flex flex-col gap-2">
              {a.source && (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-secondary-border p-4">
                  <span className="flex flex-col gap-1">
                    <span className="font-mono text-[13px] leading-4 text-foreground-muted">
                      Kaynak
                    </span>
                    <span className={smallTitleClass}>{a.source.label}</span>
                  </span>
                  {a.source.href && (
                    <a
                      href={a.source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={pillLinkClass}
                    >
                      Yayına git
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="size-4"
                      />
                    </a>
                  )}
                </div>
              )}
              {a.contact && (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-secondary-border p-4">
                  <span className="flex flex-col gap-1">
                    <span className="font-mono text-[13px] leading-4 text-foreground-muted">
                      Basın iletişimi
                    </span>
                    <span className={smallTitleClass}>{a.contact.name}</span>
                  </span>
                  <a
                    href={`mailto:${a.contact.email}`}
                    className={pillLinkClass}
                  >
                    <Mail
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="size-4"
                    />
                    {a.contact.email}
                  </a>
                </div>
              )}
            </div>
          )}

          <ArticleShare title={item.title} className="mt-8" />
        </article>

        {/* Sağ kolon: Basında biz'den diğer haberler (kullanıcı isteğiyle sayfanın altından buraya, 2026-12-07). Haber
            detayındaki Son Haberler kartının dili (1px çerçeve, 24px köşe, 20px iç boşluk, 17/22 SemiBold başlık, satırlar
            arasında 1px çizgi), ama numara yok; her satırda künye (yayın kuruluşu ya da tür · tarih, 13/16 mono), 8px altında
            başlık (14/19 SemiBold, en çok 3 satır) ve sağda küçük görsel (72px kare, 8px köşe; İlgili haberler listesindeki
            gibi). Altta arşive dönüş. Masaüstünde kaydırırken sabit kalır */}
        {more.length > 0 && (
          <aside
            aria-labelledby="diger-haberler"
            className="flex flex-col rounded-[24px] border border-secondary-border bg-background p-5 lg:sticky lg:top-6"
          >
            <h2 id="diger-haberler" className={smallTitleClass}>
              Basında biz’den
            </h2>
            <ul className="mt-3 flex flex-col">
              {more.map((m) => (
                <li
                  key={m.slug}
                  className="border-b border-secondary-border last:border-b-0"
                >
                  <a
                    href={m.href}
                    {...(m.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-start gap-4 py-3"
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-2">
                      <span className="flex flex-wrap items-center gap-x-2 font-mono text-[13px] leading-4 text-foreground-muted">
                        <span className="text-primary">
                          {m.outlet ?? pressKindLabel[m.kind]}
                        </span>
                        <span
                          aria-hidden="true"
                          className="size-1 rounded-full bg-foreground-dimmed"
                        />
                        <span>{m.date}</span>
                      </span>
                      <span className="line-clamp-3 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground transition-colors group-hover:text-foreground-secondary">
                        {m.title}
                      </span>
                    </span>
                    <Thumb
                      src={pressImageUrl(m)}
                      className="size-18 rounded-[8px]"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/kurumsal/basinda-biz"
              className="mt-2 inline-flex w-fit items-center gap-1 border-t border-transparent pt-2 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
            >
              Tümünü gör
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-5"
              />
            </a>
          </aside>
        )}
      </div>
    </div>
  );
}
