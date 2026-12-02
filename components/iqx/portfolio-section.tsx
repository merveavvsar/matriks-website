import { Marquee } from "@/components/ui/cinematic-logo-cloud-utils/marquee";
import { cn } from "@/lib/utils";

const IMG = "/images/iqx/features";
const BROKERS = "/images/iqx/brokers";

/** Telefonun arkasındaki aracı kurum logosu (Figma'dan, 300 × 300; köşeler burada yuvarlanır) */
export type Broker = { name: string; logo: string };

// Figma'daki sıra (5464:45789). Figma'da 4. ve 5. logo aynı görsel (5. telefonun arkasında kalıyordu); logolar artık
// kaydığı için tekrar eden görsel bir kez gösteriliyor. TODO: adı bilinmeyen logoların alt metni boş
export const DEFAULT_BROKERS: Broker[] = [
  { name: "İş Yatırım", logo: `${BROKERS}/is-yatirim.png` },
  { name: "NCM Investment", logo: `${BROKERS}/ncm.png` },
  { name: "Marbaş Menkul", logo: `${BROKERS}/marbas.png` },
  { name: "", logo: `${BROKERS}/kurum-g.png` },
  { name: "Neo Menkul", logo: `${BROKERS}/neo-menkul.png` },
  { name: "Aktif Yatırım", logo: `${BROKERS}/aktif-yatirim.png` },
  { name: "", logo: `${BROKERS}/kurum-kopru.png` },
  { name: "Oyak Yatırım", logo: `${BROKERS}/oyak-yatirim.png` },
  { name: "", logo: `${BROKERS}/kurum-son.png` },
];

// Portföy (Figma "Section: Portföy" 5382:32943): koyu tema, üstte ve altta 187px. 1232px'lik alanda solda başlık
// (46/54 SemiBold, 586px; "\n" masaüstünde satır sonu), sağda dikey ortalı açıklama (15/20 Medium, ikincil; "\n" satır
// sonu); 80px altında tam genişlikte kart (480px, 24px köşe, Background Secondary). Kartın içinde aracı kurum logoları
// (100px, 27px köşe, aralarında 48px) dikey ortanın 32px altında yatay bir sıra halinde telefonun arkasından sonsuz kayar
// (kullanıcı isteği; üzerine gelince durur); önde portföy ekranı açık telefon (kartın altından taşar, kırpılır)
export function PortfolioSection({
  id,
  title,
  description,
  brokers = DEFAULT_BROKERS,
  screen = `${IMG}/screen-portfoy.jpg`,
  className,
}: {
  id?: string;
  title: string;
  description: string;
  brokers?: Broker[];
  /** Telefon ekranının görünen kısmı (271 × 402) */
  screen?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("bg-background px-(--container-padding) py-24 text-foreground lg:py-[187px]", className)}
    >
      <div className="mx-auto flex w-full max-w-[1232px] flex-col gap-10 lg:gap-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-[586px] text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] md:text-[46px] md:leading-[54px] md:tracking-[-1px] lg:whitespace-pre-line">
            {title}
          </h2>
          <p className="max-w-[384px] text-[15px] leading-5 font-medium tracking-[-0.15px] text-foreground-secondary lg:max-w-none lg:whitespace-pre-line">
            {description}
          </p>
        </div>

        <div className="relative h-[480px] w-full overflow-hidden rounded-[24px] bg-background-secondary">
          {/* Aracı kurum logoları: kartın kenarlarına kadar sonsuz kayar (kenar maskesi yok, kart kırpar); üstte ve altta
              24px pay gölgeler kesilmesin diye */}
          <Marquee
            speed={35}
            gap={48}
            className="absolute inset-x-0 top-[198px] py-6 [mask-image:none]"
          >
            {brokers.map((b, i) => (
              <span
                key={i}
                className="block size-[100px] shrink-0 overflow-hidden rounded-[27px] border-[0.33px] border-primary-border shadow-[0_10px_15px_-3px_rgb(0_0_0/0.1),0_4px_6px_-2px_rgb(0_0_0/0.05)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={b.logo}
                  alt={b.name}
                  width={300}
                  height={300}
                  loading="lazy"
                  className="block size-full select-none"
                />
              </span>
            ))}
          </Marquee>

          {/* Telefon: Figma'daki gibi kartın ortasında (çerçevenin ortası kart ortasının ~5px solunda) */}
          <div className="absolute top-[33px] left-[calc(50%-236px)] h-[670px] w-[565px] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${IMG}/phone-shadow.png`}
              alt=""
              width={2060}
              height={1546}
              loading="lazy"
              className="pointer-events-none absolute top-[-43px] left-[-268.3px] h-[755px] w-[1008.6px] max-w-none opacity-20 select-none"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${IMG}/phone-frame.png`}
              alt=""
              width={600}
              height={1238}
              loading="lazy"
              className="pointer-events-none absolute top-[34.2px] left-[84.2px] h-[604.6px] w-[293.8px] max-w-none select-none"
            />
            <div className="absolute top-[44.9px] left-[95px] h-[582.1px] w-[271.2px] overflow-hidden rounded-[38px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={screen}
                alt="IQx portföy ekranı: toplam varlıklar, pozisyon dağılımı ve hisseler"
                width={812}
                height={1207}
                loading="lazy"
                className="block w-full max-w-none select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
