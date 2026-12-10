// Kariyer sayfaları (navbar → Bize Ulaşın → Kariyer). İçerik mevcut matriksdata.com Kariyer / Matriks'te Hayat /
// Açık Pozisyonlar sayfalarından; mevcut sitede Kariyer ile Matriks'te Hayat aynı içerikti, burada tek sayfa
// (/kariyer → /kariyer/matrikste-hayat). Sekmeler ve hero ortak düzende (app/kariyer/(sekmeler)/layout.tsx).

import type { KurumsalTab } from "@/lib/kurumsal";

export const KARIYER_BASE = "/kariyer";

export const kariyerTabs: KurumsalTab[] = [
  { label: "Matriks’te hayat", href: `${KARIYER_BASE}/matrikste-hayat` },
  { label: "Açık pozisyonlar", href: `${KARIYER_BASE}/acik-pozisyonlar` },
];

// Başlık öneri (genel bir işveren mesajı; ekip onayı bekliyor). Alt metin mevcut sitedeki ilk cümle
export const kariyerHero = {
  title: ["Finansın geleceğini", "birlikte inşa ediyoruz"],
  subtitle: "Kullanıcılarımıza olduğu kadar çalışanlarımıza da büyük önem veriyoruz.",
};

// --- Matriks'te hayat ---

// Mevcut sitedeki "Matriks'te Biz" cümleleri (ilk cümle hero'da)
export const lifeIntro = {
  title: "Matriks’te biz",
  paragraphs: [
    "Kariyer gelişimlerini desteklemek için, başarılarını takdir eden ve motive eden güçlü bir kurumsal kültür sunuyoruz.",
    "Güçlü Ar-Ge ekibimizle, sürekli öğrenme ve gelişime açık bir çalışma ortamı sağlıyoruz.",
    "Ekip üyelerimizin kariyer yolculuklarına ilham veriyoruz.",
  ],
};

// Mevcut sitedeki bağlılık cümlesi; rakam öne çıkarıldı
export const lifeStat = {
  value: "%35+",
  label: "Çalışanlarımızın %35’ten fazlası 10 yılı aşkın süredir bizimle.",
  description: "Bu, şirketimize duyulan bağlılığın en önemli göstergesi ve bununla gurur duyuyoruz.",
};

export type LifeBlock = { title: string; text: string };

// Mevcut sitedeki üç bölüm, metinler aynen
export const lifeBlocks: LifeBlock[] = [
  {
    title: "Hibrit çalışma modeli",
    text: "Matriks’te her yerden verimli bir şekilde çalışır ve her zaman erişilebilir oluruz. Çalışanlarımıza sunduğumuz hibrit çalışma modeli, onların iş-özel yaşam dengesini korumalarına yardımcı olur. İster ofiste ister uzaktan çalışsınlar, her koşulda aynı verimlilik ve iş birliği ile faaliyetlerimizi sürdürürüz.",
  },
  {
    title: "Ücret politikası ve yan haklar",
    text: "Matriks’te ücretlendirme ve yan haklar, adil, objektif ve performansa dayalı kriterlerle belirlenir. Çalışanlarımızın katkıları, bilgi, beceri ve yetkinlikleri doğrultusunda değerlendirilen bir ücret politikası uyguluyoruz. Yan haklarımız piyasa koşullarına uygun ve rekabetçi şekilde düzenlenmiş olup, deneme süresini tamamlayan çalışanlarımız özel sağlık sigortası kapsamına alınır. Çalışanlarımıza babalık izni kapsamında 10 gün ücretli izin hakkı tanıyor, her çalışanımıza doğum gününde bir gün izin veriyoruz.",
  },
  {
    title: "Matriks inovasyon programı",
    text: "Matriks’te yenilikçilik, büyüme ve gelişimin temelinde yer alır. Yalnızca çalışanlarımıza özel olarak geliştirdiğimiz Matriks İnovasyon Programı ile yaratıcı fikirleri destekliyor ve hayata geçirilmesine imkân sağlıyoruz. Süresiz olarak açık olan bu program, her fikrin bir adım daha ileri taşınabileceği bir platform sunar; hayata geçirilen projeleri ödüllendiriyoruz.",
  },
];

// Mevcut sitedeki altı yan hak kutusu (yalnızca başlık; ikonlar components/kariyer/life.tsx'te)
export const lifeBenefits = [
  "Hibrit çalışma modeli",
  "Kariyer odaklı gelişim desteği",
  "Kapsayıcı yan haklar",
  "İnovasyon programları",
  "Performans değerlendirme ve ödüllendirme",
  "Sosyal izin hakları",
] as const;

// --- Açık pozisyonlar ---

export type CareerPosition = {
  title: string;
  team: string;
  /** Ör. "Hibrit", "Ofisten" */
  workMode: string;
  location: string;
  /** Yayın tarihi, ör. "10.12.2026" */
  date: string;
  /** İlanın yayımlandığı sayfa (LinkedIn / Kariyer.net); başvuru orada yapılır */
  href: string;
};

// İlanların yayımlandığı sayfalar (pozisyon ve kanal kartlarında ortak)
const careerLinks = {
  linkedin: "https://www.linkedin.com/company/matriks-finansal-teknolojiler/jobs/",
  kariyernet: "https://www.kariyer.net/firma-profil/matriks-bilgi-dagitim-hizmetleri-a-s-12864-3133",
};

// Şu an açık pozisyon yok (mevcut site). İlan açılınca buraya eklenir; liste boşsa boş durum gösterilir
export const openPositions: CareerPosition[] = [];

// Yalnızca tasarım incelemesi için örnek ilanlar (gerçek değil): /kariyer/acik-pozisyonlar?ornek adresinde ilanlı
// görünümü gösterir. Gerçek ilanlar openPositions'a girilir
export const samplePositions: CareerPosition[] = [
  { title: "Kıdemli Frontend Geliştirici", team: "Ar-Ge", workMode: "Hibrit", location: "İstanbul", date: "08.12.2026", href: careerLinks.linkedin },
  { title: "Backend Geliştirici (C#)", team: "Ar-Ge", workMode: "Hibrit", location: "İstanbul", date: "05.12.2026", href: careerLinks.kariyernet },
  { title: "Ürün Tasarımcısı (UI/UX)", team: "Ürün", workMode: "Hibrit", location: "İstanbul", date: "01.12.2026", href: `${careerLinks.linkedin}#urun` },
];

export const CV_EMAIL = "cv@matriksdata.com";


export type CareerChannel = {
  kind: "mail" | "linkedin" | "kariyernet";
  title: string;
  description: string;
  label: string;
  href: string;
};

// Başvuru ve ilan takibi kanalları. Form yok (takibi zorlaştırdığı için; ekip kararı). Matriks'in ilan yayımladığı
// bulunan platformlar LinkedIn ve Kariyer.net; gerekirse buradan kaldırılır
export const careerChannels: CareerChannel[] = [
  {
    kind: "mail",
    title: "Özgeçmişini gönder",
    description: "Uygun bir pozisyon açıldığında değerlendirmek üzere özgeçmişini bize iletebilirsin.",
    label: CV_EMAIL,
    href: `mailto:${CV_EMAIL}`,
  },
  {
    kind: "linkedin",
    title: "LinkedIn’de takip et",
    description: "Yeni ilanlarımızı ve ekipten haberleri LinkedIn sayfamızda paylaşıyoruz.",
    label: "Matriks Finansal Teknolojiler",
    href: careerLinks.linkedin,
  },
  {
    kind: "kariyernet",
    title: "Kariyer.net’te takip et",
    description: "İlanlarımıza Kariyer.net şirket profilimizden de ulaşabilir, başvurabilirsin.",
    label: "Şirket profili",
    href: careerLinks.kariyernet,
  },
];

// TODO: Çalışan adayı aydınlatma metni hazırlanınca ona bağlanacak (mevcut sitede yok); şimdilik KVKK sayfası
export const candidatePrivacy = {
  text: "Özgeçmişinde yer alan kişisel verilerin, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında işlenir.",
  linkLabel: "Kişisel verilerin korunması",
  href: "https://www.matriksdata.com/website/kisisel-verilerin-korunmasi",
};
