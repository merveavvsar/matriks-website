import type { Metadata } from "next";
import { KurumsalContent } from "@/components/kurumsal/kurumsal-content";
import { MilestonesClimb } from "@/components/kurumsal/milestones";
import { milestoneChapters, milestonesIntro } from "@/lib/kilometre-taslari";

export const metadata: Metadata = {
  title: "Kilometre taşları — Matriks",
  description: "Matriks’in finansal veri ve haber dağıtımından analiz, işlem teknolojileri ve yapay zekâ çözümlerine uzanan yolculuğu.",
  alternates: { canonical: "/kurumsal/kilometre-taslari" },
};

// Kilometre taşları (navbar → Bize Ulaşın → Kurumsal → Kilometre taşları). İçerik ekibin gönderdiği belgeden
// (lib/kilometre-taslari.ts). Figma tasarımı yok; kullanıcının fikri: hero'daki dağ çizgiye dönüşür,
// eteklerden zirveye tırmanırken kilometre taşları anlatılır (components/kurumsal/milestones.tsx). Navbar, dağ sahnesi,
// hero ve footer ortak düzende (app/kurumsal/(sekmeler)/layout.tsx)
export default function MilestonesPage() {
  return (
    <KurumsalContent>
      <MilestonesClimb title="Kilometre taşları" intro={milestonesIntro} chapters={milestoneChapters} />
    </KurumsalContent>
  );
}
