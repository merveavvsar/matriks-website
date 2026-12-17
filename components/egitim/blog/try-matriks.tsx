import { cn } from "@/lib/utils";

const IMG = "/images/egitim/blog";

// Mağaza adresleri. TODO: Matriks Mobil IQ'nun gerçek App Store / Google Play adresleri (IQx sayfasındaki gibi yer tutucu)
const STORES = [
  { key: "app-store", href: "#app-store", logo: `${IMG}/app-store.svg`, eyebrow: "İndirin", label: "App Store" },
  { key: "google-play", href: "#google-play", logo: `${IMG}/google-play.svg`, eyebrow: "Şimdi edinin", label: "Google Play" },
];

/** Telefonun yanındaki rozet (Figma "Canlı veri rozeti" 6655:2505 / "Grafik rozeti" 6655:2508): koyu zemin, 1px
 *  Secondary Border, hap; 12px sol / 16px sağ / 10px dikey boşluk, ikon ve 8px yanında 13/18 Medium yazı */
function FloatingBadge({ icon, label, className }: { icon: React.ReactNode; label: string; className?: string }) {
  return (
    <span
      className={cn(
        "absolute flex items-center gap-2 rounded-full border border-secondary-border bg-background py-2.5 pr-4 pl-3 text-[13px] leading-[18px] font-medium tracking-[-0.13px] whitespace-nowrap text-foreground",
        className
      )}
    >
      {icon}
      {label}
    </span>
  );
}

/**
 * "Matriks'i deneyin" bölümü (Figma "Section: Matriks'i deneyin" 6655:2426): koyu tema, tam genişlik, masaüstünde
 * 400px. Solda (Figma'da sayfa kenarından 200px; 1520px alan) dikeyde ortalı metin: yeşil nokta + "MATRİKS'İ DENEYİN"
 * (13/16 Geist Mono, ikincil), 16px altında başlık (46/54 SemiBold), 16px altında açıklama (15/23, ikincil), 24px altında
 * mağaza rozetleri (beyaz, 14px köşe, 24px logo, 13/18 + 16/25 SemiBold siyah yazı; aralarında 12px). Sağda telefon
 * görseli, arkasında mavi ışıma ve 4 halka (1px Primary Border, %60), önünde 2 rozet; telefon bölümün altından taşar
 * (kırpılır). Görsel grubu sayfa ortasının 611px sağında ortalı (Figma); 1280px altında gizlenir (metinle çakışmasın)
 */
export function TryMatriksSection() {
  return (
    <section
      aria-labelledby="matriksi-deneyin"
      data-theme="default"
      className="relative overflow-hidden bg-background py-20 text-foreground lg:flex lg:h-[400px] lg:items-center lg:py-0"
    >
      {/* Görsel grubu: (0, 0) noktası halkaların merkezi; konumlar Figma'dan bu merkeze göre */}
      <div
        aria-hidden="true"
        className="absolute top-[238px] left-[min(calc(50%+611px),calc(100%-280px))] size-0 max-xl:hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${IMG}/isima.svg`} alt="" className="absolute -top-[751px] -left-[751px] size-[1502px] max-w-none" />
        {[420, 470, 533, 607].map((s) => (
          <span
            key={s}
            style={{ width: s, height: s, top: -s / 2, left: -s / 2 }}
            className="absolute rounded-full border border-primary-border opacity-60"
          />
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${IMG}/iphone-mobil-iq.png`}
          alt=""
          className="absolute -top-[207px] -left-[129px] h-[540px] w-[259px] max-w-none object-cover"
        />
        <FloatingBadge
          className="-top-[103px] -left-[229px]"
          // eslint-disable-next-line @next/next/no-img-element
          icon={<img src={`${IMG}/canli-nokta.svg`} alt="" className="size-2" />}
          label="BIST, VİOP ve kripto canlı"
        />
        <FloatingBadge
          className="top-2 left-20"
          icon={
            <span className="grid size-4 place-items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/bar-view.svg`} alt="" className="h-[12.9px] w-[10.4px]" />
            </span>
          }
          label="80+ teknik indikatör"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[calc(1520px+2*var(--container-padding))] px-(--container-padding)">
        <div className="flex max-w-[638px] flex-col gap-6">
          <div className="flex flex-col gap-4">
            <p className="flex items-center gap-2 font-mono text-[13px] leading-4 text-foreground-secondary">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/canli-nokta.svg`} alt="" className="size-2" />
              MATRİKS’İ DENEYİN
            </p>
            <h2
              id="matriksi-deneyin"
              className="text-[34px] leading-[42px] font-semibold tracking-[-1px] text-foreground sm:text-[46px] sm:leading-[54px]"
            >
              Piyasalar artık cebinizde
            </h2>
            <p className="text-[15px] leading-[23px] tracking-[-0.15px] text-foreground-secondary">
              Matriks Mobil IQ ile canlı veriler, gelişmiş grafikler ve anlık haber akışı her an yanınızda. Ücretsiz
              indirin, dakikalar içinde başlayın.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {STORES.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  className="flex items-center gap-2.5 rounded-[14px] bg-white py-2.5 pr-5 pl-4 text-black transition-opacity hover:opacity-85"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.logo} alt="" width={24} height={24} className="size-6" />
                  <span className="flex flex-col whitespace-nowrap">
                    <span className="text-[13px] leading-[18px] tracking-[-0.13px]">{s.eyebrow}</span>
                    <span className="text-base leading-[25px] font-semibold tracking-[-0.16px]">{s.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
