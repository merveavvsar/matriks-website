import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import type { OverviewRow } from "@/components/markets/markets-overview";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { Navbar } from "@/components/layout/navbar";
import { NewsPage, type NewsPageData } from "@/components/news/news-page";
import { NewsSearch } from "@/components/news/news-search";
import { getMarketList, getMarketRows, marketListPath, stockPath, type MarketRow } from "@/lib/market-lists";
import { allNews, companyNews, modelPortfolioTop, sectorNews, stamp } from "@/lib/news";
import { stocks } from "@/lib/stock-data";

export const metadata: Metadata = {
  title: "Matriks Haber — Matriks",
  description:
    "Piyasa, ekonomi, şirket ve sektör haberleri; son dakika gelişmeleri, aracı kurum önerileri ve raporlar.",
  alternates: { canonical: "/haberler" },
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
});

// Matriks Haber sayfası (/haberler; navbar → Eğitim → Haber). Açık tema; Matriks TV ve özel haberler koyu bölümler.
// Kırıntı menü (sembol detayındaki gibi çerçevesiz: ev / Haberler), 32px altında başlık (35/44 SemiBold) + açıklama,
// karşısında tarih ve hisse araması; altında NewsPage bölümleri
/** "18.11.2026 · 11:04" → sıralama anahtarı "2026.11.18 11:04" */
const sortKey = (time: string) => {
  const [d, m, y, hh = "00", mm = "00"] = stamp(time).match(/\d+/g) ?? [];
  return `${y}.${m}.${d} ${hh}:${mm}`;
};

export default function HaberlerPage() {
  const rows = getMarketRows().filter((r) => !r.isIndex);
  const data: NewsPageData = {
    gainers: rows
      .filter((r) => r.change > 0)
      .sort((a, b) => b.change - a.change)
      .slice(0, 5)
      .map(toRow),
    losers: rows
      .filter((r) => r.change < 0)
      .sort((a, b) => a.change - b.change)
      .slice(0, 5)
      .map(toRow),
    gainersHref: listPath("yukselenler"),
    losersHref: listPath("dusenler"),
    // Hisse adı ve günlük değişim sitedeki hisse verisinden (yoksa ad = sembol, değişim yok)
    indexChanges: Object.fromEntries(
      sectorNews.map((sec) => [sec.index, stocks.find((x) => x.symbol === sec.index)?.change ?? 0])
    ),
    stockNames: Object.fromEntries(
      modelPortfolioTop.map((m) => [m.symbol, stocks.find((x) => x.symbol === m.symbol)?.name ?? m.symbol])
    ),
    companyNews: companyNews.map((n) => {
      const s = stocks.find((x) => x.symbol === n.symbol);
      return { ...n, name: s?.name ?? n.symbol, change: s ? s.change : null };
    }),
  };

  return (
    <>
      {/* Navbar zemini sayfayla aynı soluk zemin (Figma güncellemesi, 2026-12-10) */}
      <Navbar muted="zemin" />
      <main data-theme="inverse" className="bg-background text-foreground">
        <NewsPage
          data={data}
          header={
            <>
              <MarketBreadcrumb plain items={[{ label: "Haberler" }]} />
              <header className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <h1 className="text-[35px] leading-[44px] font-semibold tracking-[-1px] text-foreground">
                    Matriks Haber
                  </h1>
                  {/* Açıklama 15/23 (Figma güncellemesi, 2026-12-10; önce 15/20) */}
                  <p className="mt-2 text-[15px] leading-[23px] tracking-[-0.15px] text-foreground-muted">
                    Piyasa, ekonomi ve şirket gündemi; son dakika gelişmeleri, analizler ve aracı kurum raporları.
                  </p>
                </div>
                {/* Sağ grup: tarih + 16px yanında haber araması (sembol detayındaki aramayla aynı görünüm; hisse değil haber
                    arar, kullanıcı isteği; en yeniden eskiye). TODO: Tarih sabit (veri anlık görüntüsüyle aynı gün) */}
                <div className="flex shrink-0 items-center gap-4">
                  <p className="font-mono text-[13px] leading-4 text-foreground-muted">18 Kasım 2026, Çarşamba</p>
                  <NewsSearch
                    items={allNews()
                      .map(({ title, category, time, href }) => ({ title, category, time, href }))
                      .sort((a, b) => sortKey(b.time).localeCompare(sortKey(a.time)))}
                  />
                </div>
              </header>
            </>
          }
        />
      </main>
      <Footer />
    </>
  );
}
