import { RangeCard } from "@/components/markets/index-card";
import { QodiBanner } from "@/components/markets/qodi-banner";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { FundsView, SectorsView } from "@/components/markets/market-summary-views";
import { MarketsTable } from "@/components/markets/markets-table";
import { ShareButton } from "@/components/markets/share-button";
import type { MarketList, MarketRow } from "@/lib/market-lists";
import { funds, getSectors } from "@/lib/markets-overview";
import type { RangeCardData } from "@/lib/stock-data";
import { detailContainerClass } from "@/lib/stock-layout";

// Piyasalar liste sayfası (/piyasalar/{liste}; her liste SEO için ayrı sayfa). Sol menü kalktı (kullanıcı isteği):
// listelere /piyasalar genel bakış sayfasındaki bölümlerden gelinir, kırıntı menü oraya döner. Sembol detayıyla aynı
// 1232px'lik alan (Figma "Section: Canlı Borsa" 5903:19854): kırıntı menü, başlık + paylaş, Qodi bandı, BIST
// listelerinde endeks (dip–zirve) kartları, tablo; aralarında 32px (Figma 5903:19856). Başlık 24/30 SemiBold.
export function MarketsView({ rows, cards, list }: { rows: MarketRow[]; cards: RangeCardData[]; list: MarketList }) {
  return (
    <div className={detailContainerClass}>
      <MarketBreadcrumb plain items={[{ label: "Piyasalar", href: "/piyasalar" }, { label: list.label }]} />

      {/* Başlık (Figma 5903:19857): 24/30 SemiBold, 8px altında açıklama (14/19 Medium, soluk), altta 10px; karşısında
          dikeyde ortalı Paylaş */}
      <header className="mt-8 flex flex-wrap items-center justify-between gap-4 pb-2.5">
        <div className="min-w-0">
          <h1 className="text-2xl leading-[30px] font-semibold tracking-[-1px] text-foreground">{list.label}</h1>
          {list.description && (
            <p className="mt-2 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-muted">{list.description}</p>
          )}
        </div>
        <ShareButton title={`${list.label} — Matriks`} />
      </header>

      {/* Qodi bandı (Figma 5905:22682): Piyasalar bölümlerinin detay sayfalarında (SSS'si olan listeler) başlığın 32px
          altında (Figma 5918:35921; kullanıcı isteği: başlığın altında); sonraki bölüm 32px altında */}
      {list.faq && <QodiBanner topic={list.label} className="mt-8" />}

      {/* Endeks (dip–zirve) kartları sadece BIST listelerinde; başlığın (ya da Qodi bandının) 32px altında, aralarında 24px */}
      {list.bist && (
        <section aria-label="Endeksler" className="mt-8 grid gap-6 lg:grid-cols-2">
          {cards.map((c) => (
            <RangeCard key={c.symbol} data={c} />
          ))}
        </section>
      )}

      <section aria-label={list.label} className="mt-8">
        {list.kind === "sectors" ? (
          <SectorsView sectors={getSectors()} />
        ) : list.kind === "funds" ? (
          <FundsView funds={funds} />
        ) : (
          <MarketsTable rows={rows} listId={list.id} />
        )}
        {/* Açıklaması olan listelerde gecikme / tarih notu başlığın altında; diğerlerinde tablonun altında */}
        {!list.description && (
          <p className="mt-4 text-[13px] text-foreground-muted">
            {list.kind === "funds" ? "Fon verileri 17.11.2026 tarihlidir." : "Veriler 15 dakika gecikmelidir."}
          </p>
        )}
      </section>
    </div>
  );
}
