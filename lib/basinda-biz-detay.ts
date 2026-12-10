// Basında biz haber detayları (/kurumsal/basinda-biz/[slug]). Şimdilik iki örnek (kullanıcı isteği, 2026-12-07): bütün
// kayıtların metnini taşımak uzun süreceği için iki yapı örneklendi; metinler mevcut sitedeki aynı haberlerden.
// - Zengin: spot, kapak, ara başlıklar, karşılaştırmalı tablo, alıntı ve basın iletişimi (finansal sonuç haberi)
// - Sade: yalnızca metin ve haberin yayınlandığı yere bağlantı (röportaj / yayın)
// Detayı olmayan kayıtlar Basında biz listesinde mevcut sitedeki haberi yeni sekmede açmaya devam eder (lib/basinda-biz.ts).
// TODO: Diğer kayıtların metinleri taşındıkça buraya eklenir; anahtar, kaydın mevcut sitedeki adresinin son parçası (slug)

export type PressBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  /** Tablo: ilk sütun satır başlığı; sayılar sağa yaslı */
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "quote"; text: string; cite?: string };

export type PressArticle = {
  /** Başlığın altındaki spot */
  lead?: string;
  /** Kapak görseli gösterilmez (sade yapı: yalnızca metin ve bağlantı) */
  noCover?: boolean;
  imageCaption?: string;
  body: PressBlock[];
  /** Haberin yayınlandığı yer (gazete, kanal, program); bağlantı varsa yeni sekmede açılır */
  source?: { label: string; href?: string };
  /** Basın iletişimi (mevcut sitedeki "Daha fazla bilgi için") */
  contact?: { name: string; email: string };
};

export const pressArticles: Record<string, PressArticle> = {
  // Zengin örnek
  "matriks-2025-te-net-karini-241-milyon-tlye-cikardi": {
    lead: "Yapay zekâ ve yeni nesil işlem teknolojileri fintech platform stratejisini güçlendiriyor.",
    body: [
      {
        type: "p",
        text: "Matriks Finansal Teknolojiler A.Ş., 2025 yılı finansal sonuçlarını açıkladı. Buna göre Matriks’in yıllık hasılatı 1 milyar 277 milyon TL olarak gerçekleşirken, net dönem karı ise 241 milyon 120 bin TL oldu.",
      },
      {
        type: "table",
        caption: "Karşılaştırmalı özet mali veriler",
        head: ["TL", "31.12.2025", "31.12.2024", "31.12.2024 (Düzeltilmiş)"],
        rows: [
          ["Hasılat", "1.277.007.496", "980.067.151", "1.282.832.713"],
          ["Brüt kar", "257.076.136", "355.783.253", "465.692.984"],
          ["Net kar", "241.120.644", "130.604.144", "170.950.805"],
        ],
      },
      {
        type: "p",
        text: "Matriks, sermaye piyasaları için gerçek zamanlı veri, işlem altyapısı ve risk yönetimi çözümleri sunan fintech platformunu geliştirmeye devam ediyor. Şirket ayrıca yapay zekâ destekli karar destek katmanlarını tek bir mimari altında birleştiriyor. 2025 yılında özellikle yapay zekâ teknolojileri, kurumsal entegrasyon altyapıları ve ultra hızlı işlem sistemleri alanlarında önemli yatırımları hayata geçirdi.",
      },
      { type: "h2", text: "Yapay zekâ Matriks platformlarının merkezinde" },
      {
        type: "p",
        text: "Matriks, finansal verinin yapay zekâ ile birlikte çalıştığı yeni nesil bir teknoloji mimarisini, kullanıcıları ve kurumlar ile buluşturdu.",
      },
      {
        type: "p",
        text: "Bu kapsamda geliştirilen MCP (Model Context Protocol) entegrasyon katmanı, kurumların yapay zekâ uygulamalarını, Matriks veri ve analiz altyapısına bağlayabilmelerini mümkün hale getiriyor. Bu sayede finansal veri, analiz ve karar destek servisleri yapay zekâ ajanları tarafından doğrudan kullanılabilir hale geliyor.",
      },
      {
        type: "p",
        text: "Bu yapı sayesinde Matriks, finansal veriyi yalnızca izlenen bir içerik olmaktan çıkararak kullanıcıyla etkileşim kuran dinamik bir karar destek ortamına dönüştürüyor.",
      },
      { type: "h2", text: "Kurumlar ve fonlar için ultra hızlı işlem altyapısı" },
      {
        type: "p",
        text: "Matriks, yüksek frekanslı işlem ve piyasa yapıcılık faaliyetleri için geliştirdiği FPGA tabanlı işlem altyapısıyla kurumlar ve fonlar için ultra düşük gecikmeli işlem teknolojileri sunuyor.",
      },
      {
        type: "ul",
        items: [
          "Piyasa verisi ile işlem arasında geçen süre mikro saniye seviyelerine düşüyor.",
          "Kurumlar algoritmik işlem stratejilerini daha verimli ve rekabetçi şekilde uygulayabiliyor.",
          "İkinci fazda gecikme sürelerinin nanosaniye seviyelerine indirilmesi hedefleniyor.",
        ],
      },
      { type: "h2", text: "Kripto varlık ekosisteminde stratejik adım" },
      {
        type: "p",
        text: "Matriks Finansal Teknolojiler A.Ş.’nin %100 bağlı ortaklığı Rootech Kripto Varlık Alım Satım Platformu A.Ş., 2025 yılında Sermaye Piyasası Kurulu’na faaliyet izni başvurusunu gerçekleştirdi. Açıklamada, lisanslama sürecine ilişkin süreçlerin titizlikle takip edildiği belirtildi. Rootech, regülasyon çerçevesi içerisinde güvenli ve şeffaf bir kripto varlık işlem altyapısı sunmayı hedefliyor.",
      },
      { type: "h2", text: "“Finansal teknolojinin geleceği platform mimarileri üzerinde şekillenecek”" },
      {
        type: "p",
        text: "Matriks Genel Müdürü Arkın Şengönül, 2025 yılında ultra düşük gecikmeli FPGA tabanlı işlem altyapılarının devreye alındığını, kurumsal müşterilere yönelik yapay zekâ entegrasyon katmanlarının genişletildiğini ve regülasyon altındaki kripto ekosistemine yönelik stratejik adımların hızlandırıldığını vurguladı.",
      },
      {
        type: "quote",
        text: "Finansal teknoloji geleceğinin, veri, yapay zekâ ve işlem altyapılarının birleştiği platform mimarileri üzerinde şekilleneceğine inanıyoruz. Matriks olarak bu üç katmanı aynı mimaride bir araya getiren nadir teknoloji şirketlerinden biriyiz.",
        cite: "Arkın Şengönül, Matriks Genel Müdürü",
      },
    ],
    contact: { name: "Neslihan Köroğlu", email: "neslihan.koroglu@matriksdata.com" },
  },

  // Sade örnek: metin ve yayının bağlantısı
  "bloomberg-ht-piyasa-hatti-cem-tutar": {
    noCover: true,
    body: [
      {
        type: "p",
        text: "Yönetim Kurulu Üyemiz ve Genel Müdür Yardımcımız Cem Tutar, 6 Haziran Salı günü Bloomberg HT Piyasa Hattı programında Gözde Kuyumcu’nun canlı yayın konuğu oldu.",
      },
      {
        type: "p",
        text: "Cem Tutar programda Matriks’in kuruluş hikayesinden teknoloji yatırımlarına, algoritmik işlem uygulamalarından kripto para altyapısı çalışmalarına ve geliştirdiği finansal okur yazarlık projelerine kadar birçok konuya değindi.",
      },
      {
        type: "p",
        text: "Bu başlıkların yanı sıra bilişim sektöründe kadın istihdamının artırılması ve deprem bölgesindeki kadın yazılımcılara sürdürülebilir destek sunmak amacıyla projelendirdiğimiz “Android Yazılımcı Meslek Edindirme” programımızdan da bahsetti.",
      },
    ],
    // TODO: Mevcut sitede yalnızca "Kaynak: Bloomberg HT, Piyasa Hattı" yazıyor, yayının bağlantısı yok; bağlantı şimdilik
    // kanalın sitesine. Yayının kendi adresi (ya da video) gelince güncellenmeli
    source: { label: "Bloomberg HT, Piyasa Hattı", href: "https://www.bloomberght.com/" },
  },
};

/** Tahmini okuma süresi (dakika): başlık, spot ve metindeki kelimeler, dakikada 200 kelime; en az 1 */
export function readingMinutes(title: string, a: PressArticle) {
  const texts = [title, a.lead ?? ""];
  for (const b of a.body) {
    if (b.type === "p" || b.type === "h2" || b.type === "quote") texts.push(b.text);
    else if (b.type === "ul") texts.push(...b.items);
    else texts.push(...b.head, ...b.rows.flat());
  }
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
