export type StatRow = [label: string, value: string];

/**
 * Etiket / değer kolonları (Borsa bilgileri göstergeleri, Kurumsal yönetim sermaye bilgileri). Dil sembol detayındaki
 * temel veriler tablosuyla aynı (app/piyasalar/[list]/[symbol]/page.tsx, InfoColumns; o dosya sayfa olduğu için bileşen
 * dışa aktarılamıyor, aynı sınıflarla burada): satırlar altta 1px çizgili, 13px dikey boşluk; 14/19 soluk etiket, Medium
 * değer; kolonlar arası 40px.
 */
export function StatColumns({ columns }: { columns: StatRow[][] }) {
  return (
    <div className="grid gap-x-10 text-sm leading-[19px] tracking-[-0.14px] sm:grid-cols-2">
      {columns.map((rows, c) => (
        <dl key={c}>
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-6 border-b border-secondary-border py-[13px]"
            >
              <dt className="shrink-0 text-foreground-muted">{label}</dt>
              <dd className="text-right font-medium text-foreground-secondary tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      ))}
    </div>
  );
}
