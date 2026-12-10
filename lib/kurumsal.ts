// Kurumsal sayfaları (navbar → Bize Ulaşın → Kurumsal) için ortak içerik. Sekmeler menüdeki sırayla; her sekme ayrı
// bir sayfa; hero ve dağ ortak düzende (app/kurumsal/(sekmeler)/layout.tsx), yalnızca seçili sekme ve içerik değişir.

export type KurumsalTab = { label: string; href: string };

export const kurumsalTabs: KurumsalTab[] = [
  { label: "Matriks’e bakış", href: "/kurumsal/matrikse-bakis" },
  { label: "Basında biz", href: "/kurumsal/basinda-biz" },
  { label: "Kilometre taşları", href: "/kurumsal/kilometre-taslari" },
  { label: "İletişim", href: "/kurumsal/iletisim" },
];

// Başlık kullanıcının verdiği slogan (satır satır); alt metin mevcut sitedeki Kısaca Matriks metninden özetlendi
export const kurumsalHero = {
  title: ["Türkiye’nin öncü finansal", "teknoloji şirketi Matriks"],
  subtitle: "2003’ten bu yana veri, analiz ve işlem teknolojileriyle sermaye piyasalarının yanındayız.",
};
