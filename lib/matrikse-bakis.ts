// Matriks'e bakış sayfasının içeriği (/kurumsal/matrikse-bakis; navbar → Bize Ulaşın → Kurumsal → Matriks'e bakış).
// Metinler mevcut matriksdata.com "Hakkımızda → Kurumsal → Matriks'e Bakış" sayfasından olduğu gibi alındı (2026-12-04);
// sayfada yalnızca oradaki içerik var. Figma tasarımı henüz yok; düzen mevcut sayfaların kalıplarıyla kuruldu

export type OverviewService = {
  title: string;
  description: string;
  /** Kartın bilgi paneli (bileşende eşlenir) */
  kind: "data" | "platforms" | "corporate" | "algo" | "ai" | "services";
};

export const overviewIntro = {
  title: "Kısaca Matriks",
  paragraphs: [
    "2003 yılında veri dağıtım odağıyla sektöre bir yazılım ofisi olarak giriş yapan Matriks, yıllar içerisinde bütünleşik deneyimi, profesyonel yönetim anlayışı ve yenilikçi teknoloji geliştirme kabiliyetleri ile uçtan uca hizmet veren bir fintech şirketine dönüşmüştür. Hızlı bir süreç içerisinde finansal veri analizi ve işlem platformları alanında yurtdışı rekabete rağmen yerel market liderliğine ulaşan Matriks, inovatif çözümleri ve iş ortağı olarak gördüğü sermaye piyasaları paydaşları ve yatırımcıları önceleyen yaklaşımı ile konumunu günümüzde de güçlendirerek taşımaktadır.",
    "Matriks’in ana faaliyet alanı Türkiye ve dünya finans piyasalarında oluşan verilerin ve bu piyasalarla ilgili haber ve yorumların müşterilerine analiz imkânıyla birlikte anlık olarak sunulması ve bu piyasalara yönelik işlem platformları, emir ve risk yönetim sistemleri başta olmak üzere teknolojik çözümlerin geliştirilmesi ve bunlara ilişkin hizmetlerin sağlanmasıdır. Matriks, Borsa İstanbul, CME Group, Deutsche Boerse, ICE, NYSE, Nasdaq, InteractiveData, Dow Jones, S&P, FTSE ve haber ajansları gibi birçok borsa ve iş ortağı ile birlikte çalışarak, geniş ve güvenilir veri ve bilgi içeriğini sürekli arttırmaktadır.",
  ],
};

// Kartların arkasındaki ışığın şekli ve rengi (components/kurumsal/firsts-light.tsx) her ilkin konusuna göre
export type OverviewFirst = {
  text: string;
  motif: "mobile" | "algo" | "market" | "infra" | "flight";
};

export const overviewFirsts: OverviewFirst[] = [
  { text: "Türkiye’de geliştirilen ilk mobil finansal veri izleme ve işlem platformu", motif: "mobile" },
  { text: "Türkiye’de algoritmik işlem olanağı sunan ilk uygulama", motif: "algo" },
  { text: "BIST için ilk yerli piyasa yapıcılık ürünü", motif: "market" },
  { text: "Vadeli işlem borsasında işlem yapılabilmesi için elektronik işlem altyapısı", motif: "infra" },
  {
    text: "Uluslararası uçuşları içeren multi airline dünya çapında ilk mobil biletleme ve asistan uygulaması",
    motif: "flight",
  },
];

// Beş ürün segmenti (hizmet kartları): başlık ve metinler "Kısaca Matriks" içerik dokümanından (Word, 2026-12-14);
// kart tasarımı aynı kaldı. Algoritmik işlem ve yapay zekâ tek segment (kod paneli); kurumsal servisler için bildirim
// paneli eklendi
export const overviewServicesHeading = {
  title: "Veriden işleme, tek bir ekosistem",
  description: "Bugün Matriks’in faaliyetleri beş ana ürün segmentinde toplandı.",
};

export const overviewServices: OverviewService[] = [
  {
    title: "Veri ve içerik dağıtımı",
    description: "Türkiye ve dünya piyasalarının verisi, haberi ve yorumu; anlık ve tek ekranda.",
    kind: "data",
  },
  {
    title: "Bireysel işlem ve analiz platformları",
    description: "Masaüstü, web ve mobilde analiz edin, karar verin, işlem yapın.",
    kind: "platforms",
  },
  {
    title: "Algoritmik işlem ve yapay zekâ",
    description: "Mikrosaniye seviyesinde HFT altyapısı ve yapay zekâ destekli ürünler.",
    kind: "algo",
  },
  {
    title: "Kurumsal emir, risk ve takas çözümleri",
    description: "Aracı kurum ve bankalar için OMS, FIX Gateway ve portföy risk yönetimi.",
    kind: "corporate",
  },
  {
    title: "Kurumsal servisler, içerik ve bildirim yönetimi",
    description: "Kurumların kendi kanallarına içerik, servis ve anlık bildirim altyapısı.",
    kind: "services",
  },
];

// --- Aşağıdaki bölümler "Kısaca Matriks" içerik dokümanıyla eklendi (Word, 2026-12-14) ---

export type OverviewStrength = { title: string; text: string };

export const overviewStrengths = {
  title: "Bizi farklı kılanlar",
  items: [
    {
      title: "Kendi teknolojimiz",
      text: "Ürünlerimizi İTÜ ARI Teknokent’teki Ar-Ge ekibimizle uçtan uca kendimiz geliştiriyoruz.",
    },
    {
      title: "Yerel pazar lideri",
      text: "Finansal veri analizi ve işlem platformlarında global rakiplerimize rağmen Türkiye pazarının lideriyiz.",
    },
    {
      title: "İş ortağı yaklaşımı",
      text: "Sermaye piyasası paydaşlarını ve yatırımcıları müşteri değil, iş ortağı olarak görüyoruz.",
    },
  ] satisfies OverviewStrength[],
};

// Çalıştığımız borsalar (ana sayfadaki gibi kayan şerit). Logolar henüz yok (projede yalnızca Borsa İstanbul var);
// şimdilik adlarla. "Güvenilir veri ortakları" etiketi kullanıcı revizesiyle kaldırıldı (2026-12-14)
export const overviewPartners = {
  title: "Dünyanın önde gelen borsalarıyla çalışıyoruz",
  names: [
    "Borsa İstanbul",
    "CME Group",
    "Deutsche Börse",
    "ICE",
    "NYSE",
    "Nasdaq",
    "Interactive Data",
    "Dow Jones",
    "S&P",
    "FTSE",
    "Haber ajansları",
  ],
};

export type OverviewCta = { eyebrow: string; title: string; text: string; label: string; href: string };

// Bireysel ürünlerin ayrı sayfası yok; şimdilik ana sayfadaki Ürünlerimiz bölümü
export const overviewClosing = {
  title: "Yatırımcı ya da kurum; piyasaya Matriks ile bağlanın",
  items: [
    {
      eyebrow: "Bireysel",
      title: "Yatırımcılar için",
      text: "Piyasayı anlık takip edin, analiz edin; işleminizi masaüstü, web ya da mobilden yapın.",
      label: "Bireysel ürünleri keşfedin",
      href: "/#urunlerimiz",
    },
    {
      eyebrow: "Kurumsal",
      title: "Kurumlar için",
      text: "Aracı kurum ve bankalar için emir, risk ve takas altyapısını birlikte kuralım.",
      label: "İletişime geçin",
      href: "/kurumsal/iletisim",
    },
  ] satisfies OverviewCta[],
};
