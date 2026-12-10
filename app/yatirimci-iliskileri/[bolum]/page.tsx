import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IrDocList } from "@/components/yatirimci/ir-docs";
import { IrHeader } from "@/components/yatirimci/ir-header";
import {
  getIrSection,
  IR_BASE,
  irDocs,
  irDocSections,
} from "@/lib/yatirimci-iliskileri";

type Params = { bolum: string };

export const dynamicParams = false;

// Belge listesi olan bölümler. İçsel bilgi erişim listesi ve Sıkça sorulan sorular kendi klasörlerinde (sabit adresler
// bu dinamik adresten önce gelir); Kurumsal yönetim sonraki aşamada
export function generateStaticParams(): Params[] {
  return irDocSections.map((s) => ({ bolum: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const s = getIrSection((await params).bolum);
  if (!s) return {};
  return {
    title: `${s.title} — Yatırımcı ilişkileri — Matriks`,
    description: s.description,
    alternates: { canonical: `${IR_BASE}/${s.slug}` },
  };
}

// Belge listesi sayfası: başlık ve yıllara göre belgeler
export default async function IrDocsPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const s = getIrSection((await params).bolum);
  const groups = s && irDocs[s.slug];
  if (!s || !groups) notFound();

  return (
    <>
      <IrHeader
        crumbs={[
          { label: "Yatırımcı ilişkileri", href: IR_BASE },
          { label: s.title },
        ]}
        title={s.title}
        description={s.description}
      />
      <div className="mt-10">
        <IrDocList groups={groups} />
      </div>
    </>
  );
}
