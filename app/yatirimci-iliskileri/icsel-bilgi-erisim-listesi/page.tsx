import type { Metadata } from "next";
import { IrHeader } from "@/components/yatirimci/ir-header";
import {
  dataHeadRowClass,
  dataRowClass,
  dataTableClass,
} from "@/lib/stock-layout";
import { cn } from "@/lib/utils";
import { getIrSection, IR_BASE, irInsiders } from "@/lib/yatirimci-iliskileri";

const section = getIrSection("icsel-bilgi-erisim-listesi")!;

export const metadata: Metadata = {
  title: `${section.title} — Yatırımcı ilişkileri — Matriks`,
  description: section.description,
  alternates: { canonical: `${IR_BASE}/${section.slug}` },
};

// İçsel bilgi erişim listesi: sitedeki veri tablosu (Piyasalar tablolarıyla aynı dil: 14/19, başlık satırı SemiBold
// soluk, satırlar sıra sıra Primary / Secondary zemin, 1px çizgi). Sütunlar: ad soyad (Medium, ana renk), kurum, görev.
// Başlık satırı kaydırınca yapışmaz (hareket en az; kullanıcı isteği, 2026-12-10). Telefonda tablo yerine satır listesi:
// üç sütun sığmıyor, yana kaydırınca görev görünmüyordu. Her satırda ad (Medium, ana renk), altında görev ve kurum
// (13/18, ikincil renk), aralarında 1px çizgi
export default function IrInsidersPage() {
  return (
    <>
      <IrHeader
        crumbs={[
          { label: "Yatırımcı ilişkileri", href: IR_BASE },
          { label: section.title },
        ]}
        title={section.title}
        description={section.description}
      />
      <ul className="mt-8 divide-y divide-secondary-border border-y border-secondary-border md:hidden">
        {irInsiders.map((p) => (
          <li key={p.name} className="py-3">
            <p className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground">
              {p.name}
            </p>
            <p className="mt-1 text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-secondary">
              {p.role} · {p.org}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-10 hidden md:block">
        <table className={dataTableClass}>
          <thead>
            <tr className={cn(dataHeadRowClass, "lg:[&>th]:static")}>
              <th scope="col" className="text-left">
                Ad soyad
              </th>
              <th scope="col" className="text-left">
                Kurum
              </th>
              <th scope="col" className="text-left">
                Görev
              </th>
            </tr>
          </thead>
          <tbody className="[&>tr:last-child>*]:border-b-0">
            {irInsiders.map((p) => (
              <tr key={p.name} className={cn(dataRowClass, "h-12")}>
                <th
                  scope="row"
                  className="text-left font-medium whitespace-nowrap text-foreground"
                >
                  {p.name}
                </th>
                <td className="text-foreground-secondary">{p.org}</td>
                <td className="text-foreground-secondary">{p.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
