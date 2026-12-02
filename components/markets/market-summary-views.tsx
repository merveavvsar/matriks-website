"use client";

import { useMemo, useState } from "react";
import { FundsTable, SectorsTable } from "@/components/markets/market-summary-tables";
import { PillTabs } from "@/components/shared/pill-tabs";
import { matchesQuery, TableSearch } from "@/components/markets/table-search";
import type { Fund, SectorSummary } from "@/lib/markets-overview";
import { cn } from "@/lib/utils";

// Sektörler ve Yatırım fonları liste sayfaları: tablonun 16px üstünde (Figma 5929:36272) hap sekmeler (Piyasalar
// sayfasındaki kartların sekmeleriyle aynı seçenekler, kullanıcı isteği) ve karşısında tablo araması (Figma 5918:35963)
const toolbarClass = "flex h-11 items-center gap-3";

const DIRECTIONS = ["Yükselenler", "Düşenler"] as const;

/** Sektörler: Yükselenler (ortalama değişimi pozitif, büyükten küçüğe) / Düşenler (negatif, en çok düşenden) */
export function SectorsView({ sectors }: { sectors: SectorSummary[] }) {
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const rows = useMemo(
    () =>
      (tab === 0
        ? sectors.filter((s) => s.change > 0).sort((a, b) => b.change - a.change)
        : sectors.filter((s) => s.change < 0).sort((a, b) => a.change - b.change)
      ).filter((s) => matchesQuery(query, s.name)),
    [sectors, tab, query]
  );
  return (
    <>
      {/* Sektörler: sekmeler → tablo 20px (Figma 5912:27770) */}
      <div className={cn(toolbarClass, "mb-5")}>
        <PillTabs label="Sektör yönü" tabs={DIRECTIONS.map((label) => ({ label }))} active={tab} onSelect={setTab} />
        <TableSearch query={query} onQueryChange={setQuery} placeholder="Sektör ara" />
      </div>
      <SectorsTable sectors={rows} />
      {!rows.length && <p className="py-12 text-center text-sm text-foreground-muted">Sonuç bulunamadı.</p>}
    </>
  );
}

const PERIODS = [
  { label: "1 ay", key: "month" },
  { label: "3 ay", key: "quarter" },
  { label: "1 yıl", key: "year" },
] as const;

/** Yatırım fonları: seçili döneme göre getiriden büyükten küçüğe (varsayılan 1 ay, Figma 5929:36273) */
export function FundsView({ funds }: { funds: Fund[] }) {
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const key = PERIODS[tab].key;
  const rows = useMemo(
    () => [...funds].sort((a, b) => b[key] - a[key]).filter((f) => matchesQuery(query, f.code, f.name, f.type)),
    [funds, key, query]
  );
  return (
    <>
      {/* Fonlar: sekmeler → tablo 16px (Figma 5929:36272) */}
      <div className={cn(toolbarClass, "mb-4")}>
        <PillTabs label="Getiri dönemi" tabs={PERIODS.map(({ label }) => ({ label }))} active={tab} onSelect={setTab} />
        <TableSearch query={query} onQueryChange={setQuery} placeholder="Fon ara" />
      </div>
      <FundsTable funds={rows} />
      {!rows.length && <p className="py-12 text-center text-sm text-foreground-muted">Sonuç bulunamadı.</p>}
    </>
  );
}
