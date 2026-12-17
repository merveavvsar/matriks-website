import type { Metadata } from "next";
import { FaqSection } from "@/components/shared/faq-section";
import { CurrencyConverter } from "@/components/markets/currency-converter";
import { Footer } from "@/components/layout/footer";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { MarketsOverview, type MarketsOverviewData, type OverviewRow } from "@/components/markets/markets-overview";
import { Navbar } from "@/components/layout/navbar";
import { StockSearch } from "@/components/markets/stock-search";
import { marketFaqs } from "@/lib/faqs";
import { getMarketList, getMarketRows, marketListPath, stockPath, type MarketRow } from "@/lib/market-lists";
import {
  domesticQuotes,
  funds,
  getSectors,
  globalQuotes,
  quoteSeries,
  type OverviewQuote,
} from "@/lib/markets-overview";
import { detailContainerClass, mutedSurfaceClass } from "@/lib/stock-layout";

export const metadata: Metadata = {
  title: "Piyasalar — Matriks",
  description: "Borsa İstanbul, döviz, altın, emtia, sektörler ve fonlarda günün özeti.",
  alternates: { canonical: "/piyasalar" },
};

const listPath = (id: string) => {
  const list = getMarketList(id);
  return list ? marketListPath(list) : "/piyasalar";
};

const toRow = (r: MarketRow): OverviewRow => ({
  symbol: r.symbol,
  name: r.name,
  href: stockPath(r.slug),
  price: r.price,
  change: r.change,
  isIndex: r.isIndex,
  volume: r.volume,
});

const withSeries = (q: OverviewQuote) => ({ ...q, series: quoteSeries(q), href: q.slug ? stockPath(q.slug) : undefined });

const TOP = 5;

// Piyasalar genel bakış sayfası (/piyasalar): sembol detayıyla aynı açık tema ve 1232px'lik alan. Kırıntı menü, 32px
// altında başlık (35/44 SemiBold) ve kısa açıklama (ikincil renk), karşısında dikeyde ortalı döviz çevirici ve hisse
// arama; 32px altında bölümler (MarketsOverview; Figma 5892:9942). Başlık 24/30 SemiBold.
// Ayrıntılı listeler /piyasalar/{liste} sayfalarında.
export default function MarketsPage() {
  const rows = getMarketRows();
  const stocksOnly = rows.filter((r) => !r.isIndex);
  const sectors = getSectors();

  const data: MarketsOverviewData = {
    domestic: domesticQuotes.map(withSeries),
    global: globalQuotes.map(withSeries),
    mostTraded: [...stocksOnly].sort((a, b) => b.volume - a.volume).slice(0, TOP).map(toRow),
    // Ana endeksler önce (BIST 100, 30, 50), ardından sektör endeksleri
    indices: ["XU100", "XU030", "XU050", "XBANK", "XUSIN"]
      .map((s) => rows.find((r) => r.symbol === s))
      .filter((r): r is MarketRow => !!r)
      .map(toRow),
    gainers: stocksOnly.filter((r) => r.change > 0).sort((a, b) => b.change - a.change).slice(0, TOP).map(toRow),
    losers: stocksOnly.filter((r) => r.change < 0).sort((a, b) => a.change - b.change).slice(0, TOP).map(toRow),
    sectorsUp: sectors.filter((s) => s.change > 0).slice(0, TOP),
    sectorsDown: sectors
      .filter((s) => s.change < 0)
      .reverse()
      .slice(0, TOP),
    // Tüm fonlar: kart seçili getiri dönemine göre ilk 5'i gösterir
    funds,
    links: {
      mostTraded: listPath("canli-borsa"),
      indices: listPath("endeksler"),
      gainers: listPath("yukselenler"),
      losers: listPath("dusenler"),
      sectors: listPath("sektorler"),
      funds: listPath("yatirim-fonlari"),
    },
  };

  return (
    <>
      <Navbar muted />
      <main data-theme="inverse" className="bg-background text-foreground">
        {/* Soluk zeminli tam genişlik bölüm (Figma 5892:9939); kartlar beyaz */}
        <div className={mutedSurfaceClass}>
        <div className={detailContainerClass}>
          <MarketBreadcrumb plain items={[{ label: "Piyasalar" }]} />

          {/* Telefonda butonlar başlık ve açıklamanın altında; sm+ karşısında */}
          <header className="mt-8 flex flex-col gap-4 pb-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <h1 className="text-2xl leading-[30px] font-semibold tracking-[-1px] text-foreground">Piyasalar</h1>
              <p className="mt-2 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-muted">
                Borsa İstanbul, döviz, emtia, sektörler ve fonlarda günün özeti. Veriler 15 dakika gecikmelidir.
              </p>
            </div>
            {/* Döviz çevirici (kullanıcı isteği) aramanın 12px solunda; kurlar Piyasa özeti'ndeki Dolar/TL ve Euro/TL */}
            <div className="relative flex shrink-0 items-center gap-3">
              <CurrencyConverter
                rates={Object.fromEntries(
                  domesticQuotes
                    .filter((q) => q.symbol === "USDTRY" || q.symbol === "EURTRY")
                    .map((q) => [q.symbol.slice(0, 3), q.price])
                )}
              />
              <StockSearch outlined />
            </div>
          </header>

          <div className="mt-8">
            <MarketsOverview data={data} />
          </div>
        </div>
        </div>
        {/* Sık sorulan sorular (Figma 5892:9939 / 5907:27468): beyaz zeminli (üstteki bölüm soluk), ortalı görünüm, üstte
            ve altta 200px. "Tüm soruları gör" Eğitim > SSS sayfasına gider (kullanıcı isteği, 2026-12-16) */}
        <FaqSection
          centered
          id="sss"
          title="Sık sorulan sorular"
          description="Aradığınız cevabı bulamadınız mı?"
          link={{ label: "Tüm soruları gör", href: "/egitim/sikca-sorulan-sorular" }}
          items={marketFaqs}
        />
      </main>
      <Footer />
    </>
  );
}
