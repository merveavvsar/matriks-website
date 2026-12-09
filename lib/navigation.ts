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

// Eğitim menüsü (kullanıcı isteği): Eğitici videolar, Blog ve Sık sorulan sorular /egitim altındaki sayfalara gider.
// TODO: Yardım dökümanları ve Destek sayfaları henüz yok, linkler geçici
const educationGroup: MenuGroup = {
  label: "Eğitim içerikleri",
  items: [
    { title: "Eğitici videolar", href: "/egitim/egitici-videolar" },
    { title: "Blog", href: "/egitim/blog" },
    { title: "Sık sorulan sorular", href: "/egitim/sikca-sorulan-sorular" },
    { title: "Yardım Dökümanları", href: "#yardim-dokumanlari" },
    { title: "Destek", href: "#destek" },
  ],
};

const contactGroups: MenuGroup[] = [
  {
    label: "Kurumsal",
    items: [
      { title: "Matriks’e bakış", href: "#matrikse-bakis" },
      { title: "Basında biz", href: "#basinda-biz" },
      { title: "Kilometre taşları", href: "#kilometre-taslari" },
      { title: "İletişim", href: "#iletisim" },
    ],
  },
  {
    label: "Yatırımcı ilişkileri",
    items: [
      { title: "Borsa bilgileri", href: "#borsa-bilgileri" },
      { title: "Kurumsal yönetim", href: "#kurumsal-yonetim" },
      { title: "Faaliyet raporları", href: "#faaliyet-raporlari" },
      { title: "Mali tablo ve denetçi raporu", href: "#mali-tablo-ve-denetci-raporu" },
      { title: "Sorumluluk beyanları", href: "#sorumluluk-beyanlari" },
      { title: "İhraç belgeleri", href: "#ihrac-belgeleri" },
      { title: "Özel durum açıklamaları", href: "#ozel-durum-aciklamalari" },
      { title: "İçsel bilgi erişim listesi", href: "#icsel-bilgi-erisim-listesi" },
      { title: "Sürdürülebilirlik raporları", href: "#surdurulebilirlik-raporlari" },
      { title: "Sıkça sorulan sorular", href: "#sikca-sorulan-sorular" },
      { title: "Bilgi toplumu hizmeti", href: "#bilgi-toplumu-hizmetleri" },
    ],
  },
  {
    label: "Kariyer",
    items: [
      { title: "Matriks’te hayat", href: "#matrikste-hayat" },
      { title: "Açık pozisyonlar", href: "#acik-pozisyonlar" },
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
