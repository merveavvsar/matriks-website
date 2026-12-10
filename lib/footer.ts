import type { MenuGroup, MenuItem } from "@/lib/navigation";

// Footer içeriği mevcut matriksdata.com footer'ından alındı.
// TODO: Linkler geçici; gerçek adreslerle güncellenecek.

export type FooterColumn = {
  /** Sütunun üstündeki küçük etiket (12/16 SemiBold, mavi) */
  label: string;
  /** Alt alta link grupları; ilk grubun etiketi sütun etiketi, sonrakilerin etiketi isteğe bağlı (ör. "Yasal") */
  groups: MenuGroup[];
};

const toItems = (titles: string[]): MenuItem[] => titles.map((title) => ({ title, href: "#" }));

/** Menü sütunları soldan sağa (Figma "Footer" 5686:79491; 4 sütun, "Web sayfalarımız" Eğitim sütununda) */
export const footerColumns: FooterColumn[] = [
  {
    label: "Hakkımızda",
    groups: [
      {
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
        label: "Yasal",
        items: [
          { title: "KVKK", href: "#kvkk" },
          // TODO: Çerez tercihleri penceresine bağlanacak
          { title: "Cookie seçenekleri", href: "#cookie" },
        ],
      },
    ],
  },
  {
    label: "Ürünler",
    groups: [
      {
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
        items: [
          { title: "Veri ve içerik sağlayıcı servisler", href: "/urunler/veri-ve-icerik-saglayici-servisler" },
          { title: "Ürün geliştirme", href: "#urun-gelistirme" },
          { title: "Algoritmik işlem platformları", href: "#algoritmik-islem-platformlari" },
          { title: "İçerik yönetim sistemi", href: "#icerik-yonetim-sistemi" },
          { title: "OMS ürünleri", href: "#oms-urunleri" },
          { title: "App in App", href: "#app-in-app" },
          { title: "Mobil SDK", href: "#mobil-sdk" },
          { title: "Veri hesaplama ve yayınlama hizmeti", href: "#veri-hesaplama-ve-yayinlama-hizmetleri" },
          { title: "FX Trader", href: "#fx-trader" },
        ],
      },
    ],
  },
  {
    label: "Eğitim",
    groups: [
      {
        items: [
          { title: "Yardım dokümanı", href: "#yardim-dokumantasyonu" },
          { title: "Eğitici videolar", href: "#egitici-videolar" },
          { title: "Blog", href: "#blog" },
          { title: "Youtube kanalı", href: "#youtube" },
          { title: "Sık sorulan sorular", href: "#sss" },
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
      {
        label: "Uzaktan destek",
        items: [
          { title: "TeamViewer", href: "#teamviewer" },
          { title: "Alpemix", href: "#alpemix" },
        ],
      },
    ],
  },
  {
    label: "Diğer sayfalar",
    groups: [
      {
        items: toItems([
          "Matriks zirve",
          "Blog",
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
  },
];

/** Sol sütundaki sosyal medya ikonları, Figma'daki sırayla (components/social-icons adlarıyla). TODO: Linkler geçici */
export const socialLinks: MenuItem[] = [
  { title: "YouTube", href: "#youtube" },
  { title: "LinkedIn", href: "#linkedin" },
  { title: "X (Twitter)", href: "#x" },
  { title: "Instagram", href: "#instagram" },
  { title: "Facebook", href: "#facebook" },
];

/** BİST uyarıları (Figma'da tek paragraf; footer'da birleştirilerek gösterilir) */
export const bistDisclaimer = [
  "Borsa İstanbul A.Ş. (BİST) ve diğer piyasalara ait veriler Matriks Finansal Teknolojiler A.Ş. tarafından sağlanmaktadır. BİST verileri 15 dakika gecikmeli olarak sunulmaktadır. Veri kaynağı Borsa İstanbul A.Ş.'dir. BİST'e ait verilerin tüm hakları Borsa İstanbul A.Ş.'ye, diğer üçüncü taraf içerik sağlayıcılara ait verilerin hakları üçüncü taraf içerik sağlayıcılarına aittir. BİST isim ve logosu \"Koruma Marka Belgesi\" altında koruma altındadır ve izinsiz kullanılamaz. Bu veriler BİST'in yazılı izni olmaksızın kopyalanamaz, çoğaltılamaz, yeniden yayımlanamaz veya dağıtılamaz.",
  'BİST isim ve logosu "Koruma Marka Belgesi" altında korunmakta olup izinsiz kullanılamaz, iktibas edilemez, değiştirilemez. BİST ismi altında açıklanan tüm bilgilerin telif hakları tamamen BİST\'e ait olup, tekrar yayınlanamaz.',
];
