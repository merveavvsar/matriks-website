import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  ArrowLeftRight,
  BellRing,
  Bitcoin,
  BookOpen,
  Bot,
  Braces,
  BriefcaseBusiness,
  Building,
  Calculator,
  ChartLine,
  CircleQuestionMark,
  CirclePlay,
  ClipboardList,
  Database,
  FileCode,
  FilePen,
  FileSpreadsheet,
  FileText,
  Files,
  Globe,
  Headset,
  Info,
  Landmark,
  LayoutTemplate,
  Leaf,
  ListChecks,
  Mail,
  Megaphone,
  Milestone,
  Monitor,
  Network,
  Newspaper,
  PenLine,
  Presentation,
  RadioTower,
  Scale,
  ShieldCheck,
  Smartphone,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

export type MenuItem = {
  title: string;
  href: string;
  /** Açılır menüde başlığın solundaki küçük ikon (referans: soluk kutuda gri ikon) */
  icon?: LucideIcon;
  /** Başlığın altındaki kısa açıklama; yalnızca Ürünler menüsünde (kullanıcı isteği, 2026-12-09) */
  description?: string;
};

export type MenuGroup = {
  /** Grup başlığı (açılır menüde sütunun üstündeki küçük mavi etiket) */
  label?: string;
  items: MenuItem[];
};

/** Menünün sağındaki öne çıkan alan: üstte etiket ve link, altında görsel (masaüstünde başlık ve kısa metin gösterilmez,
 *  Figma 2026-12-09; başlık mobil menüdeki linkte kullanılır) */
export type MenuFeature = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  /** Site dışına giden link; yeni sekmede açılır */
  external?: boolean;
  /** Görsel (Figma'dan, olduğu gibi); yoksa `icon` soluk zeminli kutunun ortasında gösterilir */
  image?: string;
  /** Görsel yerine kutunun ortasındaki ikon (ör. Matriks AI) */
  icon?: string;
  /** Sütunun arka planındaki saydam piksel görsel (Figma'dan, alta yaslı) */
  background?: string;
  /** Sütunu baştan sona kaplayan görsel (Figma'dan) */
  cover?: string;
  /** Etiket beyaz (koyu / renkli kaplayan görselin üstünde) */
  inverted?: boolean;
};

export type Menu = {
  /** Her sütun bir grup: etiket, linkler ve altta sıra numarası */
  columns: MenuGroup[];
  /** Sağdaki öne çıkan alan (Kurumsal: Yapay zeka, Eğitim: Zirve) */
  feature?: MenuFeature;
  /** Linklerin altında tam genişlikte duyuru bandı: rozet (eyebrow), kalın başlık, kısa metin ve ok (Ürünler:
   *  Kampanyalar; kullanıcı isteği, 2026-12-09). Görsel kullanılmaz */
  banner?: MenuFeature;
};

export type NavLink = {
  label: string;
  href: string;
  /** Varsa, linkin üzerine gelince açılan menü */
  menu?: Menu;
};

// Metinler ve sıralama Figma'daki gibi (Navbar 5390:34650, 2026-12-06: Ürünler, Kurumsal, Piyasalar, Haber, Bizi Tanıyın,
// Eğitim). Kurumsal ürünler Ürünler menüsünden ayrıldı, kendi menüsünde listelenir. Kurumsal ürün sayfaları olanların
// linki sayfaya gider. Veri ve içerik sağlama ürünleri eskiden tek sayfada sekmeydi; artık her biri ayrı sayfa (2026-12-07).
// TODO: Sayfası olmayan linkler geçici (#...); gerçek adreslerle güncellenecek.
// Ürünler menüsü platforma göre üç grupta (kullanıcı isteği, 2026-12-09): Mobil, Web, Masaüstü; her ürünün başında
// platform ikonu. Kısa açıklamalar Figma'daki gibi (Navbar Ürünler, 2026-12-09): IQx'inki Figma'dan; diğerleri ana
// sayfadaki ürün kartı metinlerinden tek cümlelik özet, Figma'daki yer tutucu uzunluğunda (kullanıcı isteği, 2026-12-16)
// "Algoritmik işlem ürünleri" bu gruplara girmediği için Ürünler menüsünden çıkarıldı (Kurumsal → Algoritmik işlem)
const individualGroups: MenuGroup[] = [
  {
    label: "Mobil",
    items: [
      {
        title: "IQx",
        href: "/urunler/iqx",
        icon: Smartphone,
        description: "Yeni nesil yatırım deneyimi",
      },
      {
        title: "Matriks Mobil IQ",
        href: "#matriks-mobil-iq",
        icon: Smartphone,
        description: "Borsa, döviz, altın ve kripto verileri cebinizde",
      },
    ],
  },
  {
    label: "Web",
    items: [
      {
        title: "Matriks Webtrader",
        href: "#matriks-web-trader",
        icon: Globe,
        description: "Kurulum gerektirmeden tarayıcıdan işlem yapın",
      },
    ],
  },
  {
    label: "Masaüstü",
    items: [
      {
        title: "MatriksIQ Veri Terminali",
        href: "#matriksiq-veri-terminali",
        icon: Monitor,
        description: "Derinlik, tarama ve analiz tek ekranda",
      },
      {
        title: "Prime Veri Terminali",
        href: "#matriks-prime-veri-terminali",
        icon: Monitor,
        description: "Kurumsal düzeyde derinlik ve hız",
      },
    ],
  },
];

const corporateGroups: MenuGroup[] = [
  {
    label: "Veri ve içerik sağlama",
    items: [
      // Figma'da "XLM Feeder" yazıyor; ürünün adı XML Feeder (eski sitede ve sayfada öyle)
      {
        title: "Matriks Analist API",
        href: "/urunler/matriks-analist",
        icon: Braces,
      },
      { title: "XML Feeder", href: "/urunler/xml-feeder", icon: FileCode },
      {
        title: "Stream Server",
        href: "/urunler/stream-server",
        icon: RadioTower,
      },
      { title: "DB Matriks", href: "/urunler/db-matriks", icon: Database },
      {
        title: "İçerik yönetim sistemi",
        href: "/urunler/icerik-yonetim-sistemi",
        icon: LayoutTemplate,
      },
    ],
  },
  {
    // Metinler ve sıralama Figma'daki gibi (6424:6441, 2026-12-07). Figma'da "FIX gateaway sitemleri" yazıyor;
    // "FIX gateway sistemleri" olarak düzeltildi
    label: "Kurumsal altyapı",
    items: [
      {
        title: "Ürün geliştirme",
        href: "/urunler/urun-gelistirme",
        icon: Wrench,
      },
      {
        title: "Emir yönetim sistemleri",
        href: "/urunler/emir-yonetim-sistemleri",
        icon: ClipboardList,
      },
      {
        title: "Portföy risk yönetim sistemleri",
        href: "/urunler/portfoy-risk-yonetim-sistemleri",
        icon: ShieldCheck,
      },
      {
        title: "FIX gateway sistemleri",
        href: "/urunler/fix-gateway-sistemleri",
        icon: Network,
      },
      {
        title: "ADK push server",
        href: "/urunler/adk-push-server",
        icon: BellRing,
      },
      {
        title: "Kurum markalı uygulamalar",
        href: "/urunler/kurum-markali-uygulamalar",
        icon: AppWindow,
      },
      {
        title: "Kripto borsa altyapısı",
        href: "/urunler/kripto-borsa-altyapisi",
        icon: Bitcoin,
      },
      {
        title: "Veri hesaplama ve yayınlama",
        href: "/urunler/veri-hesaplama-ve-yayinlama",
        icon: Calculator,
      },
      { title: "FX Trader", href: "/urunler/fx-trader", icon: ArrowLeftRight },
    ],
  },
  {
    label: "Algoritmik işlem",
    items: [
      { title: "FinALGO", href: "/urunler/finalgo", icon: Bot },
      // Figma'da "HTF" yazıyor; ürünün adı HFT (eski sitede öyle)
      { title: "HFT", href: "/urunler/hft", icon: Zap },
      // Piyasa yapıcılık ürünü: Fast OMS Market Maker sayfası (2026-12-08; önceden geçici "#piyasa-yapiciligi")
      {
        title: "Piyasa yapıcılığı",
        href: "/urunler/fast-oms-market-maker",
        icon: Scale,
      },
    ],
  },
];

// Ürünler menüsünün altındaki duyuru bandı: Kasım kampanyası (kullanıcı isteği, 2026-12-09; önceden "IQx beta şimdi
// yayında!"). Metin kampanya görselinden (public/images/nav/kampanya.jpg). TODO: Kampanya sayfası yok; link geçici
const campaignFeature: MenuFeature = {
  eyebrow: "Kampanyalar",
  title: "Kasım kampanyası",
  description: "26, 27, 28 Kasım’da aylık yerine 6 veya 12 aylık seçin, avantajlı abone olun.",
  cta: "Keşfet",
  href: "#kampanyalar",
  image: "/images/nav/kampanya.jpg",
};

// Kurumsal menüsünün sağındaki alan (Figma "Feature" 6738:2262, 2026-12-09 güncellemesi; önceden soluk kutuda ikon ve
// piksel dağ): sütunu kaplayan Matriks AI görseli, üstte beyaz "Matriks AI" etiketi ve Keşfet linki. Başlık ve açıklama
// masaüstünde gösterilmez (mobil menüdeki link başlığı)
const aiFeature: MenuFeature = {
  eyebrow: "Matriks AI",
  title: "Matriks AI’yı incele. Daha kişisel. Daha güçlü.",
  description: "Matriks verileriyle çalışan yapay zeka asistanına sorularınızı sorun.",
  cta: "Keşfet",
  href: "/qodi",
  cover: "/images/nav/kurumsal-matriks-ai.webp",
  inverted: true,
};

// Eğitim menüsünün sağındaki alan (Figma "Feature" 6738:2332, 2026-12-09 güncellemesi; önceden çerçeveli video görseli):
// sütunu kaplayan Matriks Zirve '26 görseli (logo ve gri piksel zemin tek görselde), üstte soluk "Etkinlik" etiketi ve
// İzle linki. Başlık ve açıklama masaüstünde gösterilmez
// TODO: "İzle" linki geçici (video adresi verilmedi)
const zirveFeature: MenuFeature = {
  eyebrow: "Etkinlik",
  title: "Sermaye piyasalarının yapay zeka ile dönüşümü",
  description:
    "Yapay zekanın sermaye piyasalarına güçlü, finansal teknolojilerdeki kullanımı ve yarının fırsatlarını birlikte konuştuk.",
  cta: "İzle",
  href: "#matriks-zirve",
  cover: "/images/nav/egitim-matriks-zirve-26.webp",
};

// Eğitici videolar, Blog ve SSS /egitim sayfalarına gider (GitHub'daki Eğitim güncellemesiyle birleştirildi, 2026-12-16).
// TODO: Yardım dokümantasyonları ve Destek sayfaları henüz yok, linkler geçici. Figma'da "Yardım Dökümasyonları" yazıyor; "Yardım dokümantasyonları" olarak düzeltildi
const educationGroup: MenuGroup = {
  label: "Eğitim içerikleri",
  items: [
    { title: "Eğitici videolar", href: "/egitim/egitici-videolar", icon: CirclePlay },
    { title: "Blog", href: "/egitim/blog", icon: PenLine },
    {
      title: "Sık sorulan sorular",
      href: "/egitim/sikca-sorulan-sorular",
      icon: CircleQuestionMark,
    },
    {
      title: "Yardım dokümantasyonları",
      href: "#yardim-dokumantasyonlari",
      icon: BookOpen,
    },
    { title: "Destek", href: "#destek", icon: Headset },
  ],
};

const aboutGroups: MenuGroup[] = [
  {
    label: "Kurumsal",
    items: [
      // Adresler gerçek sayfalara bağlandı (Kurumsal sayfaları); ikonlar GitHub'daki menü güncellemesinden
      { title: "Matriks’e bakış", href: "/kurumsal/matrikse-bakis", icon: Building },
      { title: "Basında biz", href: "/kurumsal/basinda-biz", icon: Newspaper },
      { title: "Kilometre taşları", href: "/kurumsal/kilometre-taslari", icon: Milestone },
      { title: "İletişim", href: "/kurumsal/iletisim", icon: Mail },
    ],
  },
  {
    label: "Yatırımcı ilişkileri",
    items: [
      // Adresler gerçek sayfalara bağlandı; Özel durum (KAP) ve Bilgi toplumu (MKK) site dışında, yeni sekmede açılır
      { title: "Borsa bilgileri", href: "/yatirimci-iliskileri", icon: ChartLine },
      { title: "Kurumsal yönetim", href: "/yatirimci-iliskileri/kurumsal-yonetim", icon: Landmark },
      { title: "Faaliyet raporları", href: "/yatirimci-iliskileri/faaliyet-raporlari", icon: FileText },
      {
        title: "Mali tablo ve denetçi raporu",
        href: "/yatirimci-iliskileri/mali-tablo-ve-denetci-raporu",
        icon: FileSpreadsheet,
      },
      { title: "Sorumluluk beyanları", href: "/yatirimci-iliskileri/sorumluluk-beyanlari", icon: FilePen },
      // Mevcut sitedeki sırayla (unutulmuştu, kullanıcı isteğiyle eklendi, 2026-12-10)
      { title: "Yatırımcı sunumları", href: "/yatirimci-iliskileri/yatirimci-sunumlari", icon: Presentation },
      { title: "İhraç belgeleri", href: "/yatirimci-iliskileri/ihrac-belgeleri", icon: Files },
      {
        title: "Özel durum açıklamaları",
        href: "https://www.kap.org.tr/tr/sirket-bilgileri/ozet/8acae2c575a1b5b60177de29c7177130",
        icon: Megaphone,
      },
      { title: "İçsel bilgi erişim listesi", href: "/yatirimci-iliskileri/icsel-bilgi-erisim-listesi", icon: ListChecks },
      { title: "Sürdürülebilirlik raporları", href: "/yatirimci-iliskileri/surdurulebilirlik-raporlari", icon: Leaf },
      { title: "Sıkça sorulan sorular", href: "/yatirimci-iliskileri/sikca-sorulan-sorular", icon: CircleQuestionMark },
      {
        title: "Bilgi toplumu hizmetleri",
        href: "https://e-sirket.mkk.com.tr/esir/Dashboard.jsp#/sirketbilgileri/20086",
        icon: Info,
      },
    ],
  },
  {
    label: "Kariyer",
    // Açık pozisyonlar sayfası hazır olduğu için menüde kalıyor (GitHub'daki güncellemede menüden çıkmıştı)
    items: [
      { title: "Matriks’te hayat", href: "/kariyer/matrikste-hayat", icon: Users },
      { title: "Açık pozisyonlar", href: "/kariyer/acik-pozisyonlar", icon: BriefcaseBusiness },
    ],
  },
];

// Sıralama ve adlar Figma "Navbar"daki gibi (5390:34650): Ürünler, Kurumsal, Piyasalar, Haber, Bizi Tanıyın, Eğitim.
// Haber açılır menüsüz, doğrudan Matriks Haber'e gider. Destek artık Eğitim menüsünün içinde (üst barda ayrı link yok)
export const navLinks: NavLink[] = [
  {
    label: "Ürünler",
    href: "#urunlerimiz",
    menu: { columns: individualGroups, banner: campaignFeature },
  },
  {
    label: "Kurumsal",
    href: "#kurumsal",
    menu: { columns: corporateGroups, feature: aiFeature },
  },
  { label: "Piyasalar", href: "/piyasalar" },
  { label: "Haber", href: "/haberler" },
  {
    label: "Bizi Tanıyın",
    href: "#bizi-taniyin",
    menu: { columns: aboutGroups },
  },
  {
    label: "Eğitim",
    href: "#egitim",
    menu: { columns: [educationGroup], feature: zirveFeature },
  },
];
