import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { IrNav } from "@/components/yatirimci/ir-nav";
import { detailContainerClass } from "@/lib/stock-layout";

// Yatırımcı ilişkileri bölümünün ortak düzeni (kullanıcı isteği, 2026-12-10): yatırımcıların bilgi aldığı sayfalar olduğu
// için dağ sahnesi, hero ve kaydırma efektleri yok; Basında biz haber detayı gibi açık tema, navbar ve footer. Sembol
// detayıyla aynı ortalı 1232px'lik alan: solda 264px bölüm menüsü (IrNav), 48px yanında sayfa ({children}: başlık ve
// içerik). Menü düzende olduğu için bölümler arasında gezerken yerinde kalır
export default function IrLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        <div className={detailContainerClass}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-12">
            <IrNav />
            <div className="min-w-0">{children}</div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
