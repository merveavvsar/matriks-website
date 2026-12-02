import { AiScrollSection } from "@/components/home/ai-scroll-section";
import { CorporateProducts } from "@/components/home/corporate-products";
import { FaqSection } from "@/components/shared/faq-section";
import { faqs } from "@/lib/faqs";
import { Metrics, type Metric } from "@/components/home/metrics";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ResourcesSection, type ResourceItem } from "@/components/home/resources-section";
import { ProductStack, type ProductShowcase } from "@/components/home/product-stack";
import { SupportSection } from "@/components/home/support-section";
import { MarketCards } from "@/components/home/market-cards";
import { LogoMarquee, type MarqueeLogo } from "@/components/home/logo-marquee";
import { Hero } from "@/components/home/hero";
import { WhatWeDoCards, type WhatWeDoCard } from "@/components/home/what-we-do-cards";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

// Referans logo şeridi (Figma "Section: Logo" 5656:78600, Canlı borsa'nın altında): Figma'dan indirilen açık gri logolar
// (public/logos-hero/, #9F9FA9), kendi boyut ve renklerinde; sıra Figma'daki gibi
const partnerLogos: MarqueeLogo[] = [
  { name: "Yapı Kredi Yatırım", src: "/logos-hero/yapi-kredi.svg", width: 77, height: 24 },
  { name: "Alnus Yatırım", src: "/logos-hero/alnus.svg", width: 111.89, height: 22 },
  { name: "QNB Yatırım", src: "/logos-hero/qnb-yatirim.svg", width: 74.19, height: 22 },
  { name: "Global Menkul Değerler", src: "/logos-hero/global.svg", width: 93, height: 18 },
  { name: "Ata Yatırım", src: "/logos-hero/ata-yatirim.svg", width: 85.19, height: 18 },
  { name: "Garanti BBVA Yatırım", src: "/logos-hero/garanti.svg", width: 96, height: 21.79 },
  { name: "Anadolu Yatırım", src: "/logos-hero/anadolu-yatirim.svg", width: 115.01, height: 14 },
  { name: "İş Yatırım", src: "/logos-hero/is-yatirim.svg", width: 84, height: 22 },
  { name: "Osmanlı Yatırım", src: "/logos-hero/osmanli.svg", width: 63, height: 22 },
];

// Ne yapıyoruz (Figma "Section: Ne yapıyoruz" 5525:55848, 5 kart): başlıklar ve açıklamalar Figma'dan; kart zeminleri
// Figma'dan indirildi (public/images/what-we-do-v5/).
// TODO: "Veri ve İçerik Sağlama" ve "Algoritmik Ürünler" açıklamaları Figma'da lorem ipsum; geçici metin
const whatWeDo: WhatWeDoCard[] = [
  {
    title: "Bireysel Platformlar",
    description: "Masaüstü, web ve mobilde piyasayı takip edin",
    art: "screens",
  },
  {
    title: "Veri ve İçerik Sağlama",
    description: "Gerçek zamanlı piyasa verisi ve haber akışı.",
    art: "data",
  },
  {
    title: "Yapay Zeka",
    description: "Karmaşık verileri yapay zekaya yorumlatın.",
    // Zemini hero görseli; ana sayfada hero kaydırınca bu karta küçülür (heroMorph)
    art: "ai",
  },
  {
    title: "Kurumlara Özel Çözümler",
    description: "Kurumunuza özel veri ve işlem altyapısı.",
    art: "corporate",
  },
  {
    title: "Algoritmik Ürünler",
    description: "Stratejilerinizi geliştirin, test edin ve otomatikleştirin.",
    art: "algo",
  },
];

// Rakamlar (Figma "Section: Rakamlarla Matriks" 5493:50242): değerler, etiketler ve bar yükseklikleri (554px'lik bar
// alanına oranla 90 / 217 / 542) Figma'dan
const metrics: Metric[] = [
  { label: "Yıllık tecrübe", value: 30, suffix: "+", bar: 90 / 554 },
  { label: "Kurumsal müşteri", value: 150, suffix: "+", bar: 217 / 554 },
  { label: "Aktif kullanıcı", value: 500, suffix: "B+", bar: 542 / 554, highlight: true },
];

// Bireysel ürünler (Figma "Section: Bireysel Ürünler" 5528:59313): başlıklar, açıklamalar ve görseller Figma'dan
// (public/images/products-v6/). TODO: Ürün linkleri geçici (IQx hariç)
const P6 = "/images/products-v6";
const individualProducts: ProductShowcase[] = [
  {
    id: "iqx",
    title: "IQx: Yeni nesil yatırım deneyimi",
    description:
      "Yeni nesil yatırım deneyimi IQx şimdi beta'da. Sade arayüzü ve akıllı araçlarıyla portföyünüzü yönetin, piyasayı ilk keşfedenlerden olun.",
    href: "/urunler/iqx",
    image: `${P6}/iqx.jpg`,
  },
  {
    id: "web-trader",
    title: "Matriks WebTrader",
    description:
      "Kurulum gerektirmeden tarayıcıdan gerçek zamanlı fiyatlara, gelişmiş grafiklere ve haberlere erişin; analizinize her yerden devam edin.",
    href: "#matriks-web-trader",
    image: `${P6}/webtrader.jpg`,
  },
  {
    id: "matriks-iq",
    title: "MatriksIQ Veri Terminali",
    description:
      "Masaüstü veri ve analiz terminali; derinlik, tarama, teknik analiz ve haber akışı tek ekranda. Piyasayı profesyonel araçlarla izleyin.",
    href: "#matriks-iq",
    image: `${P6}/matriks-iq.jpg`,
  },
  {
    id: "mobil-iq",
    // Figma'da "Matriks Mobile IQ"; menü ve footer'da "Matriks Mobil IQ"
    title: "Matriks Mobile IQ",
    description:
      "Piyasa cebinizde, kesintisiz. Canlı veri, fiyat alarmları ve emir yönetimiyle yatırımlarınızı her an, her yerden kolayca takip edin.",
    href: "#matriks-mobil-iq",
    image: `${P6}/mobil-iq.jpg`,
  },
  {
    id: "prime",
    title: "Matriks Prime Veri Terminali",
    description:
      "Kurumsal düzeyde derinlik ve hız; profesyonel işlem masaları için gelişmiş analiz, tarama ve veri altyapısı tek bir terminalde bir arada.",
    href: "#matriks-prime-veri-terminali",
    image: `${P6}/prime.jpg`,
  },
];

// Geçici olarak gizli bölümler; tekrar göstermek için true yapın
const SHOW_RESOURCES = false;
const SHOW_SUPPORT = false; // WhatsApp destek
const SHOW_CORPORATE = false; // Kurumsal Çözümler

// Kaynaklar: görseller assets/resources altından (public/images/resources). TODO: Blog metni ve linkler geçici
const resources: ResourceItem[] = [
  {
    id: "blog-yapay-zeka",
    type: "blog",
    title: "Yapay Zeka Destekli Analizle Piyasayı Okumak",
    description:
      "Yapay zeka araçlarının teknik ve temel analize nasıl eşlik ettiğini örneklerle anlatıyoruz; doğru soruları sormak için ipuçları.",
    href: "#blog",
    src: "/images/resources/blog-yapay-zeka.webp?v=ea0cc00f",
  },
  {
    id: "blog-volatilite",
    type: "blog",
    title: "Sert Düşüşlerde Portföyünüzü Nasıl Korursunuz?",
    description:
      "Volatil dönemlerde riskinizi yönetmenize yardımcı olacak temel stratejileri ve Matriks araçlarını derledik.",
    href: "#blog",
    // Görselin sağ kenarındaki fare imleci kırpıldı (assets/resources/blog-piyasa-dususu.webp)
    src: "/images/resources/blog-piyasa-dususu.webp?v=5c893142",
  },
  {
    id: "youtube-gumus-2027",
    type: "youtube",
    title: "2027 Gümüş Beklentisi",
    description: "Matriks Haber'de 2027 yılı için gümüş piyasasına dair beklentileri değerlendirdik.",
    href: "https://www.youtube.com/",
    external: true,
    duration: "2:40",
    src: "/images/resources/youtube-gumus-2027.webp?v=c3af10a3",
    // Soldaki başlık yazısı kesilmesin diye soldan kırp
    focus: "0% 50%",
  },
];

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Navbar overHero />
      <main>
        {/* Hero (Figma 5509:53397): koyu, katmanlı animasyonlu sahne */}
        <Hero />
        {/* Ne yapıyoruz (Figma 5525:55848): koyu, hero'dan devam eder; masaüstünde hero görseli kaydırınca ortadaki
            yapay zeka kartına küçülür (heroMorph). TODO: açıklama Figma'da yer tutucu (lorem ipsum), buton linki geçici */}
        <WhatWeDoCards
          heroMorph
          id="ne-yapiyoruz"
          title="Yatırımın her adımında"
          items={whatWeDo}
          description="Bireysel yatırımcılardan aracı kurumlara kadar herkes için veri, analiz ve işlem altyapısı sunuyoruz. 30 yılı aşkın tecrübemizle piyasanın her adımında yanınızdayız."
          cta={{ label: "Kurumsal Çözümler", href: "#kurumsal-cozumler" }}
        />
        {/* Canlı borsa (Figma 5493:50224): koyu, Ne yapıyoruz'un altında; kartlar hisse sayfalarına gider */}
        <MarketCards id="piyasalar" title={"Tek bakışta\ntüm piyasalar"} note="Veriler 15 dk gecikmelidir." />
        {/* Referans logoları (Figma "Section: Logo" 5656:78600): koyu, Canlı borsa'nın altında */}
        <LogoMarquee logos={partnerLogos} title="Finansın Değer Katan Paydaşı" />
        {/* Bireysel Ürünler açık zeminde */}
        <div data-theme="inverse" className="bg-background">
          {/* TODO: açıklama Figma'da yer tutucu (lorem ipsum); başlıkta Figma'daki "yatırımcılara" → "yatırımcıya" */}
          <ProductStack
            id="urunlerimiz"
            title={"Her yatırımcıya uygun\ngüçlü araçlar tek çatıda"}
            description="Masaüstünden mobile, başlangıç seviyesinden profesyonel işlem masalarına kadar ihtiyacınıza uygun Matriks ürününü keşfedin."
            items={individualProducts}
          />
        </div>
        <div data-theme="inverse" className="bg-background">
          {/* Rakamlar (Figma 5493:50242): beyaz zemin. TODO: açıklama Figma'da yer tutucu (lorem ipsum) */}
          <Metrics
            id="rakamlar"
            title="Güvenle büyüyen ekosistem"
            description="30 yılı aşkın tecrübemiz, yüzlerce kurumsal müşterimiz ve yüz binlerce aktif kullanıcımızla finansal veri ve teknoloji ekosistemini birlikte büyütüyoruz."
            metrics={metrics}
            // TODO: "Hemen başla" linki geçici (Figma'da hedef yok)
            cta={{ label: "Hemen başla", href: "#urunlerimiz" }}
          />
        </div>
        {/* TODO: Yardım merkezi linki geçici */}
        {SHOW_SUPPORT && (
          <SupportSection
            id="destek"
            phone="0212 354 54 54"
            whatsappHref="https://wa.me/902123545454"
            helpHref="#yardim-dokumantasyonu"
            className="py-[160px]"
          />
        )}
        {/* Matriks AI (Figma 5577:67591): kaydırmayla kaya kemerine yaklaşılır, sonunda içerik sırayla belirir. Açıklama
            Figma'da yer tutucu (lorem ipsum) → önceki bölümün metni. TODO: buton linki geçici */}
        <AiScrollSection
          id="yapay-zeka"
          description="Veriyi saniyeler içinde yoruma dönüştürün. Hisse yorumları, bilanço özetleri ve teknik analizler tek bir sohbette."
          cta={{ label: "Matriks AI’ı İncele", href: "#yapay-zeka" }}
        />
        {/* Koyu bölümden sonra açık bölüm: 160px üst boşluk */}
        {SHOW_CORPORATE && <CorporateProducts className="pt-[160px] pb-[160px]" />}
        {/* Kaynaklar şimdilik gizli (SHOW_RESOURCES); geri açınca Kurumsal'ın 160px alt boşluğu + 40px = 200px */}
        {SHOW_RESOURCES && (
          <ResourcesSection
            id="kaynaklar"
            title="Kaynaklar"
            action={{ label: "Tümünü gör", href: "#tum-kaynaklar" }}
            items={resources}
            className="pt-10 pb-[160px]"
          />
        )}
        {/* Sık sorulan sorular (Figma 5493:50354, ortalı görünüm): açık tema, Matriks AI'ın beyaz bitişinden sonra.
              TODO: "Tüm soruları gör" linki geçici */}
        <div data-theme="inverse">
          <FaqSection
            centered
            id="sss"
            title="Sık sorulan sorular"
            description="Aradığınız cevabı bulamadınız mı?"
            link={{ label: "Tüm soruları gör", href: "#sss" }}
            items={faqs}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
