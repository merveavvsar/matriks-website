import { ChevronRight, Download, FileText, Info } from "lucide-react";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { ArticleShare } from "@/components/news/article-share";
import { AdSlot, LatestNewsCard, NewsMeta, Thumb } from "@/components/news/news-ui";
import { SymbolAvatar } from "@/components/shared/symbol-avatar";
import { agendaNews, categoryLabel, latestNews } from "@/lib/news";
import { type Article, type ArticleSymbol, type MarketQuote } from "@/lib/news-article";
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

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatChange = (v: number) => `${v >= 0 ? "+" : "−"}%${num2.format(Math.abs(v))}`;
const changeClass = (v: number) =>
  cn("font-mono text-[13px] leading-4 font-medium tabular-nums", v >= 0 ? "text-success" : "text-error");

/** Yapay zeka özeti (Figma "AI Yorumu" 5889:4711): 1px kesikli mavi çerçeve (AI Blue), 16px köşe, 167°'de mavi → mor
 *  %5 zemin; 14px iç boşluk, 17 × 20 gradyan yıldız ikonu ve 12px yanında özet (14/19 Regular, ikincil). Görselin
 *  üstünde, 24px boşlukla. Renkler token dosyasındaki AI grubundan (--color-ai-*) */
function AiSummary({ text, className }: { text: string; className?: string }) {
  return (
    <aside
      aria-label="Yapay zeka özeti"
      className={cn(
        "flex items-start gap-3 rounded-[16px] border border-dashed border-ai-blue bg-linear-[167deg] from-ai-blue/5 to-ai-purple/5 p-3.5",
        className
      )}
    >
      <SparksIcon className="h-5 w-[17px] shrink-0" />
      <p className="text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">{text}</p>
    </aside>
  );
}

/** Yıldız ikonu (Figma 5889:4726, 17 × 20): AI Blue → AI Purple gradyan */
function SparksIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 17 20" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="ai-sparks" x1="11.79" y1="12.98" x2="6.01" y2="7.03" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-ai-blue)" />
          <stop offset="1" stopColor="var(--color-ai-purple)" />
        </linearGradient>
      </defs>
      <path
        d="M16.777 9.79c-4.44 0-8.054-3.915-8.054-9.581C8.723.095 8.623 0 8.5 0s-.223.093-.223.209c0 5.666-3.613 9.581-8.054 9.581C.1 9.79 0 9.883 0 10s.1.208.223.208c4.44 0 8.054 3.915 8.054 9.583 0 .114.1.209.223.209s.223-.093.223-.209c0-5.666 3.613-9.583 8.054-9.583.122 0 .223-.093.223-.209s-.1-.209-.223-.209Z"
        fill="url(#ai-sparks)"
      />
    </svg>
  );
}

// Kart başlığı (sağ kolon ve gövde içi küçük başlıklar: 17/22 SemiBold)
const cardTitleClass = "text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground";
const paragraphClass = "text-base leading-[26px] tracking-[-0.16px] text-foreground-secondary";

/** Gövde içi piyasa tablosu (sitedeki tablo yapısı, lib/stock-layout dataTable*): 1px çerçeveli kart, 24px köşe;
 *  başlık satırı 14/19 SemiBold soluk, satırlar 48px, sıra sıra Primary / Secondary zemin; gösterge 14/19 Medium, son
 *  değer 14/19 Regular, değişim yön renginde */
function QuotesTable({ rows }: { rows: MarketQuote[] }) {
  return (
    <div className="overflow-x-auto rounded-[24px] border border-secondary-border px-5 py-1">
      <table className={cn(dataTableClass, "min-w-[320px]")}>
        <thead>
          <tr className={dataHeadRowClass}>
            <th scope="col" className="text-left">
              Gösterge
            </th>
            {/* Sütun genişlikleri Son 180px, Değişim 140px; gösterge kalan alan (Figma güncellemesi, 2026-12-10) */}
            <th scope="col" className="w-[180px] text-right">
              Son
            </th>
            <th scope="col" className="w-[140px] text-right">
              Değişim
            </th>
          </tr>
        </thead>
        <tbody className="[&>tr:last-child>*]:border-b-0">
          {rows.map((r) => (
            <tr key={r.label} className={cn(dataRowClass, "h-12")}>
              <th scope="row" className="text-left font-medium text-foreground">
                {r.href ? (
                  <a href={r.href} className="transition-colors hover:text-foreground-secondary">
                    {r.label}
                  </a>
                ) : (
                  r.label
                )}
              </th>
              <td className="text-right text-foreground tabular-nums">{r.value}</td>
              <td className={cn("text-right tabular-nums", r.change >= 0 ? "text-success" : "text-error")}>
                {formatChange(r.change)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** İlgili semboller (spotun 20px altında): soluk zeminli 36px haplar (aralarında 8px): 28px logo, sembol kodu ya da kur / emtia adı (13/18
 *  SemiBold) ve günlük değişim (13/16 Geist Mono Medium, yeşil / kırmızı); üzerine gelince adı görünür, tıklayınca
 *  sembol detayına gider */
function SymbolChips({ items }: { items: ArticleSymbol[] }) {
  return (
    <ul aria-label="İlgili semboller" className="mt-5 flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s.symbol}>
          <a
            href={s.href}
            title={s.name}
            className="inline-flex h-9 items-center gap-2 rounded-full bg-background-muted pr-3 pl-1 transition-colors hover:bg-background-secondary"
          >
            <SymbolAvatar symbol={s.symbol} className="size-7 bg-background text-[10px]" />
            <span className="text-[13px] leading-[18px] font-semibold tracking-[-0.13px] text-foreground">
              {s.label}
            </span>
            <span className={changeClass(s.change)}>{formatChange(s.change)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Haber detayı (kullanıcı isteği; içerik kullanıcının ilettiği örnekten, tasarım site diliyle). Sembol detayıyla aynı
 * yerleşim: kırıntı menü, 32px altında 804px ana kolon + 48px yanında 380px sağ kolon (masaüstünde yapışkan). Ana
 * kolonda sırayla: tarih ve saat, başlık, spot, ilgili semboller, kapak görseli, metin (piyasa tablosu dahil), paylaş, bir
 * önceki haber, ekler, yasal not ve ilgili haberler (Haberde geçenler ve etiketler kaldırıldı, kullanıcı isteği). Sağ kolonda Son Haberler ve reklam.
 */
// Sağ kolondaki Son Haberler: Matriks Haber'deki listenin 5 haberi + yedek (açık haber listedeyse çıkarılır)
const latest = [...agendaNews, ...latestNews];

export function NewsArticleView({ article: a }: { article: Article }) {
  return (
    <div className={detailContainerClass}>
      {/* Kırıntı menü (sembol detayındaki gibi çerçevesiz): ev / Haberler / kategori; 32px altında ızgara */}
      <MarketBreadcrumb
        plain
        items={[{ label: "Haberler", href: "/haberler" }, { label: categoryLabel(a.category) }]}
      />
      <div className={cn(detailGridClass, detailColumnsClass)}>
        <article className="min-w-0">
          {/* Başlık alanı: renkli kategori · yayın tarihi · saat (NewsMeta; kategori rozeti yerine, kullanıcı isteği), 12px
              altında başlık (35/44 SemiBold; telefonda 28/36), 16px altında spot (17/26), 20px altında ilgili semboller.
              Yazar / kaynak satırı yok (kullanıcı isteği) */}
          <header>
            <NewsMeta category={a.category} time={a.published} dateTime={a.publishedIso} />
            <h1 className="mt-3 text-[28px] leading-9 font-semibold tracking-[-0.8px] text-foreground md:text-[35px] md:leading-[44px] md:tracking-[-1px]">
              {a.title}
            </h1>
            {a.lead && (
              <p className="mt-4 text-[17px] leading-[26px] tracking-[-0.17px] text-foreground-secondary">{a.lead}</p>
            )}
            {a.symbols.length > 0 && <SymbolChips items={a.symbols} />}
          </header>

          {a.aiSummary && <AiSummary text={a.aiSummary} className="mt-8" />}

          {/* Kapak görseli: 16:9, 24px köşe; 12px altında görsel kaynağı (12/16, soluk) */}
          {/* Özetin de 32px altında (Figma güncellemesi, 2026-12-10; önce 24px) */}
          <figure className="mt-8">
            <Thumb src={a.image.src} className="aspect-video w-full rounded-[24px]" />
            {a.image.caption && (
              <figcaption className="mt-3 text-xs leading-4 tracking-[-0.12px] text-foreground-muted">
                {a.image.caption}
              </figcaption>
            )}
          </figure>

          {/* Metin: paragraflar 16/26 (ikincil renk), aralarında 20px; ara başlık 20/26 SemiBold (üstünde 40px) */}
          <div className="mt-8 flex flex-col gap-5">
            {a.body.map((b, i) =>
              b.type === "p" ? (
                <p key={i} className={paragraphClass}>
                  {b.text}
                </p>
              ) : b.type === "h2" ? (
                <h2 key={i} className={cn(detailHeadingClass, "mt-5")}>
                  {b.text}
                </h2>
              ) : (
                <QuotesTable key={i} rows={b.rows} />
              )
            )}
          </div>

          {/* Paylaş butonları haberin sonunda (kullanıcı isteği), metnin 32px altında */}
          <ArticleShare title={a.title} className="mt-8" />

          {/* Bir önceki haber: başlık (17/22 SemiBold, cümle düzeni; kullanıcı isteği), 16px altında soluk zeminli kart (24px köşe, 16px
              iç boşluk): 4:3 görsel (16px köşe), renkli kategori · tarih · saat, başlık (17/22 SemiBold) ve özet (14/19, ikincil) */}
          {a.previous && (
            <section aria-labelledby="onceki-haber" className="mt-12">
              <h2 id="onceki-haber" className={cardTitleClass}>
                Bu konudaki bir önceki haber
              </h2>
              <a
                href={a.previous.href}
                className="group mt-4 flex items-center gap-4 rounded-[24px] bg-background-muted p-4 transition-colors hover:bg-background-secondary sm:gap-5"
              >
                <Thumb src={a.previous.image} className="aspect-[4/3] w-24 rounded-[16px] sm:w-[148px]" />
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <NewsMeta category={a.previous.category} time={a.previous.date} />
                  <span className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">
                    {a.previous.title}
                  </span>
                  <span className="line-clamp-2 text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary max-sm:hidden">
                    {a.previous.summary}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-5 shrink-0 text-foreground-secondary transition-transform group-hover:translate-x-0.5"
                />
              </a>
            </section>
          )}

          {/* Ekler: 1px çerçeveli satır (16px köşe, 16px iç boşluk): 40px dosya ikonu, dosya adı (14/19 SemiBold) ve
              boyut · tür (13/16 Geist Mono, soluk); sağda 36px indir butonu (dosya adresi yoksa pasif) */}
          {a.attachments.length > 0 && (
            <section aria-labelledby="ekler" className="mt-12">
              <h2 id="ekler" className={cardTitleClass}>
                Ekler
              </h2>
              <ul className="mt-4 flex flex-col gap-2">
                {a.attachments.map((f) => (
                  <li
                    key={f.name}
                    className="flex items-center gap-3 rounded-[16px] border border-secondary-border p-4"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background-muted text-foreground-secondary">
                      <FileText aria-hidden="true" strokeWidth={1.75} className="size-[18px]" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="truncate text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground">
                        {f.name}
                      </span>
                      <span className="font-mono text-[13px] leading-4 text-foreground-muted">
                        {f.size ?? "[Boyut]"} · PDF
                      </span>
                    </span>
                    {f.url ? (
                      <a
                        href={f.url}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${f.name} indir`}
                        className="grid size-9 shrink-0 place-items-center rounded-full border border-primary-border text-foreground transition-colors hover:bg-background-muted"
                      >
                        <Download aria-hidden="true" strokeWidth={1.75} className="size-4" />
                      </a>
                    ) : (
                      <span
                        aria-label="Dosya henüz eklenmedi"
                        title="Dosya henüz eklenmedi"
                        className="grid size-9 shrink-0 place-items-center rounded-full border border-secondary-border text-foreground-dimmed"
                      >
                        <Download aria-hidden="true" strokeWidth={1.75} className="size-4" />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Yasal not: soluk zemin, 16px köşe, 16px iç boşluk; 16px bilgi ikonu ve 12/18 soluk metin */}
          <p className="mt-12 flex gap-3 rounded-[16px] bg-background-muted p-4 text-xs leading-[18px] tracking-[-0.12px] text-foreground-muted">
            <Info aria-hidden="true" strokeWidth={1.75} className="mt-px size-4 shrink-0" />
            Burada yer alan bilgiler yatırım danışmanlığı kapsamında değildir. BIST verileri 15 dakika gecikmelidir.
          </p>

          {/* İlgili haberler (sembol detayındaki "Şirket Haberleri" listesiyle aynı; "Tümünü gör" yok, kullanıcı isteği):
              başlık (20/26 SemiBold), 24px altında satırlar: altta 1px çizgi, 12px dikey boşluk; başlık (16/21 Medium), 11px
              altında renkli kategori · tarih · saat (NewsMeta); sağda 72px görsel (8px köşe) */}
          {a.related.length > 0 && (
            <section aria-labelledby="ilgili-haberler" className="mt-16">
              <h2 id="ilgili-haberler" className={detailHeadingClass}>
                İlgili haberler
              </h2>
              <ul className="mt-6">
                {a.related.map((n) => (
                  <li key={n.href} className="border-b border-secondary-border">
                    <a href={n.href} className="group flex items-center gap-6 py-3">
                      <span className="flex min-w-0 flex-1 flex-col gap-[11px]">
                        {/* Başlık 16/25 (Figma güncellemesi, 2026-12-10; önce 16/21) */}
                        <span className="text-base leading-[25px] font-medium tracking-[-0.16px] text-foreground transition-colors group-hover:text-foreground-secondary">
                          {n.title}
                        </span>
                        <NewsMeta category={n.category} time={n.time} />
                      </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={n.image} alt="" className="size-18 shrink-0 rounded-[8px] object-cover" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        {/* Sağ kolon: masaüstünde kaydırırken sabit kalır */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-6">
          {/* Son Haberler (Matriks Haber sayfasındaki kartın aynısı; kullanıcı isteği), açık haber hariç 5 haber */}
          <LatestNewsCard items={latest.filter((n) => n.href !== `/haberler/${a.slug}`).slice(0, 5)} />
          <AdSlot size="300 × 600" className="h-[600px] max-lg:hidden" />
        </div>
      </div>
    </div>
  );
}
