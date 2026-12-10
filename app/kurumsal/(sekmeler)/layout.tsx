import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { KurumsalHero, MountainScene } from "@/components/kurumsal/kurumsal-hero";
import "./kurumsal.css";

// Kurumsal sekme sayfalarının ortak düzeni (route group; adreslerde görünmez, Basında biz haber detayı bu grubun
// dışında: dağ ve hero olmadan, haber detayı düzeniyle): navbar (koyu), dağ sahnesi + hero (slogan ve sekmeler) ve footer. Düzen sekmeler
// arasında gezerken yerinde kalır; yalnızca sayfa içeriği ({children}) değişir. Her sayfa kendi içeriğini
// <KurumsalContent> ile sarar (giriş/çıkış animasyonu sayfada olmalı, düzen hiç yeniden çizilmediği için burada çalışmaz).
// Sayfanın dağın önünde kalan ilk bölümü şeffaf zeminlidir; sahnenin bittiği yer data-scene-end ile işaretlenir
export default function KurumsalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        <MountainScene>
          <KurumsalHero />
          {children}
        </MountainScene>
      </main>
      <Footer />
    </>
  );
}
