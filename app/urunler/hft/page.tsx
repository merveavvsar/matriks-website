import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { AsideImage } from "@/components/kurumsal/aside-image";
import { FpgaArchitectureDiagram } from "@/components/kurumsal/fpga-architecture-diagram";
import { ComparisonTable } from "@/components/kurumsal/comparison-table";
import { ContactForm } from "@/components/kurumsal/contact-form";
import { DemoBrochureActions } from "@/components/kurumsal/demo-brochure-actions";
import { DocLink } from "@/components/kurumsal/doc-content";
import { HybridArchitectureDiagram } from "@/components/kurumsal/hybrid-architecture-diagram";
import { LatencyComparison } from "@/components/kurumsal/latency-comparison";
import { StatGrid, type Stat } from "@/components/kurumsal/stat-grid";
import { ServiceDoc, type ServiceProduct } from "@/components/kurumsal/service-content";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export const metadata: Metadata = {
  title: "HFT — Matriks",
  description:
    "Matriks Full FPGA ve Hibrit HFT ve Piyasa Yapıcılık Platformları: nanosaniye seviyesinde tick-to-trade, donanımda emir defteri, strateji ve risk kontrolü.",
  alternates: { canonical: "/urunler/hft" },
};

const IMG = "/images/kurumsal/hft";
// Kart ikonları: tasarım dosyasındaki ikon kütüphanesinden (Figma "Foundations → Icons"), tek renk çizgi ikon
const ICONS = `${IMG}/icons`;

// Kurumsal ürün detay sayfası: HFT. Eski web sitesindeki "Algoritmik İşlem Platformları → HFT" sayfası (matriksdata.com →
// Ürünlerimiz → Kurumsal Hizmet ve Servisler). Eski sitede FinALGO ile aynı sayfada sekmeydi; burada ayrı sayfa (kullanıcı
// isteği, 2026-12-07). Diğer kurumsal ürün sayfalarının düzeniyle: üst bölüm, ürün sekmeli ve yan menülü içerik,
// karşılaştırma tablosu ve iletişim formu. Eski sayfadaki "HFT Ürün Ailesi"nin iki ürünü (Full FPGA ve Hibrit) sekme;
// "#full-fpga" / "#hibrit" ilgili sekmeyi açar. Açık tema. Üst bölümün altındaki tanım bölümü ("Matriks Algoritmik İşlem
// Uygulamaları Nelerdir?") kullanıcı isteğiyle kaldırıldı (2026-12-07).
// Kullanıcı isteği: yalnızca eski sitedeki metinler kullanılır. Eski sitede iki parçalı başlıklar ("Neden Full FPGA?
// Geleneksel sistemlerin sınırını aşın") burada başlık + kalın giriş cümlesi. Görseller eski siteden; eski sitedeki
// özellik kutularının küçük çizimleri yerine ikon kütüphanesinden ikonlar
// Eski sitede Full FPGA "Genel Bakış"ın altındaki rakam şeridi
const FULL_FPGA_STATS: Stat[] = [
  { value: "<200", unit: "ns", title: "Tick-to-Trade", description: "Uçtan uca, ortalama 148 ns" },
  { value: "<70", unit: "ns", title: "LOB Güncelleme", description: "Derinlikli emir defteri oluşturma" },
  { value: "1024", title: "Enstrüman", description: "Eş zamanlı emir defteri takibi" },
  { value: "256", title: "Strateji Çifti", description: "Strateji başına gerçek zamanlı hedge" },
  { value: "6.2", unit: "ns", title: "Emir Paketleme", description: "OUCH paketinin donanımda üretimi" },
  { value: "0", title: "Jitter", description: "Donanımsal deterministik çalışma" },
];

// Eski sitede Hibrit "Genel Bakış"ın altındaki rakam şeridi (metinler aynen; kullanıcı isteği, 2026-12-07)
const HYBRID_STATS: Stat[] = [
  { value: "≤2.5", unit: "µs", title: "Tick-to-Trade", description: "Uçtan uca ortalama gecikme" },
  { value: "<70", unit: "ns", title: "LOB Güncelleme", description: "FPGA üzerinde emir defteri oluşturma" },
  { value: "144", title: "Enstrüman", description: "FPGA’da eş zamanlı emir defteri takibi" },
  { value: "FPGA", unit: "+CPU", title: "Hibrit Mimari", description: "Donanımda veri, yazılımda strateji" },
];

const fullFpga: ServiceProduct = {
  name: "Full FPGA HFT ve Piyasa Yapıcılık",
  slug: "full-fpga",
  blocks: [
    {
      title: "Matriks Full FPGA HFT ve Piyasa Yapıcılık Platformu",
      menuLabel: "Genel Bakış",
      lead: "Uçtan uca donanım, ultra düşük gecikme.",
      // Öne çıkanlar onay işaretli listede (doküman düzeni, 2026-12-08)
      doc: [
        {
          kind: "p",
          text: "Piyasa verisinin kablodan girdiği andan emrin borsaya ulaştığı ana kadar tüm kritik yol tek bir FPGA çipi üzerinde çalışır. İşletim sistemi, sürücü ve CPU kuyrukları devreden çıkar; geriye nanosaniye seviyesinde, öngörülebilir bir işlem hızı kalır.",
        },
        {
          kind: "checks",
          items: [
            "< 200 ns tick-to-trade (ortalama 148 ns)",
            "Emir defteri, strateji ve risk kontrolü donanımda",
            "ITCH / OUCH protokollerine doğrudan bağlantı",
          ],
        },
      ],
      // Eski sitedeki gibi demo ve broşür butonları; broşür eski sitedeki Türkçe PDF (dil seçeneği kaldırıldı; kullanıcı
      // isteği, 2026-12-07)
      actions: (
        <DemoBrochureActions brochureHref="https://www.matriksdata.com/website/uploads/matriks-full-fpga-hft-brosur-tr.pdf" />
      ),
      // Eski sitede burada duran mimari şemasının (full-fpga-mimari.webp) sitenin diliyle yeniden çizimi; içerik aynı.
      // Metnin altında, içerik sütununun tam genişliğinde (kullanıcı isteği, 2026-12-09: şema daha yatay)
      aside: (
        <div className="w-full">
          <FpgaArchitectureDiagram />
        </div>
      ),
      // Altında eski sitedeki Genel Bakış'tan sonraki rakam şeridi (metinler aynen)
      visual: <StatGrid label="Full FPGA performans değerleri" items={FULL_FPGA_STATS} />,
    },
    {
      title: "Neden Full FPGA?",
      lead: "Geleneksel sistemlerin sınırını aşın.",
      // Paragrafın ikinci cümlesi (sorunun sonucu) uyarı kutusunda
      doc: [
        {
          kind: "p",
          text: "CPU tabanlı trading sistemleri, işletim sistemi kesmeleri ve işlemci kuyrukları nedeniyle mikrosaniyeler hatta milisaniyeler seviyesinde dalgalanma (jitter) yaşar.",
        },
        { kind: "callout", tone: "warning", text: "Volatil anlarda bu gecikme, kaçan fırsat ve artan risk demektir." },
      ],
      // Grafik metnin sağında (kullanıcı isteği: alt alta değil, yan yana)
      aside: (
        <AsideImage
          src={`${IMG}/full-fpga-neden.webp`}
          width={1200}
          height={800}
          alt="Emir başına gecikme grafiği: CPU tabanlı sistemde sıçramalar, Matriks Full FPGA'da sabit çizgi"
          wide
        />
      ),
      // Eski sitedeki gibi "Sorun" / "Çözüm" etiketli kartlar; çözüm kartı vurgulu (kullanıcı isteği, 2026-12-07)
      cards: [
        {
          title: "İşletim Sistemi Katmanı",
          description: "Kesme gecikmeleri ve süreç bağlam değiştirme maliyeti",
          badge: "Sorun",
        },
        {
          title: "CPU Kuyrukları",
          description: "Değişken yük altında öngörülemeyen gecikme",
          badge: "Sorun",
        },
        {
          title: "Full FPGA",
          description: "CPU kritik yoldan çıkar; her işlem aynı sürede, deterministik olarak tamamlanır",
          badge: "Çözüm",
          highlight: true,
        },
      ],
    },
    {
      title: "Nasıl çalışır?",
      lead: "Sıfır CPU, tamamen donanımsal akış.",
      paragraphs: [
        "Veri işleme, strateji kararı ve TCP üzerinden emir gönderimi tek bir çip içinde nanosaniyeler içinde tamamlanır; hiçbir yazılım katmanı devreye girmez.",
      ],
      // Eski sitedeki gibi numaralı adımlar, aralarında ok ve altta değer etiketi (kullanıcı isteği, 2026-12-07)
      steps: [
        {
          title: "Piyasa Verisi Girişi",
          description: "Borsadan gelen ITCH / GLIMPSE verisi donanım seviyesinde ayrıştırılır, emir defteri anında güncellenir.",
          metric: "< 70 ns",
        },
        {
          title: "Donanımsal Karar",
          description: "Strateji motoru en iyi fiyat seviyelerini işler; risk motoru limitleri aynı saat döngüsünde denetler.",
          metric: "Deterministik",
        },
        {
          title: "Emir İletimi",
          description: "OUCH emri donanımda paketlenir ve yerleşik TCP motoru ile doğrudan borsaya gönderilir.",
          metric: "Toplam < 200 ns (ort. 148 ns)",
        },
      ],
    },
    {
      title: "Platform modülleri",
      lead: "Tek çipte uçtan uca işlem hattı.",
      // Her modül ayrı panelde, görseller geniş (kullanıcı isteği, 2026-12-07: kartların hangi modüle ait olduğu belli olsun)
      subPanels: true,
      // Eski sitedeki dört modül: metin solda, modül çizimi sağda; başlık üstünde modül etiketi, altta değer / özellik
      // kartları (eski sitedeki metinler; kullanıcı isteği, 2026-12-07)
      sub: [
        {
          badge: "LOB Engine",
          badgeTone: "blue",
          title: "Limit Emir Defteri Yönetimi",
          paragraphs: [
            "Borsadan gelen ham ITCH ve GLIMPSE verisi donanımda ayrıştırılır. 1024 enstrümanın derinlikli emir defteri 70 nanosaniyenin altında oluşturulur ve güncellenir; en iyi fiyat seviyeleri anında strateji motoruna aktarılır.",
          ],
          aside: (
            <AsideImage
              src={`${IMG}/full-fpga-lob.webp`}
              width={1200}
              height={900}
              alt="LOB motoru: ITCH / GLIMPSE akışından oluşturulan alış-satış emir defteri"
              wide
            />
          ),
          stats: [
            { value: "1024", label: "Eş zamanlı enstrüman" },
            { value: "<70 ns", label: "LOB oluşturma süresi" },
            { value: "Top-N", label: "Anlık stratejiye aktarım" },
          ],
        },
        {
          badge: "Strateji Motoru",
          badgeTone: "lavender",
          title: "Donanımda Koşan Stratejiler",
          paragraphs: [
            "Stratejiler doğrudan FPGA üzerinde çalışır. Strateji başına 256 farklı çift için çok seviyeli fiyat koridorları oluşturulur.",
          ],
          aside: (
            <AsideImage
              src={`${IMG}/full-fpga-strateji.webp`}
              width={1200}
              height={900}
              alt="Strateji motoru: kotasyon koridoru, satış ve alış kademeleri, hedge emirleri"
              wide
            />
          ),
          cards: [
            { title: "Piyasa Yapıcı Strateji", description: "Çift taraflı kotasyon ile likidite" },
            { title: "Pasif Risk Yönetimi", description: "Pozisyona göre otomatik hedge" },
            { title: "Anında Tepki", description: "Nanosaniyede kotasyon güncelleme" },
            { title: "Modüler Yapı", description: "Yeni algoritmaların kolay entegrasyonu" },
            { title: "Manuel Emir", description: "Arayüzden elle emir gönderimi" },
            { title: "Set & Forget", description: "Tamamen otomatik çalışan algoritmalar" },
          ],
        },
        {
          badge: "TCP Motoru",
          badgeTone: "green",
          title: "Doğrudan ve Güvenli Ağ İletişimi",
          paragraphs: [
            "OUCH standardındaki emir paketleri ağ kartı seviyesinde 6.2 nanosaniye içinde oluşturulup borsaya iletilmeye başlanır. İşletim sistemi ağ yığını tamamen devre dışıdır.",
          ],
          aside: (
            <AsideImage
              src={`${IMG}/full-fpga-tcp.webp`}
              width={1200}
              height={900}
              alt="TCP motoru: FPGA'dan borsaya OUCH 5.0 paketleri, 16 eş zamanlı oturum"
              wide
            />
          ),
          stats: [
            { value: "6.2 ns", label: "Paket oluşturma" },
            { value: "16", label: "Eş zamanlı oturum" },
            { value: "OUCH 5.0", label: "Standart emir formatı" },
          ],
        },
        {
          badge: "Risk & Güvenlik",
          badgeTone: "orange",
          title: "Nanosaniyeler İçinde Risk ve Limit Kontrolü",
          paragraphs: [
            "Her emir borsaya gitmeden hemen önce donanımsal limit kontrollerinden geçer. Hatalı veya limit dışı emirler nanosaniyeler içinde bloke edilir.",
          ],
          aside: (
            <AsideImage
              src={`${IMG}/full-fpga-risk.webp`}
              width={1200}
              height={900}
              alt="Donanımsal risk motoru: emirler pozisyon, fiyat ve hız limitlerinden geçer, limit dışı emirler bloke edilir"
              wide
            />
          ),
          cards: [
            { title: "Pozisyon Sınırları", description: "Enstrüman bazlı maksimum ve net pozisyon" },
            { title: "Kayan Pencere Hacim", description: "Sliding-window emir hızı sınırlama" },
            { title: "Stop-Loss Tetikleyici", description: "Hedge için otomatik zarar kes" },
            { title: "Anlık Bloke", description: "Limit dışı emirler donanımda engellenir" },
          ],
        },
      ],
    },
    {
      title: "Strateji kütüphanesi",
      lead: "Hazır ve özelleştirilebilir algoritmalar.",
      paragraphs: [
        "Piyasa yapıcılıktan spread arbitrajına kadar en çok talep gören stratejiler donanıma gömülü olarak sunulur; size özel algoritmalar modüler yapıya entegre edilir.",
      ],
      cards: [
        {
          title: "SSF Piyasa Yapıcılık",
          description: "Pay vadeli kontratlarında çift taraflı, 3 kademe kotasyon ve otomatik hedge",
          icon: `${ICONS}/bar-chart-square-up-01.svg`,
        },
        {
          title: "FaK / FoK Spread",
          description: "Spread koşulu oluştuğu anda Fill-and-Kill / Fill-or-Kill emri",
          icon: `${ICONS}/arrow-switch.svg`,
        },
        {
          title: "Takvim Spread",
          description: "Farklı vadeler arasındaki fiyat farkından yararlanan işlemler",
          icon: `${ICONS}/line-chart-up-01.svg`,
        },
        {
          title: "Sepet & Endeks",
          description: "Endeks ve sepet bileşenleri arasında eş zamanlı işlem",
          icon: `${ICONS}/package-01.svg`,
        },
        {
          title: "ETF",
          description: "ETF ve dayanak varlıklar arasında fiyatlama stratejileri",
          icon: `${ICONS}/coins.svg`,
        },
        {
          title: "Özel Algoritmalar",
          description: "Size özel stratejilerin FPGA’ya entegrasyonu",
          icon: `${ICONS}/code-02.svg`,
        },
      ],
    },
    {
      title: "Entegrasyon",
      lead: "Kolay yönetim, anlık izleme.",
      paragraphs: [
        "Donanımın yönetimi ve konfigürasyonu, yüksek hızlı PCIe arayüzü üzerinden ana bilgisayardaki kontrol yazılımı ile yapılır.",
      ],
      // Eski sitedeki gibi: solda metin, sağda kontrol yazılımı ekranı (kırpılmadan); üç özellik ikisinin altında yan yana
      // kartlarda (kullanıcı isteği, 2026-12-07)
      cards: [
        { title: "PCIe Bağlantısı", description: "Yüksek hızlı host – FPGA iletişimi", icon: `${ICONS}/link.svg` },
        {
          title: "Parametre Güncelleme",
          description: "Enstrüman listesi, risk limitleri ve strateji ayarları",
          icon: `${ICONS}/settings.svg`,
        },
        {
          title: "Anlık Raporlama",
          description: "Emir durumu, pozisyon ve sistem bildirimleri",
          icon: `${ICONS}/file-text.svg`,
        },
      ],
      // Metin solda, kontrol yazılımı ekranı sağda (kullanıcı isteği, 2026-12-08); kartlar ikisinin altında
      asideRight: true,
      // Orta genişlikte 320px (yazıya yer kalsın), geniş ekranda 440px
      aside: (
        <div className="w-full md:w-[320px] lg:w-[440px]">
          <AsideImage
            src={`${IMG}/full-fpga-kontrol-yazilimi.webp`}
            width={1220}
            height={687}
            alt="Kontrol yazılımı ekranı: emir, pozisyon ve strateji tabloları"
            wide
          />
        </div>
      ),
      // Eski sitedeki gecikme karşılaştırma grafiği
      sub: [{ title: "Uçtan uca gecikme karşılaştırması", visual: <LatencyComparison /> }],
    },
  ],
};

const hybrid: ServiceProduct = {
  name: "Hibrit HFT ve Piyasa Yapıcılık",
  slug: "hibrit",
  blocks: [
    {
      title: "Matriks Hibrit HFT ve Piyasa Yapıcılık Platformu",
      menuLabel: "Genel Bakış",
      lead: "Donanım hızı, yazılım esnekliği.",
      doc: [
        {
          kind: "p",
          text: "Piyasa verisi ve emir defteri tamamen FPGA üzerinde işlenir; stratejiler ve OUCH emir iletimi Linux tabanlı CPU üzerinde çalışır. Böylece donanımın hızını, yazılımın sunduğu sınırsız strateji esnekliğiyle birleştirirsiniz.",
        },
        {
          kind: "checks",
          items: [
            "Ortalama ≤ 2.5 µs tick-to-trade",
            "Emir defteri tamamen FPGA üzerinde, 70 ns altında",
            "Stratejiler ve OUCH CPU üzerinde, tam esneklik",
          ],
        },
      ],
      // Metnin altında demo butonu, onun altında eski sitedeki hibrit-mimari.webp şemasının sitenin diliyle yeniden
      // çizimi (içerik aynı); içerik sütununun tam genişliğinde (kullanıcı isteği, 2026-12-09: şema daha yatay)
      actions: <DemoBrochureActions />,
      aside: (
        <div className="w-full">
          <HybridArchitectureDiagram />
        </div>
      ),
      // Altında eski sitedeki rakam şeridi (Full FPGA'daki gibi kartlarda)
      visual: <StatGrid label="Hibrit performans değerleri" items={HYBRID_STATS} />,
    },
    {
      title: "Kimler için?",
      lead: "Kural tabanlı trading için tam size göre.",
      paragraphs: ["Matriks HFT platformu çok düşük gecikmeli ve kural temelli emir gönderebilen bir altyapıdır."],
      cards: [
        {
          title: "BIST Pay ve VİOP",
          description: "Kurala bağlı (algoritmik) trading yapan kurumlar",
          icon: `${ICONS}/bank.svg`,
        },
        {
          title: "VWAP / TWAP",
          description: "Büyük emirleri zamana ve hacme yayarak gerçekleştirme",
          icon: `${ICONS}/line-chart-up-01.svg`,
        },
        {
          title: "Arbitraj ve Pairs Trading",
          description: "İlişkili enstrümanlar arasındaki fiyat farklarından yararlanma",
          icon: `${ICONS}/arrow-switch.svg`,
        },
        {
          title: "Piyasa Yapıcılık",
          description: "Çift taraflı kotasyon ile likidite sağlama",
          icon: `${ICONS}/bar-chart-square-up-01.svg`,
        },
        {
          title: "Kolokasyon",
          description: "Kolokasyonda yeri olan veya yer almayı planlayan kurumlar",
          icon: `${ICONS}/server-02.svg`,
        },
        {
          title: "Özel Stratejiler",
          description: "Kendi stratejisini geliştirip çalıştırmak isteyen ekipler",
          icon: `${ICONS}/code-02.svg`,
        },
      ],
    },
    {
      title: "Nasıl çalışır?",
      lead: "Donanımda veri, yazılımda strateji.",
      paragraphs: [
        "Gecikmeye en duyarlı adım olan emir defteri FPGA’da çalışır; karar ve emir gönderimi esnek CPU yazılımına bırakılır.",
      ],
      // Eski sitedeki gibi numaralı adımlar, aralarında ok ve altta değer etiketi (Full FPGA'daki gibi; kullanıcı isteği,
      // 2026-12-07)
      steps: [
        {
          title: "FPGA’da Emir Defteri",
          description: "Borsadan gelen piyasa verisi FPGA üzerinde ayrıştırılır; 144 enstrümanın emir defteri donanımda oluşturulur.",
          metric: "< 70 ns",
        },
        {
          title: "CPU’da Strateji",
          description: "Emir defteri PCIe ile Linux tabanlı CPU’ya aktarılır; hazır veya size özel stratejiler multi-core olarak çalışır.",
          metric: "Tam esneklik",
        },
        {
          title: "OUCH ile Emir İletimi",
          description: "Strateji kararları CPU üzerindeki OUCH bağlantısıyla, çoklu kanaldan borsaya iletilir.",
          metric: "Toplam ort. ≤ 2.5 µs",
        },
      ],
    },
    {
      title: "Özellikler",
      lead: "Hız, kontrol ve ölçeklenebilirlik.",
      cards: [
        {
          title: "Çok Hızlı ve Çok Düşük Gecikmeli",
          description: "FPGA üzerindeki emir defteri ve optimize CPU yazılımıyla ortalama ≤ 2.5 µs tick-to-trade.",
          icon: `${ICONS}/activity.svg`,
        },
        {
          title: "FPGA Kullanımı",
          description: "Piyasa verisi ayrıştırma ve emir defteri oluşturma tamamen FPGA üzerinde, 70 ns altında.",
          icon: `${ICONS}/server-02.svg`,
        },
        {
          title: "Multi-thread ve Multi-core Yönetimi",
          description: "Stratejiler ayrı çekirdeklere dağıtılarak paralel ve kesintisiz çalışır.",
          icon: `${ICONS}/layout-grid-01.svg`,
        },
        {
          title: "Çoklu Enstrüman ve Hesap Kullanımı",
          description: "144 enstrümanda ve birden fazla hesapla aynı anda işlem yapın.",
          icon: `${ICONS}/layers-03.svg`,
        },
        {
          title: "Gerçek Borsa Simülasyonu / Backtest",
          description: "Stratejilerinizi canlıya almadan önce gerçekçi borsa koşullarında test edin.",
          icon: `${ICONS}/arrow-refresh-01.svg`,
        },
        {
          title: "Çoklu Seviyede Log Dosyası Oluşturma",
          description:
            "Emir, strateji ve sistem olayları seviyelendirilmiş olarak kayıt altına alınır; denetim ve analiz kolaylaşır.",
          icon: `${ICONS}/file-search-01.svg`,
        },
      ],
    },
    {
      title: "Strateji ekosistemi",
      lead: "Kendi sisteminizi inşa edin.",
      paragraphs: [
        "Matriks HFT ekosisteminin sunduğu finansal strateji havuzundan ihtiyacınıza göre seçim yaparak sisteminizi kurarsınız. Hazır stratejilerin yanında kendi özel stratejilerinizi de çalıştırabilir, esnek emir altyapısıyla çoklu kanaldan emir gönderebilirsiniz.",
      ],
      cards: [
        { title: "Strateji Havuzu", description: "Hazır, test edilmiş stratejiler", icon: `${ICONS}/package-01.svg` },
        { title: "Özel Stratejiler", description: "Size ait algoritmaları çalıştırın", icon: `${ICONS}/code-02.svg` },
        { title: "Piyasa Yapıcılık", description: "Çift taraflı kotasyon", icon: `${ICONS}/bar-chart-square-up-01.svg` },
        { title: "VWAP / TWAP", description: "Zaman ve hacim bazlı icra", icon: `${ICONS}/line-chart-up-01.svg` },
        { title: "Çoklu Kanal", description: "Birden fazla kanaldan emir", icon: `${ICONS}/git-branch-01.svg` },
        { title: "OUCH Bağlantısı", description: "CPU üzerinden doğrudan borsaya", icon: `${ICONS}/link.svg` },
      ],
    },
  ],
};

const products = [fullFpga, hybrid];

const COMPARISON_TITLE = "Hangi HFT platformu size uygun?";

// Eski sitedeki "Hangi HFT platformu size uygun?" tablosu (sütunlar eski sitedeki gibi: önce Hibrit, sonra Full FPGA)
const COMPARISON = {
  // Full FPGA vurgulu (kullanıcı isteği, 2026-12-07: iki sütun birbirinden ayrışsın); sade tabloda başlıkta yalnızca ürün
  // adı (kullanıcı isteği, 2026-12-09)
  columns: [
    { title: "Hibrit HFT ve Piyasa Yapıcılık" },
    { title: "Full FPGA HFT ve Piyasa Yapıcılık", highlight: true },
  ],
  rows: [
    {
      label: "Mimari",
      values: ["Emir defteri FPGA’da; OUCH, strateji ve risk yönetimi CPU üzerinde", "Uçtan uca FPGA, kritik yolda CPU yok"],
    },
    { label: "Tick-to-trade", values: ["Ortalama ≤ 2.5 µs", "< 200 ns (ortalama 148 ns)"] },
    { label: "Emir defteri (LOB)", values: ["FPGA’da, < 70 ns · 144 enstrüman", "FPGA’da, < 70 ns · 1024 enstrüman"] },
    {
      label: "Strateji esnekliği",
      values: [
        "Geniş strateji havuzu, kullanıcıya özel stratejiler, VWAP / TWAP",
        "Donanıma gömülü yüksek hızlı stratejiler, özel algoritma entegrasyonu",
      ],
    },
    {
      label: "Öne çıkan kullanım",
      values: [
        "Algoritmik trading, arbitraj, pairs trading, kolokasyon",
        "Piyasa yapıcılık, spread ve hedge, gecikmeye en duyarlı stratejiler",
      ],
    },
    {
      label: "Kimler için?",
      values: ["Esneklik ve hızı birlikte arayan kurumlar", "Her nanosaniyenin önemli olduğu kurumsal HFT masaları"],
    },
  ],
};

// Eski sitedeki "Biz nereden ulaştınız?" seçenekleri
const SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];

export default function HftPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      {/* Açık tema (kullanıcı isteği, 2026-12-07; önceden koyu) */}
      <main data-theme="inverse" className="bg-background text-foreground">
        {/* Alt metin eski sayfadaki "Kimler için?" bölümünün cümlesi; buton eski sitedeki "Demo Talep Et" */}
        <ServiceDoc
          eyebrow="Algoritmik işlem"
          title="HFT"
          lead="Matriks HFT platformu çok düşük gecikmeli ve kural temelli emir gönderebilen bir altyapıdır."
          cta={{ label: "Demo talep edin", href: "#iletisim" }}
          // Ürün ailesi: iki platforma bağlantı kartları (alt metinler bölümlerin giriş cümleleri, değer karşılaştırma
          // tablosundan) ve karşılaştırma tablosuna not (doküman düzeni, 2026-12-08)
          intro={{
            title: "HFT Ürün Ailesi",
            paragraphs: [],
            blocks: [
              {
                kind: "cards",
                columns: 2,
                items: [
                  {
                    title: fullFpga.name,
                    description: "Uçtan uca donanım, ultra düşük gecikme.",
                    meta: "< 200 ns tick-to-trade",
                    href: `#${fullFpga.slug}`,
                  },
                  {
                    title: hybrid.name,
                    description: "Donanım hızı, yazılım esnekliği.",
                    meta: "Ort. ≤ 2.5 µs tick-to-trade",
                    href: `#${hybrid.slug}`,
                  },
                ],
              },
              {
                kind: "callout",
                tone: "tip",
                title: COMPARISON_TITLE,
                text: <DocLink href="#karsilastirma">Karşılaştırma tablosu</DocLink>,
              },
            ],
          }}
          products={products}
          tocExtra={[{ label: COMPARISON_TITLE, href: "#karsilastirma" }]}
        />
        <ComparisonTable id="karsilastirma" title={COMPARISON_TITLE} {...COMPARISON} />
        <div className="bg-background">
          <ContactForm
            id="iletisim"
            title="Detaylı bilgi için iletişime geçin"
            products={products.map((p) => p.name)}
            sources={SOURCES}
            captcha="/images/kurumsal/veri-servisleri/captcha.png"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
