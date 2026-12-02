"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { Check, ChevronRight } from "lucide-react";
import {
  balanceSheet,
  capitalEvents,
  cashFlow,
  FINANCIAL_PERIODS as PERIODS,
  incomeStatement,
  type FinancialRow,
} from "@/lib/financials";
import { MarketBreadcrumb, type Crumb } from "@/components/markets/market-breadcrumb";
import { StockSearch } from "@/components/markets/stock-search";
import { RangeSelector, type ChartRange } from "@/components/ui/stock-chart-utils/chart-engine";
import {
  detailColumnsClass,
  detailContainerClass,
  detailGridClass,
  detailHeadingClass,
  pillTabClass,
  dataHeadRowClass,
  dataRowClass,
  dataScrollClass,
  dataTableClass,
} from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

type FinancialTable = {
  id: string;
  label: string;
  columns: string[];
  /** Düz tablo satırları (ilk hücre satır başlığı) */
  data?: string[][];
  /** Gerçek veri: iç içe kalemler (akordeon) */
  tree?: FinancialRow[];
  /** Çeyreklik/Yıllık seçici ve Konsolide kutusu (gelir tablosu) */
  periodOptions?: boolean;
};

// Tablo içerikleri lib/financials.ts'te (kullanıcının gönderdiği tablolardan).
const FINANCIALS: FinancialTable[] = [
  {
    id: "nakit-akisi",
    label: "Nakit akışı",
    columns: ["Kalem (₺)", ...PERIODS],
    tree: cashFlow,
  },
  {
    id: "gelir-tablosu",
    label: "Gelir tablosu",
    columns: ["Kalem (₺)", ...PERIODS],
    tree: incomeStatement,
    periodOptions: true,
  },
  {
    id: "bilanco",
    label: "Bilanço",
    columns: ["Kalem (₺)", ...PERIODS],
    tree: balanceSheet,
  },
  {
    id: "sermaye-temettu",
    label: "Sermaye artırımları ve temettüler",
    columns: capitalEvents.columns,
    data: capitalEvents.rows,
  },
];

function FinancialTableView({ table }: { table: FinancialTable }) {
  const [first, ...rest] = table.columns;
  return (
    <div className={dataScrollClass}>
      <table className={cn(dataTableClass, "min-w-[480px]")}>
        <thead>
          <tr className={dataHeadRowClass}>
            <th scope="col" className="text-left">
              {first}
            </th>
            {rest.map((c) => (
              <th key={c} scope="col" className="text-right">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(table.data ?? []).map(([head, ...cells], i) => (
            <tr key={`${head}-${i}`} className={cn(dataRowClass, "h-11")}>
              <th scope="row" className="text-left font-medium text-foreground tabular-nums">
                {head}
              </th>
              {cells.map((v, j) => (
                <td key={j} className="text-right text-foreground tabular-nums">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Akordeon tablolarda üst kategorilerin sol çizgi renkleri (Figma "Nakit akışı" 5952:41489): sırayla mavi (İşletme),
 *  yeşil (Yatırım), turuncu (Finansman); daha fazla kategori olan tablolarda lavanta ve altın ile devam eder */
const CATEGORY_LINES = ["border-l-primary", "border-l-success", "border-l-warning", "border-l-lavender-500", "border-l-gold-400"];
/** Kategoriler arasındaki / sonrasındaki alt kalemsiz üst satırların grubu ("Diğerleri"): soluk çizgi */
const REST_LINE = "border-l-foreground-dimmed";

type TreeGroup = { line: string | null; indices: number[] };

/** Üst satırları gruplara ayırır: baştaki alt kalemsiz satırlar (çizgisiz), her kategori ayrı grup, kategoriler arasındaki
 *  / sonrasındaki alt kalemsiz satırlar birlikte "Diğerleri" grubu */
function groupTopRows(rows: FinancialRow[]): TreeGroup[] {
  const groups: TreeGroup[] = [];
  let categories = 0;
  rows.forEach((row, i) => {
    if (row.children?.length) {
      groups.push({ line: CATEGORY_LINES[categories++ % CATEGORY_LINES.length], indices: [i] });
      return;
    }
    const last = groups[groups.length - 1];
    const line = categories === 0 ? null : REST_LINE;
    if (last && last.line === line && !rows[last.indices[0]].children?.length) last.indices.push(i);
    else groups.push({ line, indices: [i] });
  });
  return groups;
}

/**
 * Akordeon tablo (Nakit akışı, Gelir tablosu, Bilanço; Figma 5952:41489): alt kalemi olan satırlar chevron ile açılıp
 * kapanır; başta tümü açık. Kategorizasyon görünür olsun diye üst satırlar gruplanır ve gruplar arasında 24px boşluk
 * bırakılır; her grubun tüm satırlarında solda 1px çizgi (kategori renginde, "Diğerleri" grubunda soluk, baştaki grupta
 * yok). Tablo kabı Background Primary, satırlar Background Secondary; satırlar altta 1px çizgili.
 * - Üst satırlar (kategori ve diğerleri): 14/19 SemiBold ana renk, değerler de SemiBold ana renk.
 * - 1. seviye: Medium ikincil (değerler de); 2. seviye: Medium soluk; 3. seviye ve altı: Regular soluk.
 * - Satırlar üstte ve altta 20px; her seviye 26px içeride (6 + 26 × seviye), metnin solunda her zaman 20px'lik chevron
 *   yeri ve 12px boşluk. İlk kolon 420px, dönem kolonları eşit.
 */
function FinancialTreeView({ table }: { table: FinancialTable }) {
  const rows = table.tree ?? [];
  const [first, ...rest] = table.columns;

  // Başta tüm kalemler açık (Figma 5952:41489)
  const [open, setOpen] = useState<Set<string>>(() => {
    const keys: string[] = [];
    const walk = (list: FinancialRow[], prefix: string) =>
      list.forEach((row, i) => {
        const key = prefix ? `${prefix}.${i}` : String(i);
        if (row.children?.length) {
          keys.push(key);
          walk(row.children, key);
        }
      });
    walk(rows, "");
    return new Set(keys);
  });
  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const tone = (depth: number) =>
    depth === 0
      ? "font-semibold text-foreground"
      : depth === 1
        ? "font-medium text-foreground-secondary"
        : depth === 2
          ? "font-medium text-foreground-muted"
          : "text-foreground-muted";

  const renderRow = (row: FinancialRow, key: string, depth: number, line: string | null): ReactNode[] => {
    const hasChildren = !!row.children?.length;
    const isOpen = open.has(key);
    return [
      <tr key={key} className="bg-background-secondary [&>*]:border-b [&>*]:border-b-secondary-border">
        <th
          scope="row"
          className={cn("py-5 pr-1.5 text-left font-normal", line && cn("border-l", line))}
          style={{ paddingLeft: 6 + depth * 26 }}
        >
          <span className="flex items-start gap-3">
            {hasChildren ? (
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={`${row.label}: alt kalemleri ${isOpen ? "gizle" : "göster"}`}
                onClick={() => toggle(key)}
                className={cn(
                  // Ok, satırın başlığıyla aynı renkte (kullanıcı isteği)
                  "-my-px grid size-5 shrink-0 cursor-pointer place-items-center rounded-[6px] transition-colors hover:bg-background-muted",
                  depth === 0 ? "text-foreground" : depth === 1 ? "text-foreground-secondary" : "text-foreground-muted"
                )}
              >
                <ChevronRight
                  strokeWidth={1.75}
                  className={cn("size-5 transition-transform duration-200", isOpen && "rotate-90")}
                />
              </button>
            ) : (
              <span aria-hidden="true" className="size-5 shrink-0" />
            )}
            <span className={tone(depth)}>{row.label}</span>
          </span>
        </th>
        {row.values.map((v, j) => (
          <td
            key={j}
            className={cn("py-5 text-right whitespace-nowrap tabular-nums", v === "-" ? "text-foreground-muted" : tone(depth))}
          >
            {v === "-" ? "—" : v}
          </td>
        ))}
      </tr>,
      ...(hasChildren && isOpen
        ? row.children!.flatMap((child, i) => renderRow(child, `${key}.${i}`, depth + 1, line))
        : []),
    ];
  };

  const groups = groupTopRows(rows);
  const colCount = table.columns.length;

  return (
    <div className={dataScrollClass}>
      {/* Tablo kabı açık zeminli (Background Primary): gruplar arasındaki 24px boşluk beyaz görünür; satırlar ve başlık
          Background Secondary (Figma 5952:42210) */}
      <table className={cn(dataTableClass, "min-w-[860px] table-fixed bg-background")}>
        <colgroup>
          <col className="w-[420px]" />
          {rest.map((c) => (
            <col key={c} />
          ))}
        </colgroup>
        <thead>
          <tr className={dataHeadRowClass}>
            <th scope="col" className="text-left">
              {first}
            </th>
            {rest.map((c) => (
              <th key={c} scope="col" className="text-right">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((g, gi) => (
          <Fragment key={g.indices[0]}>
            {/* Gruplar arasında 24px boşluk */}
            {gi > 0 && (
              <tbody aria-hidden="true">
                <tr>
                  <td colSpan={colCount} className="h-6 !p-0" />
                </tr>
              </tbody>
            )}
            <tbody>{g.indices.flatMap((i) => renderRow(rows[i], String(i), 0, g.line))}</tbody>
          </Fragment>
        ))}
      </table>
    </div>
  );
}

const PERIOD_TYPES = [
  { label: "Çeyreklik", name: "Çeyreklik" },
  { label: "Yıllık", name: "Yıllık" },
] as const satisfies ChartRange[];
type PeriodType = (typeof PERIOD_TYPES)[number]["label"];

/** Gelir tablosu üstündeki seçenekler: Konsolide kutusu + en sağda Çeyreklik/Yıllık segmentli seçici.
 *  TODO: Şimdilik sadece çeyreklik + konsolide veri var; diğer görünümler veri gelene kadar boş durum gösterir. */
function PeriodOptionsView({ table, title }: { table: FinancialTable; title: ReactNode }) {
  const [period, setPeriod] = useState<PeriodType>("Çeyreklik");
  const [consolidated, setConsolidated] = useState(true);
  const hasData = period === "Çeyreklik" && consolidated;

  return (
    <div>
      {/* Başlık solda; karşısında Konsolide kutusu ve en sağda Çeyreklik/Yıllık seçici */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        {title}
        <div className="flex flex-wrap items-center gap-5">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm leading-5 text-foreground select-none">
            <input
              type="checkbox"
              checked={consolidated}
              onChange={(e) => setConsolidated(e.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="grid size-4 place-items-center rounded-[4px] border border-primary-border text-white transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-strong [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            Konsolide
          </label>

          {/* Şirket kartındaki grafik aralığı seçicisiyle aynı bileşen; en sağda */}
          <RangeSelector
            label="Dönem türü"
            ranges={PERIOD_TYPES}
            value={period}
            onChange={(v) => setPeriod(v as PeriodType)}
          />
        </div>
      </div>

      <div className="mt-6">
        {hasData ? (
          <FinancialTreeView table={table} />
        ) : (
          <p className="border-y border-secondary-border py-12 text-center text-sm leading-5 text-foreground-muted">
            {period} {consolidated ? "konsolide" : "solo"} veriler henüz
            eklenmedi.
          </p>
        )}
      </div>
    </div>
  );
}

type Section = { id: string; label: string };
const OVERVIEW_ID = "sirket-karti";
const NEWS_ID = "tum-haberler";
// Hisseyle ilgili tüm haberler (Şirket Kartı'ndaki "Tümünü gör" de buraya gelir: #tum-haberler)
const SECTIONS: Section[] = [
  { id: OVERVIEW_ID, label: "Şirket kartı" },
  ...FINANCIALS.map(({ id, label }) => ({ id, label })),
  { id: NEWS_ID, label: "Haberler" },
];
const ALL_IDS = SECTIONS.map((s) => s.id);
// Temel analiz raporu (her sekmede aramanın solunda, Figma "Text Link" 5812:6902). TODO: Rapor dosyası/linki geçici
const REPORT = { label: "Temel analiz raporu", href: "#temel-analiz-raporu" };

/** İndirme ikonu (Figma "download-01"): 20px, 1.5px çizgi */
function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3.33333 16.9856C3.67059 17.315 4.12801 17.5 4.60496 17.5H15.395C15.872 17.5 16.3294 17.315 16.6667 16.9856M10.001 2.5V12.4521M5.89049 8.64941L10.001 12.4521L14.1115 8.64941" />
    </svg>
  );
}

const tabClass = pillTabClass;

// Sembol detay bölümleri: Şirket Kartı, finansal tablolar, Haberler. Kırıntı menünün 32px altında yatay sekmeler
// (aralarında 12px; sığmazsa yatay kayar) ve en sağda hisse arama (Figma "Tabs 4 search", 5802:6699); 44px altında
// içerik. Sağ kolon (Qodi, dip–zirve, popüler hisseler) sadece Şirket Kartı'nda; diğer bölümler alanın tamamını kullanır.
// Seçim adres çubuğundaki #hash ile paylaşılabilir. Kırıntı menünün sonunda bulunulan sekme yazar (kullanıcı isteği:
// "Tüpraş / Şirket kartı"); sembol adımı sekmesiz sayfaya (Şirket kartı) götürür.
export function StockSections({
  breadcrumb,
  overview,
  aside,
  news,
}: {
  /** Kırıntı menü adımları (Piyasalar / liste / sembol); bulunulan sekme sona eklenir */
  breadcrumb: Crumb[];
  overview: ReactNode;
  aside: ReactNode;
  news: ReactNode;
}) {
  const [active, setActive] = useState(OVERVIEW_ID);
  const table = FINANCIALS.find((t) => t.id === active);

  // Adresteki #bölüm ile açılış ve sayfa içi #bölüm linkleri (ör. "Tümünü gör" → #tum-haberler)
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      if (ALL_IDS.includes(hash)) {
        setActive(hash);
        window.scrollTo({ top: 0 });
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const select = (id: string) => {
    setActive(id);
    window.history.replaceState(null, "", id === OVERVIEW_ID ? window.location.pathname : `#${id}`);
    // Bölüm değişince içerik yüksekliği değişir; sayfanın başına dön
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isOverview = active === OVERVIEW_ID;

  return (
    <div className={detailContainerClass}>
      <MarketBreadcrumb
        plain
        items={[...breadcrumb, { label: SECTIONS.find((s) => s.id === active)?.label ?? SECTIONS[0].label }]}
      />

      <div className="mt-8 flex h-11 items-center gap-3">
        <nav
          aria-label="Sembol bölümleri"
          className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-current={active === s.id ? "page" : undefined}
              onClick={() => select(s.id)}
              className={tabClass(active === s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        {/* Sağ grup: rapor linki (her sekmede) (14/19, ana renk, 4px yanında indirme ikonu), 10px yanında arama.
            TODO: rapor dosyası gelince href'e dosya adresi ve `download` eklenecek */}
        <div className="flex shrink-0 items-center gap-2.5">
          {/* Her sekmede görünür (kullanıcı isteği); telefonda sadece ikon */}
          <a
            href={REPORT.href}
            aria-label={REPORT.label}
            className="inline-flex items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] whitespace-nowrap text-primary transition-opacity hover:opacity-80"
          >
            <span className="hidden md:inline">{REPORT.label}</span>
            <DownloadIcon className="size-5" />
          </a>
          <StockSearch outlined />
        </div>
      </div>

      <div className={cn(detailGridClass, "mt-11", isOverview && detailColumnsClass)}>
        <article className="min-w-0">
          {table ? (
            <section aria-labelledby="finansal-baslik">
              {table.periodOptions ? (
                <PeriodOptionsView
                  table={table}
                  title={
                    <h2 id="finansal-baslik" className={detailHeadingClass}>
                      {table.label}
                    </h2>
                  }
                />
              ) : (
                <>
                  <h2 id="finansal-baslik" className={detailHeadingClass}>
                    {table.label}
                  </h2>
                  <div className="mt-6">
                    {table.tree ? <FinancialTreeView table={table} /> : <FinancialTableView table={table} />}
                  </div>
                </>
              )}
            </section>
          ) : active === NEWS_ID ? (
            news
          ) : (
            overview
          )}
        </article>

        {/* Sağ kolon sadece Şirket Kartı'nda */}
        {isOverview && <Fragment key="aside">{aside}</Fragment>}
      </div>
    </div>
  );
}
