import type { Metadata } from "next";
import { SssPage } from "@/components/egitim/sss/sss-page";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { faqCategories } from "@/lib/sss";

export const metadata: Metadata = {
  title: "Sık sorulan sorular — Matriks",
  description:
    "MatriksIQ, Matriks Mobil IQ, Web Trader, Prime Veri Terminali ve veri servisleri hakkında sık sorulan sorular.",
  alternates: { canonical: "/egitim/sikca-sorulan-sorular" },
};

// Sık sorulan sorular sayfası (/egitim/sikca-sorulan-sorular; navbar → Eğitim, footer → Sık sorulan sorular). Açık tema;
// Figma "Eğitim / Sık Sorulan Sorular – ana sayfa stili" (6679:2490). Kırıntı menü (Haberler sayfasındaki gibi
// çerçevesiz), altında SssPage; altta 160px boşluk ve footer
export default function SikcaSorulanSorularPage() {
  return (
    <>
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        <div className="px-(--container-padding) pt-[calc(var(--nav-height)+32px)] pb-28 md:pb-40">
          <div className="mx-auto w-full max-w-[1232px]">
            <MarketBreadcrumb plain items={[{ label: "Eğitim" }, { label: "Sık sorulan sorular" }]} />
            <SssPage categories={faqCategories} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
