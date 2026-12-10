import { IrDocList } from "@/components/yatirimci/ir-docs";
import { StatColumns } from "@/components/yatirimci/ir-stat-columns";
import {
  kyBoard,
  kyCapital,
  kyDocs,
  kyShareholders,
  kyShareNote,
  kySubsidiaries,
  type KySection,
} from "@/lib/kurumsal-yonetim";
import {
  dataHeadRowClass,
  dataRowClass,
  dataTableClass,
} from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

const money = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
const pct = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 4 });

const initials = (name: string) =>
  name
    .split(" ")
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .map((w) => w[0])
    .join("");

/**
 * Yönetim kurulu: üye kartları (Ekler satırının dili: 1px çerçeve, 16px köşe, 20px iç boşluk). 48px soluk dairede baş
 * harfler (15/20 SemiBold, ikincil), yanında ad (15/20 SemiBold) ve görev (13/18, ikincil). Masaüstünde iki, geniş
 * ekranda üç sütun; 12px boşluk. Fotoğraf yok (mevcut sitede de yok). Hareket yok
 */
function Board() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {kyBoard.map((m) => (
        <li
          key={m.name}
          className="flex items-center gap-4 rounded-[16px] border border-secondary-border p-5"
        >
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-background-muted text-[15px] leading-5 font-semibold text-foreground-secondary"
          >
            {initials(m.name)}
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="text-[15px] leading-5 font-semibold tracking-[-0.15px] text-foreground">
              {m.name}
            </span>
            <span className="text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-secondary">
              {m.role}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Sermaye ve ortaklık yapısı: üstte sermaye bilgileri (Borsa bilgileri göstergeleriyle aynı kolonlar), 48px altında
 * ortaklar tablosu (Piyasalar tablolarının dili; başlık yapışmaz). Tutarlar ve oranlar sağa hizalı, toplam satırı
 * SemiBold. Altında imtiyaz notu (13/18, soluk). Sütun başlıkları kısa: telefonda da tablo yana kaymadan sığar
 */
function Capital() {
  const total = kyShareholders.reduce((a, s) => a + s.amount, 0);
  return (
    <>
      <StatColumns
        columns={[
          [
            [
              "Ödenmiş / çıkarılmış sermaye",
              `${money.format(kyCapital.paidIn)} ₺`,
            ],
          ],
          [["Kayıtlı sermaye tavanı", `${money.format(kyCapital.ceiling)} ₺`]],
        ]}
      />
      <h2 className="mt-12 text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">
        Sermayede doğrudan %3 veya daha fazla paya sahip ortaklar
      </h2>
      <div className="mt-4">
        <table className={dataTableClass}>
          <thead>
            <tr className={cn(dataHeadRowClass, "whitespace-nowrap lg:[&>th]:static")}>
              <th scope="col" className="text-left">
                Ortak
              </th>
              <th scope="col" className="text-right">
                Pay tutarı (₺)
              </th>
              <th scope="col" className="text-right">
                Oran (%)
              </th>
            </tr>
          </thead>
          <tbody>
            {kyShareholders.map((s) => (
              <tr key={s.name} className={cn(dataRowClass, "h-12")}>
                <th
                  scope="row"
                  className="text-left font-medium text-foreground"
                >
                  {s.name}
                </th>
                <td className="text-right text-foreground-secondary tabular-nums">
                  {money.format(s.amount)}
                </td>
                <td className="text-right text-foreground-secondary tabular-nums">
                  {pct.format(s.percent)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="h-12 font-semibold text-foreground">
              <th scope="row" className="text-left">
                Toplam
              </th>
              <td className="text-right tabular-nums">{money.format(total)}</td>
              <td className="text-right tabular-nums">100</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="mt-4 max-w-[760px] text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-muted">
        * {kyShareNote}
      </p>
    </>
  );
}

/**
 * Bağlı ortaklıklar: mevcut sitedeki yedi sütunlu tablo dar alana sığmadığı için şirket başına kart. Kart: 1px çerçeve,
 * 16px köşe, 20px (masaüstü 24px) iç boşluk; ad (15/20 SemiBold) ve sağda ilişki etiketi (12/16 Medium, soluk zeminli
 * hap), 8px altında faaliyet konusu (14/22, ikincil); altta 1px çizgiyle ayrılan üç değer (etiket 12/16 mono soluk,
 * değer 14/19 Medium)
 */
function Subsidiaries() {
  return (
    <ul className="flex flex-col gap-3">
      {kySubsidiaries.map((s) => (
        <li
          key={s.name}
          className="rounded-[16px] border border-secondary-border p-5 md:p-6"
        >
          <div className="flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between sm:gap-6">
            <h2 className="text-[15px] leading-5 font-semibold tracking-[-0.15px] text-foreground">
              {s.name}
            </h2>
            <span className="inline-flex h-6 shrink-0 items-center rounded-full bg-background-muted px-2.5 text-xs leading-4 font-medium text-foreground-secondary">
              {s.relation}
            </span>
          </div>
          <p className="mt-2 max-w-[760px] text-sm leading-[22px] tracking-[-0.14px] text-foreground-secondary">
            {s.activity}
          </p>
          <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-secondary-border pt-4 sm:grid-cols-3">
            {(
              [
                ["Çıkarılmış sermaye", `${money.format(s.capital)} ₺`],
                ["Şirketin sermaye payı", `${money.format(s.stake)} ₺`],
                ["Pay oranı", `%${pct.format(s.percent)}`],
              ] as const
            ).map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 sm:flex-col sm:gap-1"
              >
                <dt className="font-mono text-xs leading-4 text-foreground-muted">
                  {label}
                </dt>
                <dd className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

/** Sekmenin içeriği (başlığın 40px altında) */
export function KySectionContent({ section }: { section: KySection }) {
  return (
    <div className="mt-10">
      {section.kind === "board" && <Board />}
      {section.kind === "capital" && <Capital />}
      {section.kind === "subsidiaries" && <Subsidiaries />}
      {section.kind === "docs" && (
        <IrDocList groups={kyDocs[section.slug] ?? []} />
      )}
    </div>
  );
}
