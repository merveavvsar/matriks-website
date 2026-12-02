import { cn } from "@/lib/utils";

// Sembol detay sayfasının yerleşim sınıfları. Sunucu bileşeni (sayfa) ve istemci bileşeni (StockSections) ikisi de
// kullandığı için ayrı, "use client" olmayan bir dosyada: istemci dosyasından dışa aktarılan sabitler sunucu tarafında
// metin olarak değil, istemci referansı olarak gelir.

/** Sembol detay sayfasının alanı (Figma "Container", 5279:9608): ortalı 1232px, üstte 32px, altta 120px. İçinde sırayla
 *  kırıntı menü, 32px altında sekmeler (sadece hisselerde) ve 32px altında içerik ızgarası */
export const detailContainerClass =
  "mx-auto w-full max-w-[calc(1232px+2*var(--container-padding))] px-(--container-padding) pt-[calc(var(--nav-height)+32px)] pb-[120px]";
/** İçerik ızgarası: ana kolon (804px) + isteğe bağlı sağ kolon (380px), aralarında 48px (Figma 5279:9599) */
export const detailGridClass = "mt-8 grid grid-cols-1 items-start gap-12";
/** Ana kolon + sağ kolon (Şirket kartı) */
export const detailColumnsClass = "lg:grid-cols-[minmax(0,1fr)_380px]";
/** Bölüm başlığı (Figma: 20/26 Inter SemiBold, -1px) */
export const detailHeadingClass = "text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground";

/** Hap sekme (Figma "Buttons", 5802:6700): 35px hap, yanlarda 22px, 14/19 Inter Medium; seçili olan soluk zeminli
 *  (Background Muted) ve ana renkte, diğerleri 1px çerçeveli (Primary Border) ve sönük yazı (Text Dimmed). Sembol
 *  detayının bölüm sekmeleri ve liste tablolarının sekmeleri */
export const pillTabClass = (active: boolean) =>
  cn(
    "flex h-[35px] shrink-0 cursor-pointer items-center rounded-full border px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap transition-colors",
    // Seçili sekme zemine göre (--pill-active-*): açık zeminde soluk dolgu, soluk zeminde (mutedSurfaceClass) beyaz ve
    // çerçeveli (Figma 5907:22694)
    active
      ? "border-[var(--pill-active-border,transparent)] bg-[var(--pill-active-bg,var(--background-muted))] text-foreground"
      : "border-primary-border text-foreground-dimmed hover:text-foreground"
  );

// Veri tabloları (Figma "Tabs + Table" 5907:23374; sitedeki tüm tablolar: Piyasalar liste sayfaları, fonlar, sektörler,
// sembol detayı finansal tablolar, haber tabloları). 14/19; her hücrede 6px yan boşluk (Figma 5907:26522; kenarlarda da
// 6px, hücreler arası 12px). Başlık satırı: altta 1px çizgi, 12px dikey boşluk (44px), SemiBold,
// soluk renk; sayfa kaydırılınca navbar'ın hemen altında yapışık kalır (kullanıcı isteği; --nav-offset, navbar gizlenip
// açıldıkça kayar). Çizgiler yapışkan hücreyle birlikte kaysın diye tablo border-separate ve çizgiler hücrelerde (satır
// çizgisi: satırın hücrelerinde border-b). Not: yapışma için tabloyu saran kutuda overflow olmamalı (tablolar lg+'da
// overflow-x-visible); yapışma da yalnızca lg+'da (dar ekranda kaydırma kutusu içinde boşluk açıyordu). Satırlar: altta 1px çizgi, sıra sıra Primary / Secondary zemin (Figma 5907:23374 son hâli)
// Tablo zemini --table-bg (varsayılan Background Primary; soluk zeminli sayfada Background Muted): başlık ve tek satırlar bu
// renkte, çift satırlar Background Secondary (Figma 5912:27757 / 5907:24025)
export const dataTableClass =
  "w-full border-separate border-spacing-0 text-sm leading-[19px] tracking-[-0.14px] [&_th]:px-1.5 [&_td]:px-1.5";
export const dataHeadRowClass = cn(
  "text-foreground-muted lg:[&>th]:sticky lg:[&>th]:top-(--nav-offset) [&>th]:z-10 [&>th]:bg-[var(--table-bg,var(--background-primary))] [&>th]:py-3 [&>th]:font-semibold",
  "[&>th]:border-b [&>th]:border-secondary-border",
  "[&>th]:transition-[top] [&>th]:duration-300 [&>th]:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:[&>th]:transition-none"
);
/** Yatay kaydırma kutusu: dar ekranda tablo kayar; lg+'da overflow yok ki başlık sayfaya yapışabilsin */
export const dataScrollClass = "overflow-x-auto lg:overflow-x-visible";
export const dataRowClass =
  "bg-[var(--table-bg,var(--background-primary))] even:bg-[var(--table-alt-bg,var(--background-secondary))] [&>*]:border-b [&>*]:border-secondary-border";

/** Piyasalar sayfalarının zemini (kullanıcı isteği: Background Secondary; Figma 5892:9939 … Background Muted): tam genişlik;
 *  üstündeki kartlar beyaz (bg-background), tabloda başlık ve tek satırlar zeminle aynı (--table-bg), çift satırlar beyaz
 *  (--table-alt-bg); hap sekmelerde seçili olan beyaz + çerçeveli. Segment kontrolleri her yerde soluk kap + beyaz
 *  seçili (Figma 5894:19820 son hâli) */
export const mutedSurfaceClass =
  "bg-background-secondary [--pill-active-bg:var(--background-primary)] [--pill-active-border:var(--primary-border)] [--table-alt-bg:var(--background-primary)] [--table-bg:var(--background-secondary)]";

/** Soluk zemin üstündeki beyaz kart: zemin beyaz, içindeki segment / tablo / sekme renkleri açık zemin varsayılanına döner */
export const cardSurfaceClass =
  "bg-background [--pill-active-bg:var(--background-muted)] [--pill-active-border:transparent] [--table-alt-bg:var(--background-secondary)] [--table-bg:var(--background-primary)]";
