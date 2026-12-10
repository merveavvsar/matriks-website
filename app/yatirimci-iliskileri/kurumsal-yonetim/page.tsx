import type { Metadata } from "next";
import { IrHeader } from "@/components/yatirimci/ir-header";
import { KySectionContent } from "@/components/yatirimci/kurumsal-yonetim";
import { KY_BASE, kySections } from "@/lib/kurumsal-yonetim";
import { IR_BASE } from "@/lib/yatirimci-iliskileri";

const section = kySections[0];

export const metadata: Metadata = {
  title: "Kurumsal yönetim — Yatırımcı ilişkileri — Matriks",
  description: section.description,
  alternates: { canonical: KY_BASE },
};

// Kurumsal yönetim giriş adresi: mevcut sitedeki gibi ilk sekme (Yönetim kurulu) açık. Sol menü bu bölümde kendi
// başlıklarına döner (components/yatirimci/ir-nav.tsx)
export default function KyBoardPage() {
  return (
    <>
      <IrHeader
        crumbs={[
          { label: "Yatırımcı ilişkileri", href: IR_BASE },
          { label: "Kurumsal yönetim" },
        ]}
        title={section.title}
        description={section.description}
      />
      <KySectionContent section={section} />
    </>
  );
}
