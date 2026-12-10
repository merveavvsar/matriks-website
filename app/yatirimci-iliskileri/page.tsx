import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SymbolAvatar } from "@/components/shared/symbol-avatar";
import { StockChart } from "@/components/ui/stock-chart";
import { IrHeader } from "@/components/yatirimci/ir-header";
import {
  StatColumns,
  type StatRow as Row,
} from "@/components/yatirimci/ir-stat-columns";
import { stockPath } from "@/lib/market-lists";
import { getRangeCard, getSeries, getStock } from "@/lib/stock-data";
import { IR_BASE, irSections, MTRKS_SHARES } from "@/lib/yatirimci-iliskileri";

const section = irSections[0];

export const metadata: Metadata = {
  title: "Yatırımcı ilişkileri — Borsa bilgileri — Matriks",
  description: section.description,
  alternates: { canonical: IR_BASE },
};

const num2 = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const num0 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

// TODO: Göstergeler sitedeki geçici MTRKS serisinden (lib/stock-data.ts); gerçek veri servisine bağlanınca güncellenir
// Borsa bilgileri (/yatirimci-iliskileri; bölümün giriş sayfası, mevcut sitedeki gibi): MTRKS grafiği (sitedeki sembol
// grafiği), 48px altında temel veriler ve MTRKS sembol sayfasına bağlantı. BİST yasal notu footer'da
export default function IrStockPage() {
  const stock = getStock("mtrks");
  if (!stock) notFound();
  const card = getRangeCard(stock);
  const { intraday } = getSeries(stock);
  const range = (r: { low: number; high: number }) =>
    `${num2.format(r.low)} - ${num2.format(r.high)}`;

  const columns: Row[][] = [
    [
      ["Açılış", num2.format(intraday[0].value)],
      ["Önceki kapanış", num2.format(card.prevClose)],
      ["Günlük aralık", range(card.ranges.gunluk)],
      ["Yıllık aralık", range(card.ranges.yillik)],
    ],
    [
      ["Hacim (₺)", num0.format(card.volume)],
      ["İşlem adedi", num0.format(card.trades)],
      ["Piyasa değeri (₺)", num0.format(stock.price * MTRKS_SHARES)],
      ["Ağırlıklı ortalama", num2.format(card.ranges.gunluk.avg)],
    ],
  ];

  return (
    <>
      <IrHeader
        crumbs={[{ label: "Yatırımcı ilişkileri" }]}
        title={section.title}
        description={section.description}
      />

      <div className="mt-10">
        <StockChart
          stock={stock}
          title={
            <div className="flex items-center gap-3">
              <SymbolAvatar
                symbol={stock.symbol}
                className="size-10 bg-background-muted"
              />
              <h2 className="flex flex-col">
                <span className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">
                  {stock.symbol}
                </span>
                <span className="text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">
                  {stock.name}
                </span>
              </h2>
            </div>
          }
        />
      </div>

      <section aria-label="Temel veriler" className="mt-12">
        <StatColumns columns={columns} />
        <a
          href={stockPath(stock.slug)}
          className="mt-6 inline-flex items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
        >
          MTRKS sayfasında incele
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-5"
          />
        </a>
      </section>
    </>
  );
}
