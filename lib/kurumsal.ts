// Kurumsal sayfaları (navbar → Bize Ulaşın → Kurumsal) için ortak içerik. Sekmeler menüdeki sırayla; her sekme ayrı
// bir sayfa; hero ve dağ ortak düzende (app/kurumsal/(sekmeler)/layout.tsx), yalnızca seçili sekme ve içerik değişir.

export type KurumsalTab = { label: string; href: string };

export const kurumsalTabs: KurumsalTab[] = [
  { label: "Matriks’e bakış", href: "/kurumsal/matrikse-bakis" },
  { label: "Basında biz", href: "/kurumsal/basinda-biz" },
  { label: "Kilometre taşları", href: "/kurumsal/kilometre-taslari" },
  { label: "İletişim", href: "/kurumsal/iletisim" },
];

// Başlık ve alt metin "Kısaca Matriks" içerik dokümanından (Word, 2026-12-14); bütün Kurumsal sekmelerinde ortak.
// Dokümandaki iki buton eklenmedi (kullanıcı kararı: hero'da sekmeler var); başlık sonundaki nokta sitedeki diğer
// başlıklar gibi kaldırıldı
export const kurumsalHero = {
  title: ["Sermaye piyasalarının", "arkasındaki teknoloji"],
  subtitle:
    "2003’ten bu yana veri, analiz, işlem ve risk yönetiminde uçtan uca çözümler geliştiriyoruz. Bankalar, aracı kurumlar ve yatırımcılar piyasaya Matriks teknolojisiyle bağlanıyor.",
};
