import { DoorScene } from "@/components/kariyer/door-scene";
import { KurumsalHero } from "@/components/kurumsal/kurumsal-hero";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { kariyerHero, kariyerTabs } from "@/lib/kariyer";
// Sekme geçişi Kurumsal'daki ile aynı (içerik KurumsalContent ile sarılır)
import "@/app/kurumsal/(sekmeler)/kurumsal.css";

// Kariyer sekme sayfalarının ortak düzeni (route group; adreslerde görünmez): Kurumsal düzeninin aynısı, dağ sahnesi
// yerine kapı sahnesi (components/kariyer/door-scene.tsx). Hero ve sekmeler Kurumsal hero bileşeni (başlık, alt metin ve
// sekmeler Kariyer'in). Kapı sahnesi yalnızca Matriks'te hayat'ta görünür; Açık pozisyonlar sade kalır, sekmeler arasında
// yalnızca içerik geçişi oynar
export default function KariyerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        <DoorScene>
          <KurumsalHero title={kariyerHero.title} subtitle={kariyerHero.subtitle} tabs={kariyerTabs} label="Kariyer sayfaları" align="left" />
          {children}
        </DoorScene>
      </main>
      <Footer />
    </>
  );
}
