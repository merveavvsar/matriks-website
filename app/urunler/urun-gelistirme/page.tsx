import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/kurumsal/contact-form";
import type { MarqueeLogo } from "@/components/home/logo-marquee";
import { DocArticle, DocButton, type DocBlock } from "@/components/kurumsal/doc-content";
import { ProductDevIllustration } from "@/components/kurumsal/product-dev-illustration";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export const metadata: Metadata = {
  title: "Ürün geliştirme — Matriks",
  description:
    "Banka ve aracı kurumlar için özel ürün ve white-label çözümler: İTÜ Arı Teknokent’teki Ar-Ge merkezinde geliştirilen mobil, web ve trader uygulamaları.",
  alternates: { canonical: "/urunler/urun-gelistirme" },
};

const IMG = "/images/kurumsal/urun-gelistirme";

// Eski sitedeki referans projeler (matriksdata.com → Ürün Geliştirme → "Geliştirdiğimiz Mobil ve Web Trader Referans
// Projeleri" şeridi): her biri uygulama ikonu. Sıra eski sitedeki gibi. Ana sayfadaki gibi kayan şeritte gösteriliyor
// (kullanıcı isteği, 2026-12-06): ikonların beyaz zemini kaldırılıp kırpılmış saydam PNG'ler (genişlik × yükseklik px).
// Koyu yazılı/çizgili logolar koyu zeminde kaybolmasın diye açık kutuda; kutu (8px iç boşlukla) diğerleriyle aynı boyda.
// Her logo 150 × 72'lik alana sığdırılıyor (geniş logolar telefondaki 160px'lik hücreye de sığsın)
const LOGO_BOX = { width: 150, height: 72 };
type LogoSource = readonly [file: string, name: string, width: number, height: number];
// `rounded`: App Store ikonu (köşesiz kare), ızgarada köşeleri yuvarlatılır
type GridLogo = MarqueeLogo & { rounded?: boolean };

// App Store'daki resmi 512 × 512 ikonlar (kullanıcı onayıyla indirildi, 2026-12-08): eski sitedeki ikonlarla aynı
// tasarım, daha net. Diğer logolar (mağazada farklı veya yok) eski sitedeki PNG'ler
const HD_ICONS = [
  "deniz-trader-pro",
  "garanti-fx-trader",
  "trademaster-mobile",
  "aktif-trader",
  "borsadirekt",
  "osmanli-mobil",
  "piapiri",
  "yatirim-dunyam",
  "acar-trader",
  "ahl-trader-x",
  "bulls-yatirim",
  "ing-trader-iq",
  "mtrader",
  "seker-borsa",
  "ziraat-trader-mobile",
];

function toLogos(folder: string, list: readonly LogoSource[], onSurface: string[]): GridLogo[] {
  return list.map(([file, name, w, h]) => {
    if (folder === "referanslar" && HD_ICONS.includes(file)) {
      const size = LOGO_BOX.height;
      return { src: `${IMG}/referanslar-512/${file}.webp`, name, width: size, height: size, surface: false, rounded: true };
    }
    const surface = onSurface.includes(file);
    const pad = surface ? 16 : 0;
    const scale = Math.min((LOGO_BOX.width - pad) / w, (LOGO_BOX.height - pad) / h);
    return { src: `${IMG}/${folder}/${file}.png`, name, width: Math.round(w * scale), height: Math.round(h * scale), surface };
  });
}

const references = toLogos(
  "referanslar",
  [
    ["deniz-trader-pro", "Deniz Yatırım – Deniz Trader Pro", 210, 210],
    ["garanti-e-trader", "Garanti Yatırım – E Trader Mobile ve Web", 258, 232],
    ["garanti-fx-trader", "Garanti Yatırım – FX Trader Mobil", 156, 170],
    ["trademaster-mobile", "İş Yatırım – Trademaster Mobile", 210, 210],
    ["trademaster-web", "İş Yatırım – Trademaster Web", 210, 210],
    ["aktif-trader", "Osmanlı Yatırım – Aktif Trader", 212, 211],
    ["borsadirekt", "Osmanlı Yatırım – Borsadirekt Mobile ve Web", 212, 212],
    ["osmanli-fx-trader", "Osmanlı Yatırım – FX Trader Mobil", 254, 176],
    ["osmanli-mobil", "Osmanlı Yatırım – Osmanlı Mobil", 210, 210],
    ["piapiri", "Ünlü & Co – Piapiri", 210, 210],
    ["yatirim-dunyam", "Yapı Kredi Yatırım – Yatırım Dünyam", 212, 212],
    ["acar-trader", "Acar Trader", 202, 201],
    ["ahl-trader-x", "AHL Trader X", 210, 178],
    ["bulls-yatirim", "Bulls Yatırım", 196, 166],
    ["halk-yatirim-borsa", "Halk Yatırım Borsa", 210, 210],
    ["ing-trader-iq", "ING Trader IQ", 210, 210],
    ["mtrader", "MTrader", 210, 210],
    ["seker-borsa", "Şeker Borsa", 209, 126],
    ["tera-trader", "Tera Trader", 210, 210],
    ["ziraat-trader-mobile", "Ziraat Trader Mobile", 210, 210],
  ],
  ["garanti-e-trader", "osmanli-fx-trader", "ahl-trader-x", "bulls-yatirim"]
);

// Eski sitedeki web sitesi projeleri şeridi (Örnek Website Projeleri'nin üstünde): görsellerin altındaki alan adı
// yazısı kesilip yalnızca logo alındı, beyaz zemin kaldırıldı. Eski sitedeki ilk kart ("bavul") orada da boş, alınmadı
const websiteLogos = toLogos(
  "web-logolar",
  [
    ["besfongetirileri", "BES Fon Getirileri – besfongetirileri.com", 166, 183],
    ["borsadirekt", "Borsadirekt – borsadirekt.com", 183, 183],
    ["ingyatirim", "ING Yatırım – ingyatirim.com.tr", 283, 71],
    ["osmanlimenkuldoviz", "Osmanlı Menkul Döviz – osmanlimenkuldoviz.com", 238, 165],
    ["serbestfonbul", "Serbest Fon Bul – serbestfonbul.com", 261, 89],
  ],
  ["besfongetirileri", "ingyatirim", "osmanlimenkuldoviz"]
);

// Örnek projeler (eski sitedeki "info-grid"): görsel dosyası (IMG/projeler altında), başlık ve paragraflar
const mobileProjects = [
  { image: "piapiri.webp", title: "Piapiri", paragraphs: ["Ünlü & Co için geliştirilen mobil borsa uygulaması Piapiri, müşteri taleplerine bağlı olarak tamamen yeni ve özel bir mobil projesi olarak çalışılmıştır. Müşterinin sağladığı özel tasarımlar, uygulama akışları, kullanıcı deneyimi ve arayüzü (UI/UX) ve Matriks tecrübesinin bileşkesi olarak markete çıkmıştır. Piapiri markete çıktığı 2022 yılında borsa kullanıcıları arasında hızla tanınmış ve mobil borsa uygulamalarına yeni bir soluk getirmiştir."] },
  { image: "garanti-bbva-e-trader.webp", title: "Garanti BBVA E Trader", paragraphs: ["Garanti BBVA Yatırım için özel bir mobil borsa uygulaması olarak 2020 yılında markete çıkan E Trader, borsa kullanıcıları arasında en çok aranan modülleri ve talepleri karşılayacak şekilde tasarlandı. Banka müşterilerinin taleplerine ve beklentilerine cevap verecek bir kullanıcı deneyimi ile geliştirilen bir uygulama olarak konumlanmıştır."] },
  { image: "trademaster-mobil.webp", title: "Trademaster Mobil", paragraphs: ["İş Yatırım için Matriks tarafından geliştirilen Trademaster Mobil, whitelabel mobil uygulama çözümleri arasından en bilinenidir. Temel olarak Matriks’in kendi markalı mobil ürünü olan Matriks Mobil IQ ile aynı kod bazından türetilerek geliştirilmiş. Zaman içerisinde müşteri taleplerine bağlı olarak gelişmeye ve farklılaşmaya devam eden Trademaster halen gelişmeye devam ediyor."] },
  { image: "turkcell-mobil-asistan.jpg", title: "Turkcell Mobil Asistan", paragraphs: ["Turkcell Mobil Asistan, ilk ve tek operatör destekli Türkçe sanal asistan uygulamasıdır. Mobil Asistanınız Cell-in; trafik durumu, en yakın eczane, hastane ve restaurant, borsa bilgileri, tarife bilgileri gibi ihtiyaç duyabileceğiniz bilgileri konuşarak sorabileceğiniz ve sesli yanıt alabileceğiniz bir sanal asistan uygulamasıdır."] },
  { image: "turkcell-seyahat.jpg", title: "Turkcell Seyahat", paragraphs: ["Turkcell Seyahat uygulaması ile THY ve Anadolu Jet uçuşları için online check-in yapabilir, uçakların kalkış saatleri, rötar, iptal durumları ve kapı bilgilerini uçuş monitörü bölümünden takip edebilirsiniz.", "Ayrıca yurt içi ve dışı 100’den fazla şehir rehberine ulaşabilir, tatil önerilerini görebilir ve sizin için en uygun olan seyahati belirleyebilirsiniz. Seyahat listesini kullanarak bavulunuzu hazırlayabilir, ülkeler için gerekli vize evrakları hakkında bilgi edinebilirsiniz."] },
  { image: "avea-firsat.jpg", title: "Avea Fırsat", paragraphs: ["Avea Fırsat iPhone ve Android Telefon uygulamaları ile marka avantajlarını takip edebilir, fırsat kodları ile size özel indirimlerden yaralanabilirsiniz. Arkadaşlarınızın doğum günlerini takip edebilir, onlara uygulama içinden hiçbir ücret ödemeden konuşma, mesajlaşma, internet paketleri hediye edebilirsiniz."] },
  { image: "birlikte-egitim.jpg", title: "Birlikte Eğitim", paragraphs: ["Türkiye Sermaye Piyasaları Aracı Kuruluşları ile birlikte geliştirilen SPK lisanslama sınavına yönelik soru bankası uygulamasıdır."] },
];

const websiteProjects = [
  { image: "borsadirekt.webp", title: "Borsadirekt.com", paragraphs: ["Osmanlı Yatırım’ın web kanalında anlık piyasa izleme, veri analiz etme ve alım satım işlemlerini sunduğu bir kanaldır. Borsadirekt.com’da hisse senedi, altın, döviz, vadeli, opsiyon vb. enstrümanlara ait temel ve teknik bilgiler sunulmaktadır. Sitede ayrıca temettü, formasyon analizi, borsa blogu vb. farklı analiz araçları da kullanılabilir. Borsadirekt.com Osmanlı Yatırım’ın geliştirme taleplerine göre Matriks tarafından özel olarak geliştirilmiş bir web sitesi çözümüdür."] },
  { image: "osmanli-menkul-doviz.webp", title: "Osmanlı Menkul Döviz", paragraphs: ["Osmanlı Yatırım’ın döviz ve FX piyasaları konusunda hizmet veren web sayfasıdır. Müşterilere kaldıraçlı döviz işlemleri, vadeli kontratlar, varantlar hakkında bilgiler sunar. Sitenin ayrıca demo ve gerçek hesap açma ve FX Web Trader sayfaları bulunmaktadır."] },
  { image: "bes-fon-getirileri.webp", title: "BES Fon Getirileri", paragraphs: ["Matriks tarafından Bireysel Emeklilik Sistemi fonlarının analizi için geliştirilmiş bir web sitesidir. BES Fonlarının künyeleri, getirileri, fon karşılaştırma, istenen fonu bulma özellikleri sunar. Ayrıca yatırımcıların BES Fonları hakkında merak ettiği bilgileri öğrenebilecekleri bir web sitesidir."] },
];

// Kurumsal ürün detay sayfası: Ürün geliştirme. Eski web sitesindeki sayfanın içeriği (matriksdata.com → Ürünlerimiz →
// Kurumsal Hizmet ve Servisler → Ürün Geliştirme) ve görselleri. Doküman düzeninde (kullanıcı isteği, 2026-12-08; diğer
// kurumsal sayfalar gibi): sola yaslı başlık, tek metin sütunu, sağda "Bu sayfada" menüsü. Referans logoları (önceden
// kayan şerit) ızgarada, örnek projeler alt başlık + metin + ekran görüntüsü. Eski sayfada SSS yok. Koyu tema
// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

// Logo ızgarası: ince çizgili hücrelerde ortalı logolar (koyu logolar açık kutuda, şeritteki gibi)
function LogoGrid({ logos }: { logos: GridLogo[] }) {
  return (
    <ul className="grid grid-cols-2 overflow-hidden rounded-xl border border-secondary-border sm:grid-cols-3 md:grid-cols-4">
      {logos.map((logo) => (
        <li
          key={logo.name}
          title={logo.name}
          className="-mr-px -mb-px flex h-[120px] items-center justify-center border-r border-b border-secondary-border p-4"
        >
          <span className={logo.surface ? "rounded-[12px] bg-background-inverse p-2" : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              // App Store ikonları iOS'taki gibi yuvarlak köşeli (kenarın ~%22'si)
              className={logo.rounded ? "block max-w-full rounded-[22%] object-cover" : "block max-w-full object-contain"}
              style={{ width: logo.width * 0.75, height: logo.height * 0.75 }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

// Örnek proje: her proje çerçeveli kutuda (projeler birbirinden ayrışsın); masaüstünde başlık ve metin solda, ekran
// görüntüsü sağda (masaüstünde 280px yükseklik, kırpılır), mobilde alt alta, 16:9 (kullanıcı isteği, 2026-12-08)
function projectBlocks(projects: { image: string; title: string; paragraphs: string[] }[], alt: (t: string) => string) {
  return projects.map(
    (p): DocBlock => ({
      kind: "visual",
      node: (
        <article className="grid items-center gap-6 rounded-[20px] border border-secondary-border p-5 md:grid-cols-2 md:gap-8 md:p-6">
          <div className="flex flex-col gap-3">
            <h3 className="text-lg leading-6 font-semibold tracking-[-0.3px] text-foreground">{p.title}</h3>
            {p.paragraphs.map((text) => (
              <p key={text} className="text-[15px] leading-6 tracking-[-0.1px] text-foreground-secondary">
                {text}
              </p>
            ))}
          </div>
          <div className="overflow-hidden rounded-xl border border-secondary-border bg-background-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${IMG}/projeler/${p.image}`}
              alt={alt(p.title)}
              width={960}
              height={540}
              loading="lazy"
              className="aspect-video w-full object-cover select-none md:aspect-auto md:h-[280px]"
            />
          </div>
        </article>
      ),
    })
  );
}

export default function ProductDevelopmentPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar dark />
      <main className="bg-background">
        {/* TODO: Giriş cümlesi eski sayfada yok; tanım metninden türetilen geçici metin */}
        <DocArticle
          eyebrow="Kurumsal altyapı"
          title="Ürün geliştirme"
          lead="Kurumunuza özel ürün ve white-label çözümlerle teknoloji iş ortağınız."
          actions={<DocButton href="#iletisim">Satışla iletişime geç</DocButton>}
          tocLinks={[{ label: "Satışla iletişime geç", href: "#iletisim" }]}
          sections={[
            {
              id: "urun-gelistirme-nedir",
              title: "Ürün Geliştirme Nedir?",
              blocks: [
                {
                  kind: "p",
                  text: "Sıfırdan fintech uygulamaları veya yazılımları geliştirmek, özellikle finans piyasasına yeni giren şirketler için karmaşık, zorlayıcı ve maliyetli olabilir. Çoğu finansal kurum ve kuruluş bu karmaşık çözümleri, ihtiyacına yönelik olarak özel üretilmiş yazılım geliştirmeleri ile elde eder.",
                },
                {
                  kind: "p",
                  text: "Matriks geliştirdiği özel ürünler veya white-label çözümler ile Türkiye’de banka ve aracı kurumların teknolojik alt yapısını sağlayan, teknoloji departmanlarının bir parçası gibi çalışan iş ortağı olarak özgün ürünler sunar.",
                },
                // Kodla çizilmiş çizgisel illüstrasyon (kullanıcı isteği, 2026-12-09; önceki: el sıkışma fotoğrafı banner.jpg)
                { kind: "visual", node: <ProductDevIllustration /> },
              ],
            },
            {
              id: "ozel-urunler",
              title: "Özel Ürünler ve White-Label Çözümler",
              menuLabel: "Özel ürünler ve white-label",
              blocks: [
                // Listedeki iki değer öne çıkarılır
                {
                  kind: "stats",
                  items: [
                    { value: "20 yıl", label: "Ürün geliştirme ve alt yapı sağlayıcılığı" },
                    { value: "3.5 milyon+", label: "Aylık bireysel kullanıcı" },
                  ],
                },
                { kind: "p", text: "Matriks, İTÜ Arı Teknokent'de bulunan Ar-Ge merkezinde geniş mühendis kadrosu ile;" },
                {
                  kind: "checks",
                  items: [
                    "Hem finansal hem de ticari sektörlerin ürün geliştirme ve alt yapı sağlayıcılığı konusunda son 20 yılda tüm Türkiye'de adından oldukça bahsettirmiştir.",
                    "Birçok son kullanıcı farkında olmasa da Matriks tarafından geliştirilen ürünler aracılığıyla sermaye piyasalarında aksiyon alıyor ve veri takibi yapıyor.",
                    "Matriks geliştirdiği tüm ürünler ile bugün aylık 3.5 milyonun üzerinde bireysel kullanıcıya ulaşıyor.",
                    "Kendi markalı ürünlerinin yanında birçok özel ürün geliştirme ve \"white-label\" ürünlerle de sektörde geniş bir alana hizmet ediyor.",
                  ],
                },
              ],
            },
            {
              id: "referans-projeler",
              title: "Geliştirdiğimiz Mobil ve Web Trader Referans Projeleri",
              menuLabel: "Referans projeler",
              blocks: [{ kind: "visual", node: <LogoGrid logos={references} /> }],
            },
            {
              id: "mobil-projeler",
              title: "Geliştirdiğimiz Örnek Mobil Projeler",
              menuLabel: "Örnek mobil projeler",
              blocks: projectBlocks(mobileProjects, (t) => `${t} uygulama ekranı`),
            },
            {
              id: "website-projeleri",
              title: "Geliştirdiğimiz Örnek Website Projeleri",
              menuLabel: "Örnek website projeleri",
              blocks: [
                { kind: "visual", node: <LogoGrid logos={websiteLogos} /> },
                ...projectBlocks(websiteProjects, (t) => `${t} web sitesi`),
              ],
            },
          ]}
        />
        <div data-theme="inverse" className="bg-background">
          <ContactForm
            id="iletisim"
            title="Detaylı bilgi için iletişime geçin"
            products={["Ürün Geliştirme"]}
            sources={SOURCES}
            captcha="/images/kurumsal/veri-servisleri/captcha.png"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
