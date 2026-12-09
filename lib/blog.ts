// Matriks Blog sayfalarının verileri (/egitim/blog ve /egitim/blog/[slug]; Figma "Eğitim / Blog" 6446:8 ve
// "Eğitim / Blog Detay" 6448:523). Başlıklar, özetler, kategoriler, tarihler ve görseller Figma'daki örnek içerikten.
// Sadece "Matriks IQ ile Algo Trading ve Backtest Nasıl Yapılır?" yazısının tam metni Figma'da var; diğer yazıların
// metni yok, detayda özetleri gösteriliyor. TODO: Yazılar içerik yönetim sistemine bağlanacak.

const IMG = "/images/egitim/blog";

/** Blog kategorisi; `tone` rozet rengini belirler (Figma "Haber/Kategori rozeti" 6159:1702 tonları) */
export type BlogCategory = { key: string; label: string; tone: BlogTone };
export type BlogTone = "primary" | "warning" | "error" | "success" | "gold";

/** Kategori sekmelerindeki sıra (Figma "Kategori sekmeleri" 6442:34122); tonlar Figma'daki kartlardan */
export const BLOG_CATEGORIES: BlogCategory[] = [
  { key: "finansal-okuryazarlik", label: "Finansal Okuryazarlık", tone: "success" },
  { key: "arastirma-raporlari", label: "Araştırma Raporları", tone: "error" },
  { key: "matriks-urunleri", label: "Matriks Ürünleri", tone: "primary" },
  { key: "finansal-teknolojiler", label: "Finansal Teknolojiler", tone: "gold" },
  { key: "rehber", label: "Rehber", tone: "warning" },
];

export const blogCategory = (key: string) => BLOG_CATEGORIES.find((c) => c.key === key) ?? BLOG_CATEGORIES[0];

/** Yazı gövdesi: ara başlıklı bölümler; bölüm içinde paragraf, numaralı liste, görsel ya da bilgi kutusu */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "ol"; items: string[] }
  | { type: "img"; src: string; alt: string }
  | { type: "note"; title: string; text: string };
export type BlogSection = { id: string; title: string; blocks: BlogBlock[] };

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  /** "02.12.2026" (sitedeki tarih biçimi, saat yok) */
  date: string;
  /** Kart görseli */
  image: string;
  /** Detay sayfasının kapak görseli (yoksa kart görseli) */
  cover?: string;
  /** Detaydaki giriş metni (yoksa özet) */
  lead?: string;
  body?: BlogSection[];
  /** Detaydaki uygulama kartı (Figma "Uygulama kartı" 6456:934) */
  promo?: { title: string; text: string; cta: string; href: string };
};

export const blogPosts: BlogPost[] = [
  // Öne çıkan yazı (Figma 6446:406)
  {
    slug: "matriks-demo-hesap-ve-abonelik-secenekleri-rehberi",
    title: "Matriks Demo Hesap ve Abonelik Seçenekleri Rehberi",
    summary:
      "Matriks demo hesap (paper trading) nedir? Demo ürün ile ücretli abonelik arasındaki farklar nelerdir? Risksiz yatırım pratiği yapmanın yollarını keşfedin!",
    category: "matriks-urunleri",
    date: "02.12.2026",
    image: `${IMG}/demo-hesap.jpg`,
  },
  // Son yazılar ızgarası (Figma 6454:858)
  {
    slug: "yeni-baslayanlar-icin-finansal-canli-veri-ve-analiz-rehberi",
    title: "Yeni Başlayanlar İçin Finansal Canlı Veri ve Analiz Rehberi",
    summary:
      "Finans dünyasında eski bir deyiş vardır: “Eski haberle yeni para kazanamazsınız.” Günümüz piyasalarında saniyeler, hatta milisaniyeler çok ciddi kâr veya zarar anlamına gelebiliyor.",
    category: "rehber",
    date: "02.12.2026",
    image: `${IMG}/ekip-sunum.jpg`,
  },
  {
    slug: "matriks-iq-ile-algo-trading-ve-backtest-nasil-yapilir",
    title: "Matriks IQ ile Algo Trading ve Backtest Nasıl Yapılır?",
    summary:
      "Algoritmik işlem, finansal piyasalarda alım-satım kararlarının belirli kurallar çerçevesinde otomatik olarak gerçekleştirilmesini ifade eder.",
    lead: "Algoritmik işlemin ne olduğunu, backtest sürecinin adımlarını ve Matriks IQ ile işlem stratejilerinizi geçmiş veriler üzerinde nasıl test edebileceğinizi anlatıyoruz.",
    category: "finansal-teknolojiler",
    date: "02.12.2026",
    image: `${IMG}/trader-siluet.jpg`,
    cover: `${IMG}/piyasa-ekranlari.jpg`,
    // Figma "Yazı içeriği" 6448:835
    body: [
      {
        id: "algoritmik-islem-nedir",
        title: "Algoritmik İşlem (Algo Trading) Nedir?",
        blocks: [
          {
            type: "p",
            text: "Algoritmik işlem, finansal piyasalarda alım-satım kararlarının belirli kurallar çerçevesinde otomatik olarak gerçekleştirilmesini ifade eder. Bu işlemler, önceden tanımlanmış stratejilere göre çalışan yazılımlar aracılığıyla yürütülür. Algoritmik işlem sistemleri, yatırımcıların manuel müdahalesine ihtiyaç duymadan piyasa koşullarına hızlı ve sistematik şekilde tepki verebilir.",
          },
          {
            type: "p",
            text: "Geleneksel yatırım yöntemlerinde karar süreçleri çoğu zaman duygusal faktörlerden etkilenebilirken, algoritmik işlem sistemleri tamamen veri odaklı çalışır. Bu durum, işlem disiplininin korunmasına ve bireysel hata payının azalmasına katkı sağlar.",
          },
        ],
      },
      {
        id: "temel-avantajlar",
        title: "Algo Trading’in Temel Avantajları",
        blocks: [
          {
            type: "p",
            text: "Algoritmik işlem sistemleri, yatırımcılara çeşitli avantajlar sunar. Öncelikle işlemlerin otomatik olarak gerçekleştirilmesi, zaman yönetimi açısından önemli bir kolaylık sağlar. Ayrıca piyasa verilerinin anlık olarak analiz edilmesi sayesinde hızlı karar alma imkânı oluşur.",
          },
          {
            type: "p",
            text: "Bunun yanı sıra algoritmalar belirli kurallar doğrultusunda çalıştığı için duygusal kararların önüne geçilir. Bu durum, özellikle volatilitenin yüksek olduğu piyasa koşullarında daha dengeli bir işlem süreci sağlar.",
          },
        ],
      },
      {
        id: "backtest-nedir",
        title: "Backtest Nedir?",
        blocks: [
          {
            type: "p",
            text: "Backtest, oluşturulan bir işlem stratejisinin geçmiş piyasa verileri üzerinde test edilmesi sürecidir. Bu yöntem, stratejinin geçmişte nasıl performans gösterdiğini analiz etmeye olanak tanır.",
          },
          {
            type: "p",
            text: "Backtest süreci, yatırımcıların stratejilerini gerçek piyasa koşullarına uygulamadan önce değerlendirmesine yardımcı olur. Bu sayede olası riskler önceden tespit edilebilir ve strateji üzerinde gerekli iyileştirmeler yapılabilir.",
          },
        ],
      },
      {
        id: "backtest-nasil-yapilir",
        title: "Backtest Nasıl Yapılır?",
        blocks: [
          { type: "p", text: "Backtest süreci belirli adımlar doğrultusunda gerçekleştirilir:" },
          {
            type: "ol",
            items: [
              "Test edilecek strateji belirlenir. Strateji; teknik göstergeler, fiyat seviyeleri veya belirli piyasa koşulları üzerine kurulabilir. RSI ve MACD gibi göstergeler, alım-satım sinyallerinin oluşturulmasında sıklıkla kullanılır.",
              "Belirlenen strateji geçmiş veriler üzerinde uygulanır ve performansı ölçülür.",
              "Elde edilen sonuçlar doğrultusunda strateji optimize edilir.",
            ],
          },
          { type: "img", src: `${IMG}/grafik-uygulama.jpg`, alt: "Matriks uygulamasında fiyat grafiği" },
        ],
      },
      {
        id: "teknik-analiz-iliskisi",
        title: "Teknik Analiz ve Algo Trading İlişkisi",
        blocks: [
          {
            type: "p",
            text: "Algoritmik işlem sistemleri büyük ölçüde teknik analiz verilerine dayanır. Grafikler, göstergeler ve fiyat hareketleri bu sistemlerin temelini oluşturur. Teknik analizde kullanılan araçlar, algoritmaların karar mekanizmasını şekillendirir.",
          },
          {
            type: "p",
            text: "Fiyat hareketlerinin belirli oranlara göre analiz edilmesini sağlayan Fibonacci yöntemi de algoritmik işlem stratejilerinde kullanılmaktadır.",
          },
        ],
      },
      {
        id: "matriks-iq-ile-algo-trading",
        title: "Matriks IQ ile Algo Trading ve Backtest",
        blocks: [
          {
            type: "p",
            text: "Algoritmik işlem süreçlerinin etkin şekilde yürütülebilmesi için güçlü bir veri altyapısı ve gelişmiş analiz araçlarına ihtiyaç duyulur. Matriks IQ platformu, yatırımcılara bu süreçte kapsamlı çözümler sunar.",
          },
          {
            type: "p",
            text: "Matriks IQ ile yatırımcılar kendi işlem stratejilerini oluşturabilir ve bu stratejileri geçmiş veriler üzerinde test edebilir. Platformun sunduğu canlı veri akışı, stratejilerin gerçek piyasa koşullarına uygun şekilde geliştirilmesini sağlar.",
          },
          {
            type: "note",
            title: "Backtest yaparken nelere dikkat edilmeli?",
            text: "Max drawdown (en büyük kayıp), backtest yaparken dikkat edilmesi gereken önemli bir veridir. İşlem sayısı ve kârlı/zararlı işlem oranları gibi verileri de kendi tarzınıza göre değerlendirip stratejinizin revizyonunu ve optimizasyonunu buna göre yapmakta fayda vardır.",
          },
        ],
      },
      {
        id: "risk-yonetimi",
        title: "Algo Trading ve Risk Yönetimi",
        blocks: [
          {
            type: "p",
            text: "Algoritmik işlem sistemleri her ne kadar disiplinli bir yapı sunsa da risk tamamen ortadan kalkmaz. Bu nedenle risk yönetimi stratejilerinin oluşturulması büyük önem taşır.",
          },
          {
            type: "p",
            text: "Stop-loss seviyeleri, pozisyon büyüklüğü ve portföy dağılımı gibi unsurlar, algoritmik işlem süreçlerinde mutlaka dikkate alınmalıdır.",
          },
        ],
      },
      {
        id: "veri-odakli-yaklasim",
        title: "Sistematik ve Veri Odaklı Yatırım Yaklaşımı",
        blocks: [
          {
            type: "p",
            text: "Algoritmik işlem ve backtest süreçleri, yatırımcıların daha disiplinli ve veri odaklı hareket etmesini sağlar. Doğru strateji ve güçlü veri altyapısı ile desteklenen sistemler, yatırım performansının artırılmasına katkı sunabilir.",
          },
          {
            type: "p",
            text: "Bu süreçte kullanılan platformların sunduğu analiz araçları ve veri kalitesi, elde edilen sonuçlar üzerinde doğrudan etkilidir.",
          },
        ],
      },
    ],
    promo: {
      title: "Stratejinizi Matriks IQ ile test edin",
      text: "Kendi algoritmalarınızı oluşturun, geçmiş veriler üzerinde backtest yapın ve canlı veriyle takip edin.",
      cta: "Matriks IQ'yu incele",
      // TODO: Matriks IQ ürün sayfası adresi netleşince güncellenecek
      href: "/urunler",
    },
  },
  {
    slug: "portfoy-yonetiminde-doviz-kurlarinin-rolu-ve-kur-riski-yonetimi",
    title: "Portföy Yönetiminde Döviz Kurlarının Rolü ve Kur Riski Yönetimi",
    summary:
      "Döviz kurları portföyünüzün kaderini nasıl belirliyor? Kur riskini fırsata çevirmenin yollarını, doğrudan ve dolaylı etkileri ile stratejik yönetim ipuçlarını keşfedin.",
    category: "arastirma-raporlari",
    date: "02.12.2026",
    image: `${IMG}/grafik-uygulama.jpg`,
  },
  {
    slug: "yatirimci-psikolojisi-ve-kararlari-davranissal-finansin-rolu",
    title: "Yatırımcı Psikolojisi ve Kararları: Davranışsal Finansın Rolü",
    summary:
      "Yatırımcı psikolojisi kararlarınızı nasıl etkiliyor? Davranışsal finansın temel tuzaklarını keşfedin ve daha rasyonel yatırımlar yapın.",
    category: "finansal-okuryazarlik",
    date: "02.12.2026",
    image: `${IMG}/qodi-arama.jpg`,
  },
  {
    slug: "matriks-ile-endeks-ve-hisse-analizi-nasil-yapilir",
    title: "Matriks ile Endeks ve Hisse Analizi Nasıl Yapılır?",
    summary:
      "Matriks platformunu kullanarak endeks ve hisse senedi analizini nasıl yaparsınız? Teknik ve temel analiz araçlarıyla bilinçli yatırım kararları almanın yollarını keşfedin.",
    category: "matriks-urunleri",
    date: "02.12.2026",
    image: `${IMG}/piyasa-ekranlari.jpg`,
  },
  {
    slug: "finansal-okuryazarlik-nedir-yatirimda-bilgi-ve-bilgi-yanliligi",
    title: "Finansal Okuryazarlık Nedir? Yatırımda Bilgi ve Bilgi Yanlılığı",
    summary:
      "Finansal okuryazarlık, bireylerin ekonomik ve finansal kararlarını bilinçli bir şekilde alabilmesi için gerekli bilgi, beceri ve güveni kapsayan kavramsal bir çerçevedir.",
    category: "finansal-okuryazarlik",
    date: "02.12.2026",
    image: `${IMG}/yatirimci-portre.jpg`,
  },
  {
    slug: "hisse-senedi-nedir-paydaslik-haklari",
    title: "Hisse Senedi Nedir? Paydaşlık Hakları (Temettü, Rüçhan, Oy Hakkı)",
    summary:
      "Hisse senedi, bir şirketin sermayesinin belirli bir bölümünü temsil eden ve sahibine o şirkete ortak olma hakkı sağlayan menkul kıymetlerdir.",
    category: "finansal-okuryazarlik",
    date: "02.12.2026",
    image: `${IMG}/qodi-arama-2.jpg`,
  },
  {
    slug: "karin-anatomisi-brut-kar-ebit-ve-net-kar",
    title: "Kârın Anatomisi: Brüt Kâr, EBIT ve Net Kâr Arasındaki Kritik Farklar",
    summary:
      "Finans dünyasında kâr, tek bir rakamdan ibaret değildir. Gelir tablosunun en üst satırından en alt satırına kadar kârın farklı katmanlarını inceliyoruz.",
    category: "arastirma-raporlari",
    date: "02.12.2026",
    image: `${IMG}/veri-akisi.jpg`,
  },
  {
    slug: "mum-grafik-nedir-nasil-okunmalidir",
    title: "Mum Grafik Nedir? Nasıl Okunmalıdır?",
    summary:
      "Grafik, bir finansal varlığın belirli bir zaman dilimindeki fiyat hareketlerinin görselleştirilmiş halidir. Her bar; açılış, kapanış, en yüksek ve en düşük fiyatı gösterir.",
    category: "rehber",
    date: "02.12.2026",
    image: `${IMG}/demo-hesap.jpg`,
  },
  // Popüler içerikler (Figma 6446:419); ızgaranın 2. sayfasında da yer alır
  {
    slug: "matriks-ile-canli-borsa-verisi-ve-analiz-rehberi",
    title: "Matriks ile Canlı Borsa Verisi ve Analiz Rehberi",
    summary:
      "Canlı borsa verisini Matriks platformlarında nasıl takip edeceğinizi ve analiz araçlarıyla nasıl yorumlayacağınızı adım adım anlatıyoruz.",
    category: "matriks-urunleri",
    date: "11.06.2026",
    image: `${IMG}/piyasa-ekranlari.jpg`,
  },
  {
    slug: "enflasyon-nedir-nedenleri-etkileri-ve-korunma-stratejileri",
    title: "Enflasyon Nedir? Nedenleri, Etkileri ve Korunma Stratejileri",
    summary:
      "Enflasyonun ne olduğunu, nedenlerini, birikimler üzerindeki etkilerini ve enflasyona karşı korunma stratejilerini inceliyoruz.",
    category: "finansal-okuryazarlik",
    date: "25.05.2026",
    image: `${IMG}/ekip-sunum.jpg`,
  },
  {
    slug: "borsa-nedir-temel-avantajlari-nelerdir",
    title: "Borsa Nedir? Temel Avantajları Nelerdir?",
    summary:
      "Borsanın nasıl işlediğini, yatırımcılara sunduğu temel avantajları ve borsaya başlamadan önce bilinmesi gerekenleri özetliyoruz.",
    category: "rehber",
    date: "29.04.2026",
    image: `${IMG}/qodi-arama.jpg`,
  },
  {
    slug: "dow-jones-nasdaq-ve-sp-500-nedir-farklari-nelerdir",
    title: "Dow Jones, Nasdaq ve S&P 500: Nedir, Farkları Nelerdir?",
    summary:
      "ABD borsalarının en çok takip edilen üç endeksi Dow Jones, Nasdaq ve S&P 500'ün nasıl hesaplandığını ve aralarındaki farkları inceliyoruz.",
    category: "arastirma-raporlari",
    date: "28.04.2026",
    image: `${IMG}/trader-siluet.jpg`,
  },
];

/** Öne çıkan yazı (Figma 6446:406) */
export const featuredSlug = "matriks-demo-hesap-ve-abonelik-secenekleri-rehberi";
/** Popüler içerikler sırası (Figma 6446:419) */
export const popularSlugs = [
  "matriks-ile-canli-borsa-verisi-ve-analiz-rehberi",
  "enflasyon-nedir-nedenleri-etkileri-ve-korunma-stratejileri",
  "borsa-nedir-temel-avantajlari-nelerdir",
  "dow-jones-nasdaq-ve-sp-500-nedir-farklari-nelerdir",
];

/** "02.12.2026" → "2026-12-02" (sıralama ve <time dateTime>) */
export const isoDate = (date: string) => date.split(".").reverse().join("-");
export const postYear = (p: BlogPost) => p.date.slice(-4);

export const blogPath = (slug: string) => `/egitim/blog/${slug}`;
export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
export const blogSlugs = () => blogPosts.map((p) => p.slug);

/** Yeniden eskiye; aynı gündekiler veri sırasıyla */
export const latestPosts = () =>
  blogPosts
    .map((p, i) => ({ p, i }))
    .sort((a, b) => isoDate(b.p.date).localeCompare(isoDate(a.p.date)) || a.i - b.i)
    .map(({ p }) => p);

export const popularPosts = () => popularSlugs.map((s) => getPost(s)).filter((p): p is BlogPost => !!p);

/** İlgili yazılar: önce aynı kategoriden, sonra en yeni yazılardan (açık yazı hariç) */
export const relatedPosts = (post: BlogPost, count = 3) => {
  const others = latestPosts().filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(
    0,
    count
  );
};
