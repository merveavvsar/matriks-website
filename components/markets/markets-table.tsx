"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SymbolAvatar } from "@/components/shared/symbol-avatar";
import { DEFAULT_MARKET_LIST, getMarketList, stockPath, type MarketRow } from "@/lib/market-lists";
import { PillTabs } from "@/components/shared/pill-tabs";
import { matchesQuery, TableSearch } from "@/components/markets/table-search";
import { dataHeadRowClass, dataRowClass, dataScrollClass, dataTableClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num0 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

// Piyasalar liste sayfasındaki tablo: listenin satırları; satıra tıklayınca sembolün bu listenin
// altındaki detay sayfası (kırıntı menüde liste adı görünür).
// Liste kimlikle gelir (liste nesnesindeki filtre/sıralama fonksiyonları sunucudan istemciye geçirilemez).
export function MarketsTable({ rows, listId, className }: { rows: MarketRow[]; listId: string; className?: string }) {
  const router = useRouter();
  const list = getMarketList(listId) ?? DEFAULT_MARKET_LIST;
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const tabFilter = list.tabs?.[tab]?.filter;
  const visible = useMemo(
    () =>
      list.filter
        ? rows
            .filter((r) => list.filter!(r) && (!tabFilter || tabFilter(r)))
            .filter((r) => matchesQuery(query, r.symbol, r.name))
            .sort(list.sort ?? ((a, b) => a.symbol.localeCompare(b.symbol, "tr")))
        : [],
    [rows, list, tabFilter, query]
  );

  return (
    <div className={className}>
      {/* Araç satırı (sembol detayındaki "Tabs 4 search" düzeni): solda hap sekmeler (Canlı borsa: BIST 30 / 100 / Tüm /
          Diğer; aralarında 12px, sığmazsa yatay kayar), karşısında yalnızca bu tabloda arayan arama: 44px çerçeveli
          daire; tıklanınca aynı yükseklikte hap arama kutusuna açılır (sembol veya ada göre süzer, Esc / X kapatır).
          Tablonun 16px üstünde (Figma 5907:23374) */}
      {list.filter && (list.tabs || list.linkTabs || !list.noSearch) && (
        <div className="mb-4 flex h-11 items-center gap-3">
          {list.tabs ? (
            <PillTabs label={`${list.label} listesi`} tabs={list.tabs} active={tab} onSelect={setTab} />
          ) : list.linkTabs ? (
            <PillTabs
              label="Hisse yönü"
              tabs={list.linkTabs.map((t) => ({ label: t.label, href: `/piyasalar/${t.listId}` }))}
              active={list.linkTabs.findIndex((t) => t.listId === list.id)}
            />
          ) : (
            <div className="flex-1" />
          )}
          {!list.noSearch && <TableSearch query={query} onQueryChange={setQuery} placeholder="Hisse ara" />}
        </div>
      )}
      {/* Tablo (Figma "Table" 5907:26522): başlık satırı 44px (altta çizgi); satırlar 60px. Hisse kolonu 220px (28px logo, 12px yanında
          sembol 14/19 SemiBold ve 2px altında ad 12/16 ikincil), Fark % 140px, Zaman 120px, diğerleri eşit; değerler
          14/19 Regular ana renk, fark yön renginde, zaman soluk */}
      <div className={dataScrollClass}>
        <table className={cn(dataTableClass, "min-w-[880px] table-fixed")}>
          <colgroup>
            <col className="w-[220px]" />
            <col />
            <col className="w-[140px]" />
            <col />
            <col />
            <col />
            <col className="w-[120px]" />
          </colgroup>
          <thead>
            <tr className={dataHeadRowClass}>
              <th scope="col" className="text-left">
                {list.firstColumn ?? "Hisse"}
              </th>
              {["Son fiyat", "Fark %", "Günlük en düşük", "Günlük en yüksek", "Hacim (₺)", "Zaman"].map((c) => (
                <th key={c} scope="col" className="truncate text-right">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => {
              const up = r.change >= 0;
              return (
                <tr
                  key={r.symbol}
                  onClick={() => router.push(stockPath(r.slug, list))}
                  className={cn(dataRowClass, "group h-[60px] cursor-pointer transition-colors hover:bg-background-muted")}
                >
                  <th scope="row" className="py-2 text-left font-normal">
                    <a
                      href={stockPath(r.slug, list)}
                      className="flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Sembol logosu ya da baş harfler: soluk zeminli (iki satır renginde de seçilir), satır hover'ında beyaza geçer */}
                      <SymbolAvatar
                        symbol={r.symbol}
                        className="size-7 bg-background-muted text-[10px] transition-colors group-hover:bg-background"
                      />
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="truncate font-semibold text-foreground">{r.symbol}</span>
                        <span className="truncate text-xs leading-4 tracking-[-0.12px] text-foreground-secondary">
                          {r.name}
                        </span>
                      </span>
                    </a>
                  </th>
                  <td className="text-right text-foreground tabular-nums">{num2.format(r.price)}</td>
                  <td className={cn("text-right tabular-nums", up ? "text-success" : "text-error")}>
                    {up ? "+" : "−"}%{num2.format(Math.abs(r.change))}
                  </td>
                  <td className="text-right text-foreground tabular-nums">{num2.format(r.low)}</td>
                  <td className="text-right text-foreground tabular-nums">{num2.format(r.high)}</td>
                  <td className="text-right text-foreground tabular-nums">{num0.format(r.volume)}</td>
                  <td className="text-right text-foreground-muted tabular-nums">{r.time}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!visible.length && (
          <p className="py-12 text-center text-sm text-foreground-muted">
            {list.filter
              ? query.trim()
                ? `“${query.trim()}” için sonuç bulunamadı.`
                : "Bu listede hisse yok."
              : `${list.label} verileri yakında eklenecek.`}
          </p>
        )}
      </div>
    </div>
  );
}
