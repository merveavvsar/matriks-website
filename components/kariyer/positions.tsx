import { ArrowUpRight } from "lucide-react";
import { LinkedIn } from "@/components/layout/social-icons";
import type { CareerChannel, CareerPosition } from "@/lib/kariyer";

// Açık pozisyonlar sayfasının bölümleri. Bilinçli olarak sade: hareket yok (yalnızca sekme geçişi, ortak düzende),
// hover'da yalnızca çerçeve rengi değişir. Kart dili Yatırımcı ilişkileri belge satırlarıyla aynı
// (components/yatirimci/ir-docs.tsx): 1px çerçeve, 16px köşe, soluk dairede ikon, sağda arrow-up-right

const CARD =
  "group flex h-full rounded-[16px] border border-secondary-border p-5 transition-colors hover:border-primary-border md:p-6";
const ICON_WRAP = "grid size-10 shrink-0 place-items-center rounded-full bg-background-muted text-foreground-secondary";

const ICON = "/images/kariyer";

// Figma ikon setinden dışa aktarılan çizgi ikon; maske olarak yazı rengiyle boyanır
function MaskIcon({ src, className }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`bg-current mask-contain mask-center mask-no-repeat ${className ?? ""}`}
      style={{ maskImage: `url(${src})` }}
    />
  );
}

/**
 * Boş durum: ikon, başlık ve metin (ortalı). Açık pozisyon yokken listenin yerinde (Figma: Kariyer/Boş durum). İkon
 * sistemdeki "empty state icons / search" (açık tema), 56px; görselin kendi renkleri var, boyanmaz
 */
export function PositionsEmpty({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-[24px] bg-background-muted px-6 py-12 text-center md:py-16">
      {/* eslint-disable-next-line @next/next/no-img-element -- küçük, sabit SVG; optimizasyona gerek yok */}
      <img src={`${ICON}/bos-durum-arama.svg`} alt="" width={56} height={56} className="size-14" />
      <h2 className="text-[24px] leading-[30px] font-semibold tracking-[-0.5px] md:text-[30px] md:leading-[38px]">
        {title}
      </h2>
      <p className="max-w-[560px] text-[15px] leading-6 font-medium tracking-[-0.15px] text-foreground-secondary md:text-base md:leading-[26px]">
        {description}
      </p>
    </div>
  );
}

/**
 * İlan listesi (ilan olduğunda): satır başına bir pozisyon. Başlık (17/22 SemiBold), altında ekip · çalışma şekli ·
 * konum (13/16 Geist Mono, soluk), sağda tarih ve ok. Başvuru ilanın yayımlandığı sayfada (yeni sekme); detay sayfası yok
 */
export function PositionList({ items }: { items: CareerPosition[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((p) => (
        <li key={p.href}>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.title} (ilan yeni sekmede açılır)`}
            className={`${CARD} items-center gap-4`}
          >
            <span className="flex min-w-0 flex-1 flex-col gap-1.5">
              <span className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">{p.title}</span>
              <span className="font-mono text-[13px] leading-4 text-foreground-muted">
                {[p.team, p.workMode, p.location].join(" · ")}
              </span>
            </span>
            <span className="hidden font-mono text-[13px] leading-4 text-foreground-muted tabular-nums sm:block">{p.date}</span>
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-5 shrink-0 text-foreground-muted transition-colors group-hover:text-foreground"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Figma: mail-01, Social Icons / LinkedIn, buildings-linear (Kariyer.net için marka ikonu ve sistemde çanta ikonu yok)
const CHANNEL_ICON = {
  mail: <MaskIcon src={`${ICON}/eposta.svg`} className="size-[18px]" />,
  linkedin: <LinkedIn className="size-4" />,
  kariyernet: <MaskIcon src={`${ICON}/kariyernet.svg`} className="size-[18px]" />,
} as const;

/**
 * Başvuru ve ilan takibi kanalları: üç kart (masaüstünde yan yana). Kart: ikon, başlık (17/22 SemiBold), metin (14/22,
 * ikincil), altta bağlantı etiketi (13/16 Geist Mono) ve ok. E-posta aynı sekmede (mailto), diğerleri yeni sekmede
 */
export function CareerChannels({ title, items }: { title: string; items: CareerChannel[] }) {
  return (
    <section aria-labelledby="kariyer-kanallar">
      <h2 id="kariyer-kanallar" className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">
        {title}
      </h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-3">
        {items.map((c) => {
          const external = c.kind !== "mail";
          return (
            <li key={c.kind}>
              <a
                href={c.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={`${c.title}: ${c.label}${external ? " (yeni sekmede açılır)" : ""}`}
                className={`${CARD} flex-col gap-4`}
              >
                <span className={ICON_WRAP}>{CHANNEL_ICON[c.kind]}</span>
                <span className="flex flex-1 flex-col gap-2">
                  <span className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground">{c.title}</span>
                  <span className="text-sm leading-[22px] tracking-[-0.14px] text-foreground-secondary">{c.description}</span>
                </span>
                <span className="flex items-center justify-between gap-3 border-t border-secondary-border pt-4">
                  <span className="truncate font-mono text-[13px] leading-4 text-foreground-muted">{c.label}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-5 shrink-0 text-foreground-muted transition-colors group-hover:text-foreground"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** KVKK notu (13/18, soluk) ve bağlantı */
export function CandidatePrivacy({ text, linkLabel, href }: { text: string; linkLabel: string; href: string }) {
  return (
    <p className="text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-muted">
      {text} Ayrıntılar için{" "}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-foreground-secondary underline underline-offset-2 hover:text-foreground"
      >
        {linkLabel}
      </a>{" "}
      sayfamızı inceleyebilirsin.
    </p>
  );
}
