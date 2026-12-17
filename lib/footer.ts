import type { MenuItem } from "@/lib/navigation";

// Footer içeriği mevcut matriksdata.com footer'ından alındı.
// TODO: Linkler geçici; gerçek adreslerle güncellenecek.

export type FooterGroup = {
  /** Grubun başlığı (13/18 SemiBold, birincil renk) */
  label: string;
  items: MenuItem[];
};

/** Bir footer sütunu: alt alta başlıklı link grupları (aralarında 32px) */
export type FooterColumn = FooterGroup[];

const toItems = (titles: string[]): MenuItem[] => titles.map((title) => ({ title, href: "#" }));

/** Menü sütunları soldan sağa (Figma "Footer" 5905:21312; 5 sütun) */
export const footerColumns: FooterColumn[] = [
  [
    {
      label: "Hakkımızda",
      items: [
        { title: "Kurumsal", href: "#kurumsal" },
        { title: "Basında biz", href: "#basinda-biz" },
        { title: "Yatırımcı ilişkileri", href: "/yatirimci-iliskileri" },
        { title: "Borsa bilgileri", href: "/yatirimci-iliskileri" },
        { title: "Kurumsal yönetim", href: "/yatirimci-iliskileri/kurumsal-yonetim" },
        { title: "Faaliyet raporları", href: "/yatirimci-iliskileri/faaliyet-raporlari" },
        { title: "Kariyer", href: "/kariyer" },
      ],
    },
    {
      label: "Uzaktan destek",
      items: [
        { title: "Alpemix", href: "#alpemix" },
        { title: "TeamViewer", href: "#teamviewer" },
      ],
    },
    {
      label: "Yasal",
      items: [
        { title: "KVKK", href: "#kvkk" },
        // TODO: Çerez tercihleri penceresine bağlanacak
        { title: "Cookie seçenekleri", href: "#cookie" },
      ],
    },
  ],
  [
    {
      label: "Ürünler",
      items: [
        { title: "MatriksIQ Veri Terminali", href: "#matriksiq-veri-terminali" },
        { title: "Matriks Mobil IQ", href: "#matriks-mobil-iq" },
        { title: "Matriks Webtrader", href: "#matriks-web-trader" },
        { title: "IQx", href: "/urunler/iqx" },
        { title: "Prime Veri Terminali", href: "#matriks-prime-veri-terminali" },
        { title: "Algoritmik işlem ürünleri", href: "#algoritmik-islem-urunleri" },
      ],
    },
    {
      label: "Veri ve içerik sağlama",
      items: [
        { title: "Matriks Analist API", href: "/urunler/matriks-analist" },
        { title: "XML Feeder", href: "/urunler/xml-feeder" },
        { title: "Stream Server", href: "/urunler/stream-server" },
        { title: "DB Matriks", href: "/urunler/db-matriks" },
        { title: "İçerik yönetim sistemi", href: "/urunler/icerik-yonetim-sistemi" },
      ],
    },
  ],
  [
    {
      label: "Kurumsal altyapı",
      items: [
        { title: "Ürün geliştirme", href: "/urunler/urun-gelistirme" },
        { title: "Emir yönetim sistemleri", href: "/urunler/emir-yonetim-sistemleri" },
        { title: "Risk yönetim sistemleri", href: "/urunler/portfoy-risk-yonetim-sistemleri" },
        { title: "FIX gateway", href: "/urunler/fix-gateway-sistemleri" },
        { title: "ADK push server", href: "/urunler/adk-push-server" },
        { title: "Kurum markalı uygulamalar", href: "/urunler/kurum-markali-uygulamalar" },
        { title: "Kripto borsa altyapısı", href: "/urunler/kripto-borsa-altyapisi" },
        { title: "Veri hesaplama ve yayınlama", href: "/urunler/veri-hesaplama-ve-yayinlama" },
        { title: "FX Trader", href: "/urunler/fx-trader" },
      ],
    },
    {
      label: "Algoritmik işlem",
      items: [
        { title: "FinALGO", href: "/urunler/finalgo" },
        { title: "HFT ve piyasa yapıcılığı", href: "/urunler/hft" },
      ],
    },
  ],
  [
    {
      label: "Eğitim",
      // Eğitici videolar, Blog ve SSS /egitim sayfalarına gider (GitHub'daki Eğitim güncellemesiyle birleştirildi, 2026-12-16)
      items: [
        { title: "Eğitici videolar", href: "/egitim/egitici-videolar" },
        { title: "Blog", href: "/egitim/blog" },
        { title: "Yardım dokümanları", href: "#yardim-dokumantasyonlari" },
        { title: "Sık sorulan sorular", href: "/egitim/sikca-sorulan-sorular" },
      ],
    },
    {
      label: "Web sayfalarımız",
      items: [
        { title: "Algo kütüphanesi", href: "#algo-kutuphanesi" },
        { title: "Matriks akademi", href: "#matriks-akademi" },
        { title: "Matriks store", href: "#matriks-store" },
        { title: "BES fon getirileri", href: "#bes-fon-getirileri" },
      ],
    },
  ],
  [
    {
      label: "Diğer sayfalar",
      items: toItems([
        "Matriks zirve",
        "Haberler",
        "Hisse analizi",
        "Döviz ve altın",
        "Borsa",
        "Borsa İstanbul",
        "Tahvil",
        "Fon",
        "Menkul kıymetler",
        "Serbest piyasa",
        "Finansal piyasalar",
        "Yatırım",
        "Bono",
        "Borsa takip",
        "Hisse senedi",
        "Forex",
      ]).concat({ title: "Canlı borsa", href: "/piyasalar" }),
    },
  ],
];

/** Sol sütundaki sosyal medya ikonları, Figma'daki sırayla (components/social-icons adlarıyla). TODO: Linkler geçici */
export const socialLinks: MenuItem[] = [
  { title: "YouTube", href: "#youtube" },
  { title: "LinkedIn", href: "#linkedin" },
  { title: "X (Twitter)", href: "#x" },
  { title: "Instagram", href: "#instagram" },
  { title: "Facebook", href: "#facebook" },
];

/** BİST uyarıları (Figma'da iki paragraf, arada bir satır boşluk) */
export const bistDisclaimer = [
  "Borsa İstanbul A.Ş. (BİST) ve diğer piyasalara ait veriler Matriks Finansal Teknolojiler A.Ş. tarafından sağlanmaktadır. BİST verileri 15 dakika gecikmeli olarak sunulmaktadır. Veri kaynağı Borsa İstanbul A.Ş.'dir. BİST'e ait verilerin tüm hakları Borsa İstanbul A.Ş.'ye, diğer üçüncü taraf içerik sağlayıcılara ait verilerin hakları üçüncü taraf içerik sağlayıcılarına aittir. BİST isim ve logosu \"Koruma Marka Belgesi\" altında koruma altındadır ve izinsiz kullanılamaz.",
  'Bu veriler BİST\'in yazılı izni olmaksızın kopyalanamaz, çoğaltılamaz, yeniden yayımlanamaz veya dağıtılamaz. BİST isim ve logosu "Koruma Marka Belgesi" altında korunmakta olup izinsiz kullanılamaz, iktibas edilemez, değiştirilemez. BİST ismi altında açıklanan tüm bilgilerin telif hakları tamamen BİST\'e ait olup, tekrar yayınlanamaz.',
];
