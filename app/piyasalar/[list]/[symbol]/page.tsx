import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { NewsMeta } from "@/components/news/news-ui";
import { QodiComment } from "@/components/markets/qodi-comment";
import { RangeCard } from "@/components/markets/index-card";
import { StockAbout } from "@/components/markets/stock-about";
import { SymbolAvatar } from "@/components/shared/symbol-avatar";
import { StockSections } from "@/components/markets/stock-tabs";
import {
  cardSurfaceClass,
  detailColumnsClass,
  detailContainerClass,
  detailGridClass,
  detailHeadingClass,
  mutedSurfaceClass,
} from "@/lib/stock-layout";
import { StockChart } from "@/components/ui/stock-chart";
import { getMarketList, listStocks, MARKET_LISTS, marketListPath, primaryList, stockPath } from "@/lib/market-lists";
import {
  getAbout,
  getAllNews,
  getNews,
  getRangeCard,
  getSeries,
  getStock,
  stocks,
  type NewsItem,
  type StockDetail,
} from "@/lib/stock-data";
import { cn } from "@/lib/utils";

type Params = { list: string; symbol: string };

// Koyu tema denemesi (kullanıcı isteği, 2026-11-17; sonra açık temaya dönüldü). true → sitenin varsayılan koyu teması
const DARK = false;

export const dynamicParams = false;

// Sembol, içinde bulunduğu her listenin altında açılır (/piyasalar/bist-30/thyao, /piyasalar/bist-100/thyao …):
// kırıntı menü gelinen listeyi gösterir. Aynı içerik birden çok adreste olduğu için kanonik adres sembolün ilk listesi.
export function generateStaticParams(): Params[] {
  return MARKET_LISTS.flatMap((l) => listStocks(l).map((s) => ({ list: l.id, symbol: s.slug })));
}

/** Adresteki liste + sembol; sembol o listede değilse yok */
function resolve({ list: listId, symbol }: Params) {
  const list = getMarketList(listId);
  const stock = getStock(symbol);
  return list && stock && list.filter?.(stock) ? { list, stock } : null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = resolve(await params);
  if (!page) return {};
  const { stock } = page;
  return {
    title: `${stock.name} (${stock.symbol}) — Matriks`,
    alternates: { canonical: stockPath(stock.slug, primaryList(stock)) },
  };
}

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const price = (v: number, currency: boolean) => `${currency ? "₺" : ""}${num2.format(v)}`;

const num0 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

type Row = [label: string, value: string];

/** Temel veriler (Figma 5279:9614): iki kolon; değerler geçici oranlardan türetiliyor (lib/stock-data.ts) */
function statColumns(stock: StockDetail): [Row[], Row[]] {
  const { daily } = getSeries(stock);
  const year = daily.slice(-252).map((p) => p.value);
  const range52: Row = ["52h Fiyat Aralığı", `${num2.format(Math.min(...year))} - ${num2.format(Math.max(...year))}`];
  if (stock.isIndex) return [[["Bileşen Sayısı", String(stock.constituents)]], [range52]];

  const shares = stock.shares;
  const marketCap = shares ? shares * stock.price : 0;
  const equity = marketCap / (stock.pb ?? 1);
  const mn = (v: number) => num0.format(v / 1e6);
  // Temel verisi olmayan hisseler (piyasalar listesindekiler): değerler "—"
  const v = (value: () => string) => (shares ? value() : "—");
  return [
    [
      ["İşlem Türü", stock.tradeType ?? "—"],
      ["Sermaye (Mn. ₺)", v(() => mn(shares!))],
      ["Dolaşımdaki Pay %", v(() => num2.format(stock.freeFloat ?? 0))],
      ["Piyasa Değeri (Mn. ₺)", v(() => mn(marketCap))],
      ["Özsermaye (Mn. ₺)", v(() => mn(equity))],
    ],
    [
      ["PD/DD", v(() => num2.format(stock.pb ?? 0))],
      ["Net Kâr (Mn. ₺)", v(() => mn(equity * (stock.roe ?? 0)))],
      ["Defter Değeri", v(() => num2.format(equity / shares!))],
      ["Senet Sayısı (Mn. Adet)", v(() => mn(shares!))],
      range52,
    ],
  ];
}

/** İki kolonlu veri tablosu (Figma "Row" 5279:9614/9644): satırlar altta 1px çizgili, 13px dikey boşluk; 14/19 soluk
 *  etiket, Medium değer (ikincil renk); kolonlar arası 40px */
function InfoColumns({ columns, className }: { columns: Row[][]; className?: string }) {
  return (
    <div className={cn("grid gap-x-10 text-sm leading-[19px] tracking-[-0.14px] sm:grid-cols-2", className)}>
      {columns.map((rows, c) => (
        <dl key={c}>
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-6 border-b border-secondary-border py-[13px]"
            >
              <dt className="shrink-0 text-foreground-muted">{label}</dt>
              <dd className="text-right font-medium text-foreground-secondary tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      ))}
    </div>
  );
}

/** Haber satırları (Figma "New"): altta 1px çizgi, 12px dikey boşluk; başlık (16/21 Medium), 11px altında renkli kategori ·
 *  tarih · saat (NewsMeta, haber sayfalarıyla aynı); sağda 72px görsel (8px köşe) */
function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.title} className="border-b border-secondary-border">
          <a href={item.href} className="group flex items-center gap-6 py-3">
            <span className="flex min-w-0 flex-1 flex-col gap-[11px]">
              <span className="text-base leading-[21px] font-medium tracking-[-0.16px] text-foreground transition-colors group-hover:text-foreground-secondary">
                {item.title}
              </span>
              <NewsMeta category={item.category} time={item.time} />
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" className="size-18 shrink-0 rounded-[8px] object-cover" />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Sağ kolon kartları (Popüler Hisseler): 1px çerçeve, 20px köşe, beyaz (Figma 5279:9654); başlık 17/22 SemiBold. Satırlar 14px köşe
const asideCardClass = cn("rounded-[20px] border border-secondary-border", cardSurfaceClass);
const asideTitleClass = "text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground";

// Hisse / endeks detayı (Figma "Sembol Detay", 5232:11991), açık tema: ortalı 1232px'lik alanda kırıntı menü, bölüm
// sekmeleri ve arama; altında 804px'lik ana kolon (grafik, temel veriler, şirket haberleri, şirket hakkında; aralarında
// 48px) ve 48px yanında 380px'lik sağ kolon (Qodi yorumu, dip–zirve analizi, popüler hisseler; aralarında 24px)
export default async function StockPage({ params }: { params: Promise<Params> }) {
  const page = resolve(await params);
  if (!page) notFound();
  const { list, stock } = page;

  // Ana sayfa kartlarındaki hisseler (endeksler ve açık olan hisse hariç)
  const popular = stocks.filter((s) => s.featured && !s.isIndex && s.symbol !== stock.symbol);
  const about = stock.isIndex ? null : getAbout(stock);

  // Şirket kartı (ana kolon): grafik, temel veriler, haberler, şirket hakkında
  const overview = (
    <>
      {/* Grafik başlığında sembol logosu (40px); yanında sembol (17/22 Medium) ve şirket adı (14/19, ikincil renk) */}
      <StockChart
        stock={stock}
        currency={!stock.isIndex}
        title={
          <div className="flex items-center gap-3">
            <SymbolAvatar symbol={stock.symbol} className="size-10 bg-background-muted" />
            <h1 className="flex flex-col">
              <span className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">
                {stock.symbol}
              </span>
              <span className="text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">{stock.name}</span>
            </h1>
          </div>
        }
      />

      <section aria-label="Temel veriler" className="mt-12">
        <InfoColumns columns={statColumns(stock)} />
      </section>

      <section aria-labelledby="haberler" className="mt-12">
        <div className="flex items-center justify-between gap-4">
          <h2 id="haberler" className={detailHeadingClass}>
            {stock.isIndex ? `${stock.name} Haberleri` : "Şirket Haberleri"}
          </h2>
          <a
            href="#tum-haberler"
            className="group inline-flex shrink-0 items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
          >
            Tümünü gör
            <ChevronRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
          </a>
        </div>
        <div className="mt-6">
          <NewsList items={getNews(stock).slice(0, 3)} />
        </div>
      </section>

      {/* Şirket Hakkında (hisselerde): tanıtım ve kuruluş / endeks / sektör / pazar */}
      {about && (
        <section aria-labelledby="sirket-hakkinda" className="mt-12">
          <h2 id="sirket-hakkinda" className={detailHeadingClass}>
            Şirket Hakkında
          </h2>
          <div className="mt-6">
            <StockAbout text={about.text} />
          </div>
          <InfoColumns
            className="mt-6"
            columns={[
              [
                ["Kuruluş", about.founded],
                ["Endeks", (stock.indices ?? []).join(", ") || "—"],
              ],
              [
                ["Sektör", stock.sector],
                ["Pazar", stock.market ?? "—"],
              ],
            ]}
          />
        </section>
      )}
    </>
  );

  // Kırıntı menü: ana sayfa / Piyasalar / gelinen liste (BIST 30, Canlı borsa …) / hisse (çerçevesiz; arama sekmelerin
  // sağında). Adım sınırı yok (kullanıcı isteği). Hisselerde sonuna bulunulan sekme eklenir (StockSections)
  const crumbs = [
    { label: "Piyasalar", href: "/piyasalar" },
    { label: list.label, href: marketListPath(list) },
    { label: stock.name, href: stockPath(stock.slug, list) },
  ];
  const breadcrumb = <MarketBreadcrumb plain items={crumbs} />;

  // Sağ kolon (380px, sadece Şirket kartı'nda)
  const aside = (
    <aside className="flex flex-col gap-6">
      <QodiComment stock={stock} />
      <RangeCard
        data={getRangeCard(stock)}
        variant="compact"
        title={<h2 className={asideTitleClass}>Dip-Zirve Analizi</h2>}
      />
      {/* Popüler Hisseler (Figma 5279:9654): 20px iç boşluk; başlık, 24px altında satırlar (aralarında 8px): soluk zemin,
          12px köşe, 14px iç boşluk; 32px logo, 8px yanında sembol (14/19 SemiBold) ve 3px altında ad (12/16, ikincil);
          sağda fiyat (14/19 Medium) ve 3px altında değişim (13/16 Geist Mono Medium) */}
      <section aria-labelledby="populer-hisseler" className={cn(asideCardClass, "flex flex-col gap-6 p-5")}>
        <h2 id="populer-hisseler" className={asideTitleClass}>
          Popüler Hisseler
        </h2>
        <ul className="flex flex-col gap-2">
          {popular.map((s) => {
            const up = s.change >= 0;
            return (
              <li key={s.symbol}>
                <a
                  href={stockPath(s.slug)}
                  className="flex items-center gap-2 rounded-[14px] bg-background-muted p-3.5 transition-colors hover:bg-background-secondary"
                >
                  <SymbolAvatar symbol={s.symbol} className="size-8 text-[11px]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground">
                      {s.symbol}
                    </span>
                    <span className="mt-[3px] block truncate text-xs leading-4 tracking-[-0.12px] text-foreground-secondary">
                      {s.name}
                    </span>
                  </span>
                  <span className="flex min-w-[71px] flex-col items-end gap-[3px] whitespace-nowrap">
                    <span className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground tabular-nums">
                      {price(s.price, true)}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[13px] leading-4 font-medium tabular-nums",
                        up ? "text-success" : "text-error"
                      )}
                    >
                      {up ? "+" : "−"}%{num2.format(Math.abs(s.change))}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );

  // Haberler bölümü (sol menü): hisseyle ilgili tüm haberler, Şirket kartı'ndaki haber satırlarıyla aynı tasarım
  const news = (
    <section aria-labelledby="tum-haberler-baslik">
      <h2 id="tum-haberler-baslik" className={detailHeadingClass}>
        {stock.isIndex ? `${stock.name} Haberleri` : "Şirket Haberleri"}
      </h2>
      <div className="mt-6">
        <NewsList items={getAllNews(stock)} />
      </div>
    </section>
  );

  return (
    <>
      <Navbar dark={DARK} muted />
      <main>
        <div data-theme={DARK ? "default" : "inverse"} className={cn(mutedSurfaceClass, "text-foreground")}>
          {stock.isIndex ? (
            // Endekslerde finansal tablo ve sekmeler yok: kırıntı menünün 32px altında şirket kartı + sağ kolon
            <div className={detailContainerClass}>
              {breadcrumb}
              <div className={cn(detailGridClass, detailColumnsClass)}>
                <article className="min-w-0">{overview}</article>
                {aside}
              </div>
            </div>
          ) : (
            <StockSections breadcrumb={crumbs} overview={overview} aside={aside} news={news} />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
