// Matriks'e bakış sayfasının içeriği (/kurumsal/matrikse-bakis; navbar → Bize Ulaşın → Kurumsal → Matriks'e bakış).
// Metinler mevcut matriksdata.com "Hakkımızda → Kurumsal → Matriks'e Bakış" sayfasından olduğu gibi alındı (2026-12-04);
// sayfada yalnızca oradaki içerik var. Figma tasarımı henüz yok; düzen mevcut sayfaların kalıplarıyla kuruldu

export type OverviewService = {
  title: string;
  description: string;
  /** Kartın bilgi paneli (bileşende eşlenir) */
  kind: "data" | "platforms" | "corporate" | "algo" | "ai";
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

// Hizmetler: başlıklar ve açıklamalar Figma yorumlarından (Öykü, 2026-12-07)
export const overviewServices: OverviewService[] = [
  {
    title: "Veri ve İçerik Servisleri",
    description: "Anlık piyasa verisi, haberler ve ekonomik takvim, API ya da XML ile doğrudan kendi sistemlerinizde.",
    kind: "data",
  },
  {
    title: "Bireysel Ürünler",
    description: "Masaüstü, web ve mobilde bireysel ve profesyonel yatırımcılar için analiz ve işlem platformları.",
    kind: "platforms",
  },
  {
    title: "Kurumsal Çözümler",
    description: "Emir yönetimi, risk, teminat ve takas için aracı kurumlara özel, uçtan uca bir altyapı.",
    kind: "corporate",
  },
  {
    title: "Algoritmik İşlem",
    description: "Stratejinizi kodlayın ya da hazır bir şablonla başlayın; gerisini algoritma halletsin.",
    kind: "algo",
  },
  {
    title: "Yapay Zeka",
    description: "Merak ettiğinizi sorun; yapay zeka veriyi tarasın, yorumlasın ve size özetlesin.",
    kind: "ai",
  },
];
