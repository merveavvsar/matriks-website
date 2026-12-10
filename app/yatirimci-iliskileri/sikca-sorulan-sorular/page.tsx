import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { FaqSection } from "@/components/shared/faq-section";
import { IrHeader } from "@/components/yatirimci/ir-header";
import {
  getIrSection,
  IR_BASE,
  irContact,
  irFaq,
} from "@/lib/yatirimci-iliskileri";

const section = getIrSection("sikca-sorulan-sorular")!;

export const metadata: Metadata = {
  title: `${section.title} — Yatırımcı ilişkileri — Matriks`,
  description: section.description,
  alternates: { canonical: `${IR_BASE}/${section.slug}` },
};

// Sıkça sorulan sorular: sitedeki SSS bileşeninin gömülü görünümü (FaqSection bare: başlıksız, ortalı görünümün
// satırları; aynı anda tek soru açık, hepsi kapalı başlar). Altında soru listede yoksa yatırımcı ilişkileri e-postası
// (14/19, bağlantı Primary SemiBold)
export default function IrFaqPage() {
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
      <FaqSection
        bare
        items={irFaq}
        className="mt-10 border-b border-dashed border-primary-border"
      />
      <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">
        <Mail
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-4 shrink-0 text-foreground-muted"
        />
        Sorunuzun cevabı burada yoksa:
        <a
          href={`mailto:${irContact.email}`}
          className="font-semibold text-primary transition-opacity hover:opacity-80"
        >
          {irContact.email}
        </a>
      </p>
    </>
  );
}
