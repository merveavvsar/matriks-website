import type { Fund, SectorSummary } from "@/lib/markets-overview";
import { dataHeadRowClass, dataRowClass, dataScrollClass, dataTableClass } from "@/lib/stock-layout";
import { cn } from "@/lib/utils";

const num2 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num0 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

/** Yüzde değişim: +%1,23 / −%0,91 */
export const formatChange = (v: number) => `${v >= 0 ? "+" : "−"}%${num2.format(Math.abs(v))}`;
export const changeTone = (v: number) => (v >= 0 ? "text-success" : "text-error");

/** Fon birim pay fiyatı: TEFAS'taki gibi 6 ondalık */
export const formatFundPrice = (v: number) =>
  v.toLocaleString("tr-TR", { minimumFractionDigits: 6, maximumFractionDigits: 6 });

/** Hacim (₺): milyar üstü "Mr", altı "Mn" (₺18,42 Mr) */
export function formatVolume(v: number) {
  return v >= 1e9 ? `₺${num2.format(v / 1e9)} Mr` : `₺${num2.format(v / 1e6)} Mn`;
}

/** Fon kodu rozeti (36px, soluk zemin, 11/14 Geist Mono) */
export function FundBadge({ code, className }: { code: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full bg-background-muted font-mono text-[11px] leading-[14px] text-foreground",
        className
      )}
    >
      {code}
    </span>
  );
}

/** Fon tablosu (Yatırım fonları listesi, Figma "Piyasalar/ Fonlar" 5929:36278): fon kolonu esnek, fiyat ve getiri
 *  kolonları 188px; fon (28px kod rozeti — Figma'da gri yer tutucu daire, 12px
 *  yanında kod 14/19 SemiBold ve 2px altında ad · tür 12/16 ikincil), fiyat, 1 ay / 3 ay / 1 yıl getiri (yön
 *  renginde). Satırlar 60px; 1 yıllık getiriye göre sıralı gelir */
export function FundsTable({ funds, className }: { funds: Fund[]; className?: string }) {
  return (
    <div className={cn(dataScrollClass, className)}>
      <table className={cn(dataTableClass, "min-w-[760px] table-fixed")}>
        <thead>
          <tr className={dataHeadRowClass}>
            <th scope="col" className="text-left">
              Fon
            </th>
            <th scope="col" className="w-[188px] text-right">
              Fiyat (₺)
            </th>
            {["1 ay", "3 ay", "1 yıl"].map((c) => (
              <th key={c} scope="col" className="w-[188px] text-right">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {funds.map((f) => (
            <tr key={f.code} className={cn(dataRowClass, "h-[60px]")}>
              <th scope="row" className="py-2 text-left font-normal">
                <span className="flex items-center gap-3">
                  <FundBadge code={f.code} className="size-7 text-[10px]" />
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-semibold text-foreground">{f.code}</span>
                    <span className="truncate text-xs leading-4 tracking-[-0.12px] text-foreground-secondary">
                      {f.name} · {f.type}
                    </span>
                  </span>
                </span>
              </th>
              <td className="text-right text-foreground tabular-nums">{formatFundPrice(f.price)}</td>
              {[f.month, f.quarter, f.year].map((v, i) => (
                <td key={i} className={cn("text-right tabular-nums", changeTone(v))}>
                  {formatChange(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Sektör tablosu (Sektörler listesi, Figma 5912:27776): 4 eşit kolon; sektör (14/19 SemiBold), hisse sayısı, ortalama
 *  değişim (yön renginde), toplam hacim (₺, tam sayı); satırlar 60px */
export function SectorsTable({ sectors, className }: { sectors: SectorSummary[]; className?: string }) {
  return (
    <div className={cn(dataScrollClass, className)}>
      <table className={cn(dataTableClass, "min-w-[560px] table-fixed")}>
        <thead>
          <tr className={dataHeadRowClass}>
            <th scope="col" className="text-left">
              Sektör
            </th>
            {["Hisse sayısı", "Ort. Değişim", "Hacim (₺)"].map((c) => (
              <th key={c} scope="col" className="text-right">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sectors.map((s) => (
            <tr key={s.name} className={cn(dataRowClass, "h-[60px]")}>
              <th scope="row" className="text-left font-semibold text-foreground">
                {s.name}
              </th>
              <td className="text-right text-foreground tabular-nums">{s.count}</td>
              <td className={cn("text-right tabular-nums", changeTone(s.change))}>{formatChange(s.change)}</td>
              <td className="text-right text-foreground tabular-nums">{num0.format(s.volume)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
