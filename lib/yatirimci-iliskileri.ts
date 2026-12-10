// Yatırımcı ilişkileri (/yatirimci-iliskileri). İçerik ve belgeler mevcut matriksdata.com Yatırımcı İlişkileri
// sayfasından (2026-12-10). Bölümler mevcut sitedeki sırayla; Kurumsal yönetim kendi alt sayfasında, kendi başlıklarıyla.
// Belgeler (PDF) mevcut sitedeki adreslerinden açılır (IR_ORIGIN).
// TODO: Belgeler yeni siteye taşınınca IR_ORIGIN ve adresler güncellenmeli

export const IR_ORIGIN = "https://www.matriksdata.com";
export const IR_BASE = "/yatirimci-iliskileri";

export type IrSectionKind =
  "stock" | "docs" | "table" | "faq" | "group" | "external";

export type IrSection = {
  slug: string;
  title: string;
  /** Sayfa başlığının altındaki kısa açıklama */
  description?: string;
  kind: IrSectionKind;
  /** Site dışı bölümler (KAP, MKK): yeni sekmede açılır */
  url?: string;
};

export const irSections: IrSection[] = [
  {
    slug: "borsa-bilgileri",
    title: "Borsa bilgileri",
    description:
      "Matriks payları Borsa İstanbul’da MTRKS koduyla işlem görür. Veriler 15 dakika gecikmelidir.",
    kind: "stock",
  },
  { slug: "kurumsal-yonetim", title: "Kurumsal yönetim", kind: "group" },
  {
    slug: "faaliyet-raporlari",
    title: "Faaliyet raporları",
    description:
      "Üçer aylık dönemler itibarıyla yayımlanan yönetim kurulu faaliyet raporları.",
    kind: "docs",
  },
  {
    slug: "mali-tablo-ve-denetci-raporu",
    title: "Mali tablo ve denetçi raporu",
    description:
      "UFRS’ye göre hazırlanan konsolide finansal tablolar ve bağımsız denetçi raporları.",
    kind: "docs",
  },
  {
    slug: "sorumluluk-beyanlari",
    title: "Sorumluluk beyanları",
    description:
      "Finansal tablolar ve faaliyet raporlarıyla birlikte yayımlanan sorumluluk beyanları.",
    kind: "docs",
  },
  {
    slug: "yatirimci-sunumlari",
    title: "Yatırımcı sunumları",
    description:
      "Dönem sonuçları ve şirket stratejisine ilişkin yatırımcı sunumları.",
    kind: "docs",
  },
  {
    slug: "ihrac-belgeleri",
    title: "İhraç belgeleri",
    description:
      "Sermaye piyasası aracı ihraçlarına ilişkin başvuru formu ve ihraç belgesi.",
    kind: "docs",
  },
  {
    slug: "ozel-durum-aciklamalari",
    title: "Özel durum açıklamaları",
    kind: "external",
    url: "https://www.kap.org.tr/tr/sirket-bilgileri/ozet/8acae2c575a1b5b60177de29c7177130",
  },
  {
    slug: "icsel-bilgi-erisim-listesi",
    title: "İçsel bilgi erişim listesi",
    description: "İçsel bilgilere erişimi olan kişiler ve görevleri.",
    kind: "table",
  },
  {
    slug: "surdurulebilirlik-raporlari",
    title: "Sürdürülebilirlik raporları",
    description:
      "SPK Sürdürülebilirlik İlkeleri Uyum Çerçevesi kapsamında yıllık uyum raporları.",
    kind: "docs",
  },
  {
    slug: "sikca-sorulan-sorular",
    title: "Sıkça sorulan sorular",
    description:
      "Matriks hissesi, finansal raporlar ve yatırımcı ilişkileri hakkında sık sorulanlar.",
    kind: "faq",
  },
  {
    slug: "bilgi-toplumu-hizmetleri",
    title: "Bilgi toplumu hizmetleri",
    kind: "external",
    url: "https://e-sirket.mkk.com.tr/esir/Dashboard.jsp#/sirketbilgileri/20086",
  },
];

/** Bölümün adresi: Borsa bilgileri bölümün giriş sayfası (/yatirimci-iliskileri), dış bölümler kendi adresleri */
export function irPath(s: IrSection) {
  if (s.url) return s.url;
  return s.kind === "stock" ? IR_BASE : `${IR_BASE}/${s.slug}`;
}

export const getIrSection = (slug: string) =>
  irSections.find((s) => s.slug === slug);

/** Yatırımcı ilişkileri iletişim (mevcut sitedeki Sıkça Sorulan Sorular’dan) */
export const irContact = {
  name: "Sevda Betül Ünlü",
  role: "Yatırımcı ilişkileri bölüm yöneticisi",
  email: "yatirimciiliskileri@matriksdata.com",
  phones: ["+90 212 354 54 54", "+90 531 297 66 39"],
};

/** MTRKS ödenmiş sermayesini temsil eden pay sayısı (piyasa değeri için; mevcut sitedeki Sıkça Sorulan Sorular’dan) */
export const MTRKS_SHARES = 100_500_000;

// --- Belgeler ---

export type IrDoc = {
  title: string;
  /** Kartta başlığın altında, mono (ör. 30.09.2026) */
  date?: string;
  /** Mevcut sitedeki adres (IR_ORIGIN'e göre ya da tam adres). Yoksa belge şimdilik açılamıyor (kart pasif) */
  href?: string;
};

export type IrDocGroup = { year: string; docs: IrDoc[] };

/**
 * Belgenin açılacağı adres. Mevcut sitedeki dosya adları ayrışık Unicode (NFD; Basında biz görselleriyle aynı sorun):
 * "Yönetim", "İç Yönerge" gibi Türkçe karakterli adlar ancak NFD yazımla açılıyor. Tam adresler (eski sunucu) olduğu gibi
 */
export function irDocUrl(href: string) {
  return /^https?:/.test(href)
    ? href
    : IR_ORIGIN + encodeURI(href.normalize("NFD"));
}

const U = "/website/uploads/";
const OLD = "https://www.matriks.web.tr/kurumcms/admin/uploads/";

/** Yıla göre grupla (yeniden eskiye; tarihler gg.aa.yyyy) */
function byYear(
  title: string,
  rows: [date: string, file?: string][],
): IrDocGroup[] {
  const groups: IrDocGroup[] = [];
  for (const [date, file] of rows) {
    const year = date.slice(-4);
    let g = groups.find((x) => x.year === year);
    if (!g) groups.push((g = { year, docs: [] }));
    g.docs.push({ title, date, href: file });
  }
  return groups;
}

export const irDocs: Record<string, IrDocGroup[]> = {
  "faaliyet-raporlari": byYear("Faaliyet raporu", [
    ["30.09.2026", U + "30.09.2026 Tarihli Faaliyet Raporu.pdf"],
    ["30.06.2026", U + "30.06.2026 Tarihli Faaliyet Raporu.pdf"],
    ["31.03.2026", U + "31.03.2026 Faaliyet Raporu.pdf"],
    ["31.12.2025", U + "31.12.2025 Tarihli Faaliyet Raporu.pdf"],
    ["30.09.2025", U + "30.09.2025 Tarihli Faaliyet Raporu.pdf"],
    ["30.06.2025", U + "30.06.2025 Dönemi Faaliyet Raporu.pdf"],
    ["31.03.2025", U + "31.03.2025 Tarihli Faaliyet Raporu.pdf"],
    ["31.12.2024", U + "31.12.2024 Tarihli Yönetim Kurulu Faaliyet Raporu.pdf"],
    ["30.09.2024", U + "30.09.2024 Tarihli Faaliyet Raporu.pdf"],
    ["30.06.2024", U + "30.06.2024 Tarihli FAALİYET RAPORU.pdf"],
    ["31.03.2024", U + "31.03.2024 Tarihli Faaliyet Raporu.pdf"],
    ["31.12.2023", U + "31.12.2023 Faaliyet Raporu.pdf"],
    ["30.09.2023", U + "30.09.2023 Faaliyet Raporu.pdf"],
    ["30.06.2023", U + "30.06.2023 Faaliyet Raporu.pdf"],
    ["31.03.2023", U + "31.03.2023 Faaliyet Raporu.pdf"],
    // TODO: 2022'nin ilk üç raporu mevcut sitede Outlook "safelinks" adresine bağlı ve hedef dosyalar artık yok
    // (/website/uploads/doc/...). Dosyalar yeniden yüklenince adresleri eklenmeli; o zamana dek kart pasif
    ["31.12.2022"],
    ["30.09.2022"],
    ["30.06.2022"],
    // Mevcut sitede "30.03.2022" yazıyor; dosya 31.03.2022 raporu
    ["31.03.2022", OLD + "attachment/38914-31.03.2022%20Faaliyet%20Raporu.pdf"],
    ["31.12.2021", OLD + "attachment/38915-31.12.2021%20Faaliyet%20Raporu.pdf"],
    ["30.09.2021", OLD + "attachment/38912-30.09.2021%20Faaliyet%20Raporu.pdf"],
    // TODO: Mevcut sitede 30.06.2021 raporu 30.09.2021 dosyasına bağlı (yanlış dosya); doğru dosya bulunamadı, kart pasif
    ["30.06.2021"],
    ["31.03.2021", OLD + "attachment/38913-31.03.2021%20Faaliyet%20Raporu.pdf"],
  ]),
  "mali-tablo-ve-denetci-raporu": [
    ...byYear("Konsolide finansal tablolar", [
      ["30.09.2026", U + "30.09.2026 Tarihli Konsolide Finansal Rapor.pdf"],
      ["30.06.2026", U + "30.06.2026 Tarihli Konsolide Finansal Tablolar.pdf"],
      ["31.03.2026", U + "31.03.2026 Finansal Tablolar.pdf"],
      ["31.12.2025", U + "31.12.2025 Tarihli Konsolide Finansal Rapor.pdf"],
      ["30.09.2025", U + "30.09.2025 Tarihli Konsolide Finansal Tablolar.pdf"],
      ["30.06.2025", U + "30.06.2025 Konsolide Finansal Rapor.pdf"],
      ["31.03.2025", U + "31.03.2025 Tarihli Konsolide Finansal Tablolar.pdf"],
      ["31.12.2024", U + "31.12.2024 Tarihli Konsolide Finansal Tablolar.pdf"],
      ["30.09.2024", U + "30.09.2024 Tarihli Konsolide Finansal Rapor.pdf"],
      ["30.06.2024", U + "30.06.2024 Tarihli Konsolide FİNANSAL TABLOLAR.pdf"],
      ["31.03.2024", U + "31.03.2024 Tarihli Konsolide Finansal Tablolar.pdf"],
      ["31.12.2023", U + "31.12.2023 Konsolide Finansal Rapor.pdf"],
      ["30.09.2023", U + "30.09.2023 Finansal Rapor.pdf"],
      ["30.06.2023", U + "30.06.2023 Finansal Rapor.pdf"],
      ["31.03.2023", U + "31.03.2023 Finansal Rapor.pdf"],
      ["31.12.2022", U + "31.12.2022 Finansal Rapor.pdf"],
      ["30.09.2022", U + "30.09.2022 Finansal Rapor.pdf"],
      ["30.06.2022", U + "30.06.2022 Finansal Rapor.pdf"],
      // Mevcut sitede http ve aynı sekmede açılıyordu
      [
        "31.03.2022",
        OLD + "contentfiles/bd16c092-695e-4850-932b-b5bcf0916f29.pdf",
      ],
    ]),
  ],
  "sorumluluk-beyanlari": byYear("Sorumluluk beyanı", [
    ["30.09.2026", U + "30.09.2026 Sorumluluk Beyanı.pdf"],
    ["30.06.2026", U + "30.06.2026 Sorumluluk Beyanı.pdf"],
    ["31.03.2026", U + "31.03.2026 Sorumluluk Beyanı.pdf"],
    ["31.12.2025", U + "31.12.2025 Hesap Dönemi Sorumluluk Beyanı.pdf"],
    ["30.09.2025", U + "30.09.2025 Tarihli Sorumluluk Beyanı.pdf"],
    ["30.06.2025", U + "30.06.2025 Tarihli Sorumluluk Beyanı.pdf"],
    ["31.03.2025", U + "31.03.2025 Tarihli Sorumluluk Beyanı.pdf"],
    ["31.12.2024", U + "31.12.2024 Tarihli Sorumluluk Beyanı.pdf"],
    ["30.09.2024", U + "30.09.2024 Tarihli Sorumluluk Beyanı.pdf"],
    ["30.06.2024", U + "30.06.2024 Tarihli SORUMLULUK BEYANI.pdf"],
    ["31.03.2024", U + "31.03.2024 Tarihli Sorumluluk Beyanı.pdf"],
    ["31.12.2023", U + "31.12.2023 SORUMLULUK BEYANI.pdf"],
    ["30.09.2023", U + "30.09.2023 Tarihli Sorumluluk Beyanı.pdf"],
    ["30.06.2023", U + "0.30.06.2023 Tarihli Sorumluluk Beyanı.pdf"],
    ["31.03.2023", U + "0.31.03.2023 Tarihli Sorumluluk Beyanı.pdf"],
    ["31.12.2022", U + "31.12.2022 Sorumluluk Beyanı.pdf"],
    ["30.09.2022", U + "30.09.2022 Sorumluluk Beyanı.pdf"],
    ["30.06.2022", U + "30.06.2022 Sorumluluk Beyanı.pdf"],
    ["31.03.2022", U + "31.03.2022 Sorumluluk Beyanı.pdf"],
    ["31.12.2021", U + "31.12.2021 Sorumluluk Beyanı.pdf"],
    ["30.09.2021", U + "30.09.2021 Sorumluluk Beyanı.pdf"],
    ["30.06.2021", U + "30.06.2021 Sorumluluk Beyanı.pdf"],
    ["31.03.2021", U + "31.03.2021 Sorumluluk Beyanı.pdf"],
  ]),
  "yatirimci-sunumlari": byYear("Yatırımcı sunumu", [
    ["30.06.2026", U + "30.06.2026 Yatırımcı Sunumu.pdf"],
    ["31.12.2025", U + "Matriks 2025 Yılı Yatırımcı Sunumu.pdf"],
  ]),
  "ihrac-belgeleri": [
    {
      year: "2026",
      docs: [
        {
          title: "Borçlanma aracı ihracı başvuru formu",
          href: U + "Başvuru Formu.pdf",
        },
        {
          title: "Sermaye piyasası araçlarına ilişkin ihraç belgesi",
          href: U + "SPK Onaylı İhraç Belgesi ve Eki.pdf",
        },
      ],
    },
  ],
  "surdurulebilirlik-raporlari": ["2025", "2024", "2023", "2022"].map(
    (year) => ({
      year,
      docs: [
        {
          title: "Sürdürülebilirlik uyum raporu",
          date: year,
          href: U + `${year} Yılı Sürdürülebilirlik Uyum Raporu.pdf`,
        },
      ],
    }),
  ),
};

// 31.12.2021 konsolide raporun adı mevcut sitedeki gibi farklı ("Konsolide bağımsız finansal rapor"); 2021 grubunun
// başında
irDocs["mali-tablo-ve-denetci-raporu"].push({
  year: "2021",
  docs: [
    {
      title: "Konsolide bağımsız finansal rapor",
      date: "31.12.2021",
      href: U + "31.12.2021 Konsolide Finansal Rapor.pdf",
    },
    ...byYear("Konsolide finansal tablolar", [
      [
        "30.09.2021",
        OLD + "contentfiles/184c2e39-a29e-462b-8f1d-22093761d24e.pdf",
      ],
      [
        "30.06.2021",
        OLD + "contentfiles/8d12ecc7-fa9e-4a5a-b570-2ca50bc73f6e.pdf",
      ],
      [
        "31.03.2021",
        OLD + "contentfiles/99c45474-a15f-481f-9bb3-d86298bf73ff.pdf",
      ],
    ])[0].docs,
  ],
});

/** Belge listesi olan bölümler (sayfa üretimi için) */
export const irDocSections = irSections.filter((s) => s.kind === "docs");

// --- İçsel bilgi erişim listesi ---

/** Mevcut sitedeki sırayla. Kurum ve görev mevcut sitede tek hücrede ("Kurum / Görev"); burada ayrı sütunlar */
export type IrInsider = { name: string; org: string; role: string };

const MATRIKS = "Matriks Finansal Teknolojiler A.Ş.";
const COZUM = "Çözüm Ünlüer Bağımsız Denetim ve YMM A.Ş.";
const SG = "SG Yeminli Mali Müşavirlik ve Bağımsız Denetim A.Ş.";

export const irInsiders: IrInsider[] = (
  [
    ["Reyha Gülerman", MATRIKS, "Yönetim Kurulu Başkanı"],
    ["Arkın Şengönül", MATRIKS, "Genel Müdür"],
    ["Oğuzhan Işın", MATRIKS, "Yönetim Kurulu Üyesi"],
    ["Berkant Oral", MATRIKS, "Yönetim Kurulu Üyesi"],
    ["Cem Tutar", MATRIKS, "Yönetim Kurulu Üyesi"],
    ["İbrahim Haselçin", MATRIKS, "Bağımsız Yönetim Kurulu Üyesi"],
    ["Şule Öğüdücü", MATRIKS, "Bağımsız Yönetim Kurulu Üyesi"],
    ["Duran Oğuz Öcal", MATRIKS, "Proje Yöneticisi Direktör"],
    ["Ömür Çağlar Öztekin", MATRIKS, "Proje Müdürü"],
    ["Hasan Özgü", MATRIKS, "Proje Müdürü"],
    ["Hakan Sever", MATRIKS, "Sistem Yönetimi Test ve Entegrasyon Direktörü"],
    ["Muhlis Ünlü", MATRIKS, "Mali ve İdari İşler Müdürü"],
    ["Zeynep Subasar", MATRIKS, "Satış Direktörü"],
    ["Cahit Kömür", MATRIKS, "Sistem Entegrasyon Müdürü"],
    [
      "Erol Akkurt",
      MATRIKS,
      "Mali ve İdari İşlerden Sorumlu Genel Müdür Yardımcısı",
    ],
    ["İsmail Yazıcı", MATRIKS, "Bilişim Teknolojileri Direktörü"],
    ["Fuat Akman", MATRIKS, "Pazarlama ve Satış Genel Müdür Yardımcısı"],
    ["Murat Yürük", MATRIKS, "İK, Mali ve İdari İşler Direktörü"],
    ["Veysel Gülbahar", MATRIKS, "İç Kontrol Müdürü"],
    ["Sevda Betül Ünlü", MATRIKS, "Yatırımcı İlişkileri Yöneticisi"],
    ["Orhan Ünlüeroğlugil", COZUM, "Sorumlu Denetçi"],
    ["İlhan Canlı", COZUM, "Sorumlu Denetçi"],
    ["Zeynep Albayrak", COZUM, "Denetçi"],
    ["Reşit Cem Kursav", COZUM, "Denetçi"],
    ["Altay Akkay", COZUM, "Denetçi"],
    ["Barış Güvenç", COZUM, "Denetçi"],
    ["Necmi Ulus", SG, "Yeminli Mali Müşavir"],
    ["Engin Ayyılmaz", SG, "Yeminli Mali Müşavir"],
    ["Adil Gökçe Karagülle", SG, "Denetim Müdürü"],
    ["Ahmet Acar", SG, "Kıdemli Denetçi"],
    ["Recep Gürkan Satır", SG, "Denetçi Yardımcısı"],
  ] as const
).map(([name, org, role]) => ({ name, org, role }));

// --- Sıkça sorulan sorular ---

/** Mevcut sitedeki sorular ve cevaplar. Soruların başındaki büyük harfli şirket adı okunaklı olsun diye "Matriks" */
export const irFaq: { question: string; answer: string }[] = [
  {
    question:
      "Matriks hissesi hangi borsada işlem görmektedir ve hisse sembolü nedir?",
    answer:
      "Borsa İstanbul’da (BİST) işlem görmektedir ve hisse sembolü MTRKS’dir.",
  },
  {
    question: "Matriks’in ödenmiş sermayesini temsil eden hisse sayısı kaçtır?",
    answer:
      "Şirketin ödenmiş sermayesi 100.500.000 TL olup her biri 1 TL nominal değerli 100.500.000 adet nama yazılı paya bölünmüştür.",
  },
  {
    question:
      "Matriks’in finansal sonuçları hangi standartlara uygun olarak hazırlanmaktadır?",
    answer:
      "Şirketin konsolide finansal sonuçları SPK gerekliliklerine uygun olarak Uluslararası Finansal Raporlama Standartları’na (UFRS) göre Türk Lirası olarak hazırlanmaktadır.",
  },
  {
    question: "Matriks finansal sonuçlarını ne sıklıkla açıklamaktadır?",
    answer:
      "Şirket finansal sonuçlarını üçer aylık dönemler itibarıyla açıklamaktadır.",
  },
  {
    question: "Matriks’in finansal raporlarına nereden ulaşabilirim?",
    answer:
      "Faaliyet raporları, mali tablolar ve sorumluluk beyanları bu bölümün ilgili sayfalarında; özel durum açıklamaları KAP’ta yayımlanır.",
  },
  {
    question: "Matriks’in mali yılı hangi dönemleri kapsamaktadır?",
    answer: "Şirketin mali yılı Ocak-Aralık dönemlerini kapsamaktadır.",
  },
  {
    question: "Yatırımcı ilişkileri bölümü ile nasıl iletişime geçebilirim?",
    answer:
      "Sevda Betül Ünlü (Yatırımcı ilişkileri bölüm yöneticisi): +90 212 354 54 54, +90 531 297 66 39. Sorularınızı yatirimciiliskileri@matriksdata.com adresine e-posta ile iletebilirsiniz.",
  },
];
