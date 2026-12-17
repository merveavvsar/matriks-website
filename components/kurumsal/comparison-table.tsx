import { cn } from "@/lib/utils";

// Ürün karşılaştırma tablosu (HFT sayfasında eski sitedeki "Hangi HFT platformu size uygun?"). Sade ve okunaklı
// (kullanıcı isteği, 2026-12-09; referans: Givingli'nin özellik karşılaştırma tablosu): açık gri zeminli bölümde ortada
// başlık, altında beyaz, yuvarlak köşeli, ince kenarlıklı tek kart. Başlık satırında mono, küçük ve soluk sütun adları;
// satırlar yalnızca ince yatay çizgilerle ayrılır (dikey çizgi ve sütun zemini yok). Özellik adı normal ağırlıkta,
// vurgulanan ürünün (highlight) değerleri koyu ve önünde küçük onay işaretiyle, diğer ürünün değerleri ikincil renkte.
// Dar ekranda tablo yatay kayar (en az 720px).

export type ComparisonColumn = {
  title: string;
  /** Değerleri koyu ve onay işaretli gösterilen sütun */
  highlight?: boolean;
};

export type ComparisonRow = { label: string; values: string[] };

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-primary">
      <path
        d="M3.5 8.5l3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Tablonun kendisi (kenarlıklı kart). Bölümün içinde ve Qodi cevaplarında (compact: dar alanlar için küçük yazı ve
 *  boşluk; kullanıcı isteği, 2026-12-09) kullanılır */
export function ComparisonCard({
  columns,
  rows,
  compact,
  className,
}: {
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-secondary-border bg-background", className)}>
      <table className="w-full table-fixed border-collapse text-left">
        <colgroup>
          <col className={compact ? "w-[30%]" : "w-[24%]"} />
          {columns.map((c) => (
            <col key={c.title} />
          ))}
        </colgroup>
        <thead>
          <tr className="border-b border-secondary-border">
            {["Özellik", ...columns.map((c) => c.title)].map((t) => (
              <th
                key={t}
                scope="col"
                className={cn(
                  "align-bottom font-mono text-xs leading-4 font-normal tracking-[0.02em] text-foreground-muted",
                  compact ? "px-3 py-3" : "px-6 py-4 md:px-8"
                )}
              >
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-secondary-border first:border-t-0">
              <th
                scope="row"
                className={cn(
                  "align-top font-normal text-foreground",
                  compact ? "px-3 py-3 text-[13px] leading-[18px]" : "px-6 py-5 text-[15px] leading-[22px] md:px-8"
                )}
              >
                {r.label}
              </th>
              {r.values.map((v, i) => {
                const hl = columns[i]?.highlight;
                return (
                  <td key={i} className={cn("align-top", compact ? "px-3 py-3" : "px-6 py-5 md:px-8")}>
                    <span
                      className={cn(
                        "flex",
                        compact ? "gap-1.5 text-[13px] leading-[18px]" : "gap-2.5 text-[15px] leading-[22px]",
                        hl ? "font-medium text-foreground" : "text-foreground-secondary"
                      )}
                    >
                      {hl && <Check />}
                      {v}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ComparisonTable({
  id,
  title,
  columns,
  rows,
}: {
  id?: string;
  title: string;
  /** Ürün sütunları (ilk "Özellik" sütunu hariç) */
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
}) {
  return (
    <section id={id} className="bg-background-secondary px-(--container-padding) py-16 text-foreground md:py-24">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-10 md:gap-14">
        <h2 className="text-center text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[40px] md:leading-[48px] md:tracking-[-1.4px]">
          {title}
        </h2>
        <div className="-mx-(--container-padding) overflow-x-auto px-(--container-padding) lg:mx-0 lg:px-0">
          <ComparisonCard columns={columns} rows={rows} className="min-w-[720px]" />
        </div>
      </div>
    </section>
  );
}
