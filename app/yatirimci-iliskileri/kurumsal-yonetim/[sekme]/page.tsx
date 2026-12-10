import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IrHeader } from "@/components/yatirimci/ir-header";
import { KySectionContent } from "@/components/yatirimci/kurumsal-yonetim";
import { getKySection, KY_BASE, kySections } from "@/lib/kurumsal-yonetim";
import { IR_BASE } from "@/lib/yatirimci-iliskileri";

type Params = { sekme: string };

export const dynamicParams = false;

// İlk sekme (Yönetim kurulu) giriş adresinde; Yönetim kurulu komiteleri sayfa değil, PDF (menüden yeni sekmede)
export function generateStaticParams(): Params[] {
  return kySections
    .slice(1)
    .filter((s) => s.kind !== "pdf")
    .map((s) => ({ sekme: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const s = getKySection((await params).sekme);
  if (!s) return {};
  return {
    title: `${s.title} — Kurumsal yönetim — Matriks`,
    description: s.description,
    alternates: { canonical: `${KY_BASE}/${s.slug}` },
  };
}

// Kurumsal yönetim sekmesi: başlık ve sekmenin içeriği (tablo, kartlar ya da belge listesi)
export default async function KySectionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const s = getKySection((await params).sekme);
  if (!s || s.kind === "pdf" || s === kySections[0]) notFound();

  return (
    <>
      <IrHeader
        crumbs={[
          { label: "Yatırımcı ilişkileri", href: IR_BASE },
          { label: "Kurumsal yönetim", href: KY_BASE },
          { label: s.title },
        ]}
        title={s.title}
        description={s.description}
      />
      <KySectionContent section={s} />
    </>
  );
}
