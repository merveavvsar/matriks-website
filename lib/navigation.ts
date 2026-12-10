export type MenuItem = {
  title: string;
  href: string;
};

export type MenuGroup = {
  /** Grup başlığı (açılır menüde sütunun üstündeki küçük mavi etiket) */
  label?: string;
  items: MenuItem[];
};

/** Menünün sağındaki öne çıkan alan (görsel, başlık, kısa metin ve link) */
export type MenuFeature = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  /** Site dışına giden link; yeni sekmede açılır */
  external?: boolean;
  /** Görsel (Figma'dan, olduğu gibi) */
  image: string;
};

export type Menu = {
  /** Her sütun bir grup: etiket, linkler ve altta sıra numarası */
  columns: MenuGroup[];
  /** Sağdaki öne çıkan alan (Ürünler menüsünde "Yenilikler") */
  feature?: MenuFeature;
};

export type NavLink = {
  label: string;
  href: string;
  /** Varsa, linkin üzerine gelince açılan menü */
  menu?: Menu;
};

// Metinler ve sıralama Figma'daki gibi (Ürünler 5390:35848, Eğitim 5390:36548, Bize Ulaşın 5394:37266).
// TODO: Linkler geçici; gerçek adreslerle güncellenecek.
const productGroups: MenuGroup[] = [
  {
    label: "Bireysel ürünler",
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
    label: "Kurumsal çözümler",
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
];

// Öne çıkan alan (Figma 5390:35848, 2026-11-17): Matriks Zirve 2026 videosu. Açıklamadaki "güçlü" Figma'daki gibi
// TODO: "Hemen izle" linki geçici (video adresi verilmedi)
const productsFeature: MenuFeature = {
  eyebrow: "Matriks Zirve 2026",
  title: "Sermaye piyasalarının yapay zeka ile dönüşümü",
  description:
    "Yapay zekanın sermaye piyasalarına güçlü, finansal teknolojilerdeki kullanımı ve yarının fırsatlarını birlikte konuştuk.",
  cta: "Hemen izle",
  href: "#matriks-zirve",
  image: "/images/nav/zirve-2026.jpg",
};

// TODO: Linkler geçici
const educationGroup: MenuGroup = {
  label: "Eğitim içerikleri",
  items: [
    { title: "Eğitim", href: "#egitim" },
    { title: "YouTube videoları", href: "#youtube-videolari" },
    { title: "Blog", href: "#blog" },
  ],
};

const contactGroups: MenuGroup[] = [
  {
    label: "Kurumsal",
    items: [
      { title: "Matriks’e bakış", href: "/kurumsal/matrikse-bakis" },
      { title: "Basında biz", href: "/kurumsal/basinda-biz" },
      { title: "Kilometre taşları", href: "/kurumsal/kilometre-taslari" },
      { title: "İletişim", href: "/kurumsal/iletisim" },
    ],
  },
  {
    label: "Yatırımcı ilişkileri",
    items: [
      { title: "Borsa bilgileri", href: "/yatirimci-iliskileri" },
      { title: "Kurumsal yönetim", href: "/yatirimci-iliskileri/kurumsal-yonetim" },
      { title: "Faaliyet raporları", href: "/yatirimci-iliskileri/faaliyet-raporlari" },
      { title: "Mali tablo ve denetçi raporu", href: "/yatirimci-iliskileri/mali-tablo-ve-denetci-raporu" },
      { title: "Sorumluluk beyanları", href: "/yatirimci-iliskileri/sorumluluk-beyanlari" },
      // Mevcut sitedeki sırayla (unutulmuştu, kullanıcı isteğiyle eklendi, 2026-12-10)
      { title: "Yatırımcı sunumları", href: "/yatirimci-iliskileri/yatirimci-sunumlari" },
      { title: "İhraç belgeleri", href: "/yatirimci-iliskileri/ihrac-belgeleri" },
      { title: "Özel durum açıklamaları", href: "https://www.kap.org.tr/tr/sirket-bilgileri/ozet/8acae2c575a1b5b60177de29c7177130" },
      { title: "İçsel bilgi erişim listesi", href: "/yatirimci-iliskileri/icsel-bilgi-erisim-listesi" },
      { title: "Sürdürülebilirlik raporları", href: "/yatirimci-iliskileri/surdurulebilirlik-raporlari" },
      { title: "Sıkça sorulan sorular", href: "/yatirimci-iliskileri/sikca-sorulan-sorular" },
      { title: "Bilgi toplumu hizmetleri", href: "https://e-sirket.mkk.com.tr/esir/Dashboard.jsp#/sirketbilgileri/20086" },
    ],
  },
  {
    label: "Kariyer",
    items: [
      { title: "Matriks’te hayat", href: "/kariyer/matrikste-hayat" },
      { title: "Açık pozisyonlar", href: "/kariyer/acik-pozisyonlar" },
    ],
  },
];

// Sıralama ve adlar Figma "Navbar"daki gibi (5214:2305, Eğitim menüsü 5390:36548): Ürünler, Piyasalar, Haber, Eğitim,
// Bize Ulaşın, Destek. Haber açılır menüsüz, doğrudan Matriks Haber'e gider (eskiden Eğitim menüsünün altındaydı)
export const navLinks: NavLink[] = [
  { label: "Ürünler", href: "#urunlerimiz", menu: { columns: productGroups, feature: productsFeature } },
  { label: "Piyasalar", href: "/piyasalar" },
  { label: "Haber", href: "/haberler" },
  { label: "Eğitim", href: "#egitim", menu: { columns: [educationGroup] } },
  { label: "Bize Ulaşın", href: "#bize-ulasin", menu: { columns: contactGroups } },
  { label: "Destek", href: "#destek" },
];
