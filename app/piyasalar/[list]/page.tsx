import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { FaqSection } from "@/components/shared/faq-section";
import { Footer } from "@/components/layout/footer";
import { MarketsView } from "@/components/markets/markets-view";
import { Navbar } from "@/components/layout/navbar";
import { marketFaqs } from "@/lib/faqs";
import { getMarketList, getMarketRows, MARKET_LISTS, marketListPath, stockPath } from "@/lib/market-lists";
import { getRangeCard, getStock, stocks } from "@/lib/stock-data";
import { mutedSurfaceClass } from "@/lib/stock-layout";

type Params = { list: string };

export const dynamicParams = false;

// Liste sayfaları + eski sembol adresleri (/piyasalar/thyao → kanonik /piyasalar/bist-30/thyao yönlendirmesi)
export function generateStaticParams(): Params[] {
  return [...MARKET_LISTS.map((l) => ({ list: l.id })), ...stocks.map((s) => ({ list: s.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const list = getMarketList((await params).list);
  return list ? { title: `${list.label} — Matriks`, alternates: { canonical: marketListPath(list) } } : {};
}

// Piyasalar liste sayfası (BIST 30, Yükselen hisseler, Sektörler …): hisse detay sayfasıyla aynı açık tema ve bileşen
// dili. Kırıntı menü (Piyasalar'a döner), başlık + paylaş, BIST listelerinde endeks kartları, liste tablosu.
export default async function MarketListPage({ params }: { params: Promise<Params> }) {
  const { list: id } = await params;
  const list = getMarketList(id);
  if (!list) {
    if (getStock(id)) permanentRedirect(stockPath(id));
    notFound();
  }

  // Endeks (dip–zirve) kartları: BIST listelerinde gösterilir
  const cards = list.bist ? [getRangeCard(getStock("xu100")!), getRangeCard(getStock("xu030")!)] : [];

  return (
    <>
      <Navbar muted />
      <main>
        <div data-theme="inverse" className="bg-background text-foreground">
          {/* Soluk zeminli tam genişlik bölüm (Figma 5903:19851 …); kartlar beyaz, tablolar zeminle aynı */}
          <div className={mutedSurfaceClass}>
            <MarketsView rows={getMarketRows()} cards={cards} list={list} />
          </div>
          {/* Sık sorulan sorular (kullanıcı isteği; Piyasalar sayfasındakiyle aynı bölüm ve sorular): bölümlerin detay
              sayfalarında footer'ın üstünde, beyaz zeminli (üstteki bölüm soluk). Not: Figma'daki detay sayfalarında
              (5903:19851 …) SSS yok. "Tüm soruları gör" Eğitim > SSS sayfasına gider (kullanıcı isteği, 2026-12-16) */}
          {list.faq && (
            <FaqSection
              centered
              id="sss"
              title="Sık sorulan sorular"
              description="Aradığınız cevabı bulamadınız mı?"
              link={{ label: "Tüm soruları gör", href: "/egitim/sikca-sorulan-sorular" }}
              items={marketFaqs}
            />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
