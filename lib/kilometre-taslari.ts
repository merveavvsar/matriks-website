// Kilometre taşları (navbar → Bize Ulaşın → Kurumsal → Kilometre taşları). İçerik ekibin gönderdiği belgeden birebir
// ("Matriks’in Kilometre Taşları: Finansal Veri ve Teknoloji Yolculuğu", 2026-12-07; eski sitedeki 16 yıllık liste
// bunun yerine geçti). Yıllar dönemlere ayrılmış: her dönemin aralığı ve başlığı var, altında yıllar. Bir yıl satırı
// tek yıl olmayabilir ("2009–2012"). Dağdaki her durak bir yıl satırı; dönem başlığı kartta ve listede yılın üstünde
// görünür. Yeni yıl eklemek için ilgili döneme satır eklemek yeterli; dağdaki yol ve işaretler kendiliğinden dağılır

export type Milestone = { year: string; items: string[] };
export type MilestoneChapter = { range: string; title: string; milestones: Milestone[] };

export const milestonesIntro = {
  range: "2003–2026",
  description:
    "Matriks’in finansal veri ve haber dağıtımından analiz, işlem teknolojileri ve yapay zekâ çözümlerine uzanan yolculuğu.",
};

export const milestoneChapters: MilestoneChapter[] = [
  {
    range: "2003–2005",
    title: "Finansal Veriyle Başlayan Yolculuk",
    milestones: [
      { year: "2003", items: ["Matriks kuruldu."] },
      { year: "2004", items: ["Matriks Veri Terminali geliştirildi; finansal veri ve haber dağıtımı başladı."] },
      {
        year: "2005",
        items: ["Mobil cihazlardan finansal verileri takip etmeye ve işlem yapmaya olanak sağlayan platform geliştirildi."],
      },
    ],
  },
  {
    range: "2009–2015",
    title: "Yeni Platformlar ve Genişleyen Teknoloji Altyapısı",
    milestones: [
      { year: "2009–2012", items: ["Matriks’in şirket yapılanması genişledi."] },
      {
        year: "2012",
        items: [
          "Ar-Ge faaliyetleri İTÜ ARI Teknokent’e taşındı. Vadeli İşlem ve Opsiyon Piyasası (VİOP) için emir ve risk yönetimi yazılımları geliştirildi.",
        ],
      },
      { year: "2014", items: ["VİOP için yerli piyasa yapıcılık uygulaması geliştirildi."] },
      { year: "2015", items: ["Matriks Web Trader satışa sunuldu."] },
    ],
  },
  {
    range: "2016–2020",
    title: "Finansal Analiz ve İşlem Teknolojilerinde Gelişim",
    milestones: [
      { year: "2016", items: ["Matriks Analist ve büyük veri altyapısı kullanıma sunuldu."] },
      {
        year: "2020",
        items: [
          "MatriksIQ ve Mobil IQ kullanıma açıldı. Yüksek frekanslı işlem (HFT) platformu geliştirildi. Emir ve risk yönetimi çözümlerinin kapsadığı Borsa İstanbul piyasaları genişletildi.",
        ],
      },
    ],
  },
  {
    range: "2021",
    title: "Matriks Payları Borsa İstanbul’da",
    milestones: [
      { year: "2021", items: ["Matriks payları, MTRKS işlem koduyla Borsa İstanbul’da işlem görmeye başladı."] },
    ],
  },
  {
    range: "2022–2024",
    title: "Finansal Teknoloji Yapılanmasında Büyüme",
    milestones: [
      {
        year: "2022",
        items: ["Matriks Algo Solutions kuruldu; kripto varlık teknolojilerine yönelik altyapı çalışmaları başladı."],
      },
      { year: "2023", items: ["Rootech ve Base İnteraktif kuruldu."] },
      {
        year: "2024",
        items: ["Cronexis kuruldu; ArfCapital’e yatırım yapıldı. Şirket unvanı Matriks Finansal Teknolojiler olarak değişti."],
      },
    ],
  },
  {
    range: "2025",
    title: "Yapay Zekâ ve Kripto Varlık Teknolojileri",
    milestones: [
      {
        year: "2025",
        items: [
          "Matriks’in finansal yapay zekâ asistanı Qodi tanıtıldı.",
          "Roobit’in yasal altyapısı, Sermaye Piyasası Kurulu (SPK) düzenlemeleri ve MASAK mevzuatına uyum doğrultusunda düzenlendi.",
        ],
      },
    ],
  },
  {
    range: "2026",
    title: "Matriks AI: Finansal Yapay Zekâ Ekosistemi",
    milestones: [
      {
        year: "2026",
        items: [
          "Matriks’in finansal veri ve analiz birikiminden güç alan yapay zekâ çözümlerini bir araya getiren Matriks AI tanıtıldı.",
        ],
      },
    ],
  },
];
