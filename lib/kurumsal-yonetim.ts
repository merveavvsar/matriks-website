import {
  IR_BASE,
  IR_ORIGIN,
  type IrDoc,
  type IrDocGroup,
} from "@/lib/yatirimci-iliskileri";

// Yatırımcı ilişkileri › Kurumsal yönetim. İçerik mevcut sitedeki Kurumsal Yönetim sayfasının 11 sekmesinden
// (matriksdata.com/website/hakkimizda/yatirimci-iliskileri/kurumsal-yonetim, 2026-12-10). Sekme adları sitenin cümle
// düzenine çevrildi; büyük harfli belge adları okunaklı olsun diye küçültüldü

export const KY_BASE = `${IR_BASE}/kurumsal-yonetim`;

export type KySectionKind =
  "board" | "capital" | "subsidiaries" | "docs" | "pdf";

export type KySection = {
  slug: string;
  title: string;
  description: string;
  kind: KySectionKind;
  /** kind "pdf": sekme yerine doğrudan açılan belge (mevcut sitede Yönetim Kurulu Komiteler) */
  href?: string;
};

const U = "/website/uploads/";

/** Mevcut sitedeki sırayla */
export const kySections: KySection[] = [
  {
    slug: "yonetim-kurulu",
    title: "Yönetim kurulu",
    description:
      "Matriks Finansal Teknolojiler A.Ş. yönetim kurulu üyeleri ve görevleri.",
    kind: "board",
  },
  {
    slug: "sermaye-ve-ortaklik-yapisi",
    title: "Sermaye ve ortaklık yapısı",
    description:
      "Ödenmiş sermaye, kayıtlı sermaye tavanı ve sermayede %3 veya daha fazla paya sahip ortaklar.",
    kind: "capital",
  },
  {
    slug: "bagli-ortakliklar",
    title: "Bağlı ortaklıklar",
    description: "Matriks’in bağlı ortaklıkları ve iştirakleri.",
    kind: "subsidiaries",
  },
  {
    slug: "politikalar",
    title: "Politikalar",
    description:
      "Yönetim kurulunca onaylanan şirket politikaları ve etik kurallar.",
    kind: "docs",
  },
  {
    slug: "yonetim-kurulu-komiteleri",
    title: "Yönetim kurulu komiteleri",
    description: "Yönetim kurulu komitelerinin yapısı ve üyeleri.",
    kind: "pdf",
    href: `${U}Yönetim Kurulu Komiteleri3.pdf`,
  },
  {
    slug: "izahname-ve-halka-arz-bilgileri",
    title: "İzahname ve halka arz bilgileri",
    description:
      "Halka arz sürecine ait izahname, duyurular ve fiyat değerlendirme raporları.",
    kind: "docs",
  },
  {
    slug: "genel-kurul-bilgileri",
    title: "Genel kurul bilgileri",
    description:
      "Olağan genel kurul toplantılarına ait ilan metinleri, tutanaklar ve kâr dağıtım tabloları.",
    kind: "docs",
  },
  {
    slug: "sermaye-artirimlari",
    title: "Sermaye artırımları",
    description:
      "Sermaye artırımlarına ait KAP bildirimleri, ihraç belgeleri ve tadil metinleri.",
    kind: "docs",
  },
  {
    slug: "kurumsal-yonetim-bilgi-formlari",
    title: "Kurumsal yönetim bilgi formları",
    description: "Yıllık kurumsal yönetim bilgi formları.",
    kind: "docs",
  },
  {
    slug: "kurumsal-yonetim-uyum-raporlari",
    title: "Kurumsal yönetim uyum raporları",
    description:
      "SPK Kurumsal Yönetim İlkeleri’ne uyuma ilişkin yıllık raporlar.",
    kind: "docs",
  },
  {
    slug: "esas-sozlesme",
    title: "Esas sözleşme",
    description:
      "Şirket esas sözleşmesi ve değişikliklerine ait tadil metinleri.",
    kind: "docs",
  },
];

/** İlk sekme (Yönetim kurulu) bölümün giriş adresinde */
export const kyPath = (s: KySection) =>
  s.slug === kySections[0].slug ? KY_BASE : `${KY_BASE}/${s.slug}`;
export const getKySection = (slug: string) =>
  kySections.find((s) => s.slug === slug);

// --- Yönetim kurulu ---

export const kyBoard: { name: string; role: string }[] = [
  { name: "Reyha Gülerman", role: "Yönetim kurulu başkanı" },
  { name: "Cem Tutar", role: "Yönetim kurulu üyesi" },
  { name: "Berkant Oral", role: "Yönetim kurulu üyesi" },
  { name: "Oğuzhan Işın", role: "Yönetim kurulu üyesi" },
  { name: "İbrahim Haselçin", role: "Bağımsız yönetim kurulu üyesi" },
  { name: "Şule Öğüdücü", role: "Bağımsız yönetim kurulu üyesi" },
];

// --- Sermaye ve ortaklık yapısı ---

export const kyCapital = { paidIn: 100_500_000, ceiling: 502_500_000 };

/** Sermayede doğrudan %3 veya daha fazla paya sahip ortaklar; son satır "Diğer" */
export const kyShareholders: {
  name: string;
  amount: number;
  percent: number;
}[] = [
  { name: "Oğuzhan Işın", amount: 12_177_595.67, percent: 12.12 },
  { name: "Reyha Gülerman", amount: 7_545_918.91, percent: 7.51 },
  { name: "Ömer Zühtü Topbaş", amount: 5_565_658.76, percent: 5.54 },
  { name: "Berkant Oral", amount: 4_796_744.14, percent: 4.77 },
  { name: "Mehmet Süha Gülerman", amount: 4_790_208.94, percent: 4.77 },
  { name: "Banu Bahadır Gülerman", amount: 4_685_644.74, percent: 4.66 },
  { name: "Murat Ertüzün", amount: 3_667_372.07, percent: 3.65 },
  { name: "Cem Tutar", amount: 3_226_449.84, percent: 3.21 },
  { name: "Diğer", amount: 54_044_406.93, percent: 53.77 },
];

export const kyShareNote =
  "Şirketimiz sermayesini temsil eden paylar üzerinde herhangi bir imtiyaz bulunmamakta olup, pay sahiplerine imtiyazlı paylardan kaynaklanan herhangi bir hak tanınmamıştır.";

// --- Bağlı ortaklıklar ---

export type KySubsidiary = {
  name: string;
  activity: string;
  /** Çıkarılmış sermaye ve şirketin sermaye payı (TRY) */
  capital: number;
  stake: number;
  percent: number;
  relation: "Bağlı ortaklık" | "İştirak";
};

export const kySubsidiaries: KySubsidiary[] = [
  {
    name: "Matriks Algo Solutions Finansal Teknoloji Yazılım ve Ticaret A.Ş.",
    activity:
      "Finansal piyasalara yönelik işlem algoritmalarının, algoritma altyapı ve ürünlerinin geliştirilmesi, pazarlanması ve bunlara yönelik eğitim, danışmanlık ve destek faaliyetlerinin yürütülmesi.",
    capital: 1_000_000,
    stake: 650_000,
    percent: 65,
    relation: "Bağlı ortaklık",
  },
  {
    name: "Rootech Kripto Varlık Alım Satım Platformu A.Ş.",
    activity:
      "Kripto varlıkların alım satım, ilk satış ya da dağıtım, takas, transfer ve bunların gerektirdiği saklama işlemlerinin ve Sermaye Piyasası Kurulu’nca izin verilen diğer işlemlerin gerçekleştirilmesi.",
    capital: 250_000_000,
    stake: 250_000_000,
    percent: 100,
    relation: "Bağlı ortaklık",
  },
  {
    name: "Base İnteraktif Yazılım A.Ş.",
    activity:
      "Finansal veri analiz ve işlem platformları başta olmak üzere finans piyasalarına yönelik yazılımların geliştirilmesi.",
    capital: 1_000_000,
    stake: 500_001,
    percent: 50.0001,
    relation: "Bağlı ortaklık",
  },
  {
    name: "Cronexis Teknoloji A.Ş.",
    activity:
      "Finans sektörüne yönelik yazılımlar başta olmak üzere yazılım geliştirme konusunda faaliyetler yürütülmesi.",
    capital: 1_000_000,
    stake: 500_000,
    percent: 50,
    relation: "İştirak",
  },
  {
    name: "Finarf Teknoloji ve Danışmanlık Ticaret A.Ş.",
    activity: "Finansal teknolojiler.",
    capital: 250_000,
    stake: 18_750,
    percent: 7.5,
    relation: "İştirak",
  },
];

// --- Belge sekmeleri ---

const d = (title: string, file?: string, date?: string): IrDoc => ({
  title,
  date,
  href: file && (/^https?:/.test(file) ? file : U + file),
});

/** Sunucuda adı birleşik Unicode (NFC) duran istisna dosyalar: irDocUrl NFD’ye çevirmesin diye tam adres */
const nfc = (file: string) => IR_ORIGIN + encodeURI(U + file);

/** Bir yılın genel kurul belgeleri (mevcut sitedeki dosya adlarıyla) */
const gk = (
  year: string,
  files: [title: string, file: string][],
): IrDocGroup => ({
  year,
  docs: files.map(([t, f]) => d(t, `${f}.pdf`)),
});

const evalReport = (date: string, file: string) =>
  d("Halka arz fiyat değerlendirme raporu", file, date);
const kap = (
  date: string,
  file = `${date} KAP Bildirimi.pdf`,
  title = "KAP bildirimi",
) => d(title, file, date);

export const kyDocs: Record<string, IrDocGroup[]> = {
  politikalar: [
    {
      year: "",
      docs: [
        d("Bilgi güvenliği politikası", "Bilgi Güvenliği Politikası.pdf"),
        d("Bağış ve yardım politikası", "Bağış ve Yardım Politikası 2025.pdf"),
        d("Bilgilendirme politikası", "Bilgilendirme Politikası 2025.pdf"),
        d("Etik kurallar", "Etik Kuralları 2025.pdf"),
        d("Kâr dağıtım politikası", "Kar Dağıtım Politikası 2025.pdf"),
        d("Ücretlendirme politikası", "Ücretlendirme Politikası 2025.pdf"),
      ],
    },
  ],

  "izahname-ve-halka-arz-bilgileri": [
    {
      year: "Halka arz belgeleri",
      docs: [
        d("1 no’lu iç yönerge", "İç Yönerge.pdf"),
        d("İzahname", "İzahname.pdf"),
        d("Halka arz basın bülteni", "Halka arz Basın Bülteni(yeni).pdf"),
        d("Fiyat tespit raporu", "Fiyat Tespit Raporu.pdf"),
        // TODO: Mevcut sitede bağlantı boş ("#"); dosya gelince eklenecek
        d("Bağımsız denetçi sorumluluk beyanı"),
        d(
          "Tasarruf sahiplerine satış duyurusu",
          "Tasarruf Sahiplerine Satış Duyurusu.pdf",
        ),
        // TODO: Mevcut sitede 31.12.2020 raporu olarak listeleniyor ama dosya adı 31.12.2021; teyit edilmeli
        d(
          "Konsolide bağımsız denetim raporu",
          nfc("31.12.2021 Konsolide Finansal Rapor Doğru.pdf"),
          "31.12.2020",
        ),
      ],
    },
    {
      year: "Fiyat değerlendirme raporları · 2023",
      docs: [
        evalReport(
          "30.09.2023",
          "Halka Arz Fiyat Değerlendirme Raporu 30.09.2023.pdf",
        ),
        evalReport(
          "30.06.2023",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 30.06.2023.pdf",
        ),
        evalReport(
          "31.03.2023",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 31.03.2023.pdf",
        ),
      ],
    },
    {
      year: "Fiyat değerlendirme raporları · 2022",
      docs: [
        evalReport(
          "31.12.2022",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 31.12.2022.pdf",
        ),
        evalReport(
          "30.09.2022",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 30.09.2022.pdf",
        ),
        evalReport(
          "30.06.2022",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 30.06.2022.pdf",
        ),
        evalReport(
          "31.03.2022",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 31.03.2022.pdf",
        ),
      ],
    },
    {
      year: "Fiyat değerlendirme raporları · 2021",
      docs: [
        // Mevcut sitede 31.12.2021 bağlantısı 31.03.2021 dosyasını açıyor; sunucudaki doğru dosya bağlandı
        evalReport(
          "31.12.2021",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 31.12.2021.pdf",
        ),
        evalReport(
          "30.09.2021",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 30.09.2021.pdf",
        ),
        evalReport(
          "30.06.2021",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 30.06.2021.pdf",
        ),
        evalReport(
          "31.03.2021",
          "HALKA ARZ FİYAT DEĞERLENDİRME RAPORU 31.03.2021.pdf",
        ),
      ],
    },
  ],

  "genel-kurul-bilgileri": [
    gk("2025", [
      [
        "Olağan genel kurul tutanağı",
        "2025 Yılı Olağan Genel Kurul Toplantı Tutanağı",
      ],
      [
        "Hazır bulunanlar listesi",
        "2025 Yılı Olağan Genel Kurul Toplantısı Hazır Bulunanlar Listesi",
      ],
      ["Kâr payı dağıtım tablosu", "2025 Yılı Kar Payı Dağıtım Tablosu"],
      [
        "Olağan genel kurul ilan metni",
        "2025 Yılı Olağan Genel Kurul İlan Metni",
      ],
      [
        "Olağan genel kurul bilgilendirme dokümanı",
        "2025 Yılı Olağan Genel Kurul Bilgilendirme Dokümanı",
      ],
    ]),
    gk("2024", [
      [
        "Hazır bulunanlar listesi",
        "2024 Olağan Genel Kurul Hazır Bulunanlar Listesi",
      ],
      ["Olağan genel kurul tutanağı", "2024 Yılı Olağan Genel Kurul Tutanağı"],
      ["Kâr dağıtım tablosu", "2024 Yılı Kar Dağıtım Tablosu"],
      ["Genel kurul ilan metni", "2024 Yılı Genel Kurul İlan Metni"],
      [
        "Genel kurul bilgilendirme dokümanı",
        "2024 Yılı Genel Kurul Bilgilendirme Dokümanı",
      ],
    ]),
    gk("2023", [
      [
        "Genel kurul toplantı tutanağı",
        "2023 Yılı Genel Kurul Toplantı Tutanağı",
      ],
      [
        "Hazır bulunanlar listesi",
        "2023 Yılı Genel Kurul Hazır Bulunanlar Listesi",
      ],
      ["Kâr dağıtım tablosu", "2023 Kar Payı Dağıtım Tablosu"],
      ["Genel kurul ilan metni", "2023 Yılı Genel Kurul İlan Metni"],
      [
        "Genel kurul bilgilendirme dokümanı",
        "2023 Yılı Genel Kurul Bilgilendirme Dokümanı",
      ],
    ]),
    gk("2022", [
      ["Kâr dağıtım tablosu", "2022 Yılı Kar Dağıtım Tablosu"],
      [
        "Genel kurul toplantı tutanağı",
        "2022 Yılı Genel Kurul Toplantı Tutanağı",
      ],
      ["Genel kurul ilan metni", "2022 Yılı Genel Kurul İlan Metni"],
      [
        "Hazır bulunanlar listesi",
        "2022 Yılı Genel Kurul Hazır Bulunanlar Listesi",
      ],
      [
        "Genel kurul bilgilendirme dokümanı",
        "2022 Yılı Genel Kurul Bilgilendirme Dokümanı",
      ],
    ]),
    gk("2021", [
      ["Kâr dağıtım tablosu", "2021 Yılı Kar Dağıtım Tablosu"],
      [
        "Genel kurul toplantı tutanağı",
        "2021 Yılı Genel Kurul Toplantı Tutanağı",
      ],
      ["Genel kurul ilan metni", "2021 Yılı Genel Kurul İlan Metni"],
      [
        "Hazır bulunanlar listesi",
        "2021 Yılı Genel Kurul Hazır Bulunanlar Listesi",
      ],
      [
        "Genel kurul bilgilendirme dokümanı",
        "2021 Yılı Genel Kurul Bilgilendirme Dokümanı",
      ],
    ]),
    gk("2020", [
      ["Kâr dağıtım tablosu", "2020 Yılı Kar Dağıtım Tablosu"],
      [
        "Genel kurul toplantı tutanağı",
        "2020 Yılı Genel Kurul Toplantı Tutanağı",
      ],
      [
        "Hazır bulunanlar listesi",
        "2020 Yılı Genel Kurul Hazır Bulunanlar Listesi",
      ],
      [
        "Genel kurul bilgilendirme dokümanı",
        "2020 Yılı Genel Kurul Bilgilendirme Dokümanı",
      ],
    ]),
  ],

  "sermaye-artirimlari": [
    {
      year: "2024",
      docs: [
        d(
          "Sermaye artırımı ihraç belgesi",
          "Sermaye Artırımı İhraç Belgesi 2024.pdf",
        ),
        d(
          "Sermaye artırımı tadil metni",
          "Sermaye Artırımı Tadil Metni 2024.pdf",
        ),
        d("Sermaye artırımı TTSG", "Sermaye Artırımı TTSG 2024.pdf"),
      ],
    },
    {
      // Mevcut sitede 2023 artırımının 2024 tarihli bildirimleri de bu grupta
      year: "2023",
      docs: [
        kap("01.02.2024"),
        kap("10.01.2024"),
        // TODO: Mevcut sitede 2021 grubundakiyle aynı dosyalar (İhraç Belgesi, Türkiye Ticaret Sicili Gazetesi); teyit edilmeli
        d(
          "Türkiye Ticaret Sicili Gazetesi",
          "Türkiye Ticaret Sicili Gazetesi.pdf",
        ),
        d("İhraç belgesi", "İhraç Belgesi.pdf"),
        d("Sermaye tadil metni", "Tadil Metni.pdf"),
        kap("29.05.2023"),
        kap("26.05.2023"),
        kap("25.05.2023"),
      ],
    },
    {
      year: "2022 · Bedelsiz pay",
      docs: [
        kap("15.03.2022"),
        kap(
          "14.03.2022",
          "14.03.2022 KAP Bildirimi -2.pdf",
          "KAP bildirimi (2)",
        ),
        kap("14.03.2022"),
      ],
    },
    {
      year: "2021",
      docs: [
        kap("27.10.2021"),
        kap("15.10.2021"),
        kap("14.10.2021"),
        kap("12.10.2021"),
        kap("08.10.2021"),
        kap("06.10.2021"),
        kap("14.07.2021"),
        d("İhraç belgesi", "İhraç Belgesi.pdf"),
        d("Sermaye tadil metni", "Sermaye Tadil Metni.pdf"),
        d(
          "Türkiye Ticaret Sicili Gazetesi",
          "Türkiye Ticaret Sicili Gazetesi.pdf",
        ),
      ],
    },
  ],

  "kurumsal-yonetim-bilgi-formlari": (
    [
      ["2025", "2025 Yılı Kurumsal Yönetim Bilgi Formu.pdf"],
      ["2024", "2024 Yılı Kurumsal Yönetim Bilgi Formu.pdf"],
      ["2023", "2023 Yılı Kurumsal Yönetim Bİlgi Formu.pdf"],
      ["2022", "Kurumsal Yonetim Bilgi Formu 2022 Yillik Bildirim.pdf"],
      ["2021", "0 2021 Yılı Kurumsal Yönetim Bilgi Formu.pdf"],
    ] as const
  ).map(([year, file]) => ({
    year,
    docs: [d("Kurumsal yönetim bilgi formu", file)],
  })),

  "kurumsal-yonetim-uyum-raporlari": (
    [
      ["2025", "2025 Yılı Kurumsal Yönetim Uyum Raporu.pdf"],
      ["2024", "2024 Yılı Kurumsal Yönetim Uyum Raporu.pdf"],
      ["2023", "2023 Yılı Kurumsal Yönetim Uyum Raporu.pdf"],
      ["2022", "Kurumsal Yönetim Uyum Raporu 2022 Yıllık Bildirim.pdf"],
      ["2021", nfc("f2021 Yılı Kurumsal Yönetim Uyum Raporu.pdf")],
    ] as const
  ).map(([year, file]) => ({
    year,
    docs: [d("Kurumsal yönetim uyum raporu", file)],
  })),

  "esas-sozlesme": [
    { year: "2025", docs: [d("Esas sözleşme", "2025 Esas Sözleşme.pdf")] },
    {
      year: "2024 · Sermaye artırımı",
      docs: [
        d("Esas sözleşme", "Esas Sözleşme 2024.pdf"),
        d(
          "Sermaye artırımı tadil metni",
          "Sermaye Artırımı Tadil Metni 2024.pdf",
        ),
        d("Sermaye artırımı TTSG", "Sermaye Artırımı TTSG 2024.pdf"),
      ],
    },
    {
      year: "2024",
      docs: [
        d("Unvan değişikliği TTSG", "Ünvan Değişikliği TTSG.pdf"),
        d(
          "Unvan değişikliği onaylı tadil metni",
          "Ticaret Bakanlığı Onaylı Ünvan Değişikliği Tadil Metni_050324.pdf",
        ),
        d("Esas sözleşme", "Güncel Esas Sözleşme.pdf"),
        d(
          "Sermaye artırımı tadil metni",
          "2024 Yılı Sermaye Artırımı Tadil Metni.pdf",
        ),
      ],
    },
    {
      year: "2021",
      docs: [
        d(
          "Sermaye artırımı tadil metni",
          "2021 Yılı Sermaye Artırımı Tadil Metni.pdf",
        ),
      ],
    },
  ],
};
