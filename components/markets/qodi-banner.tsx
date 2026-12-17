import { cn } from "@/lib/utils";

/** TODO: Qodi ürün sayfası / uygulama linki belli olunca güncellenecek. */
const QODI_HREF = "#qodi";

/** Figma'daki "Qodi’yi dene" metin gradyanı (AI token'ları). */
const LINK_GRADIENT =
  "linear-gradient(269.7deg, var(--color-ai-sky) 0%, var(--color-ai-royal) 33.5%, var(--color-ai-violet) 70%, var(--color-ai-purple) 98.3%)";

function QodiSpark() {
  return (
    <svg aria-hidden="true" width={16} height={26} viewBox="0 0 16 26" fill="none" className="shrink-0">
      <path
        d="M15.7904 12.7903C11.6106 12.7903 8.20955 8.87529 8.20955 3.20902C8.20955 3.09462 8.11611 3 8 3C7.88389 3 7.79045 3.09321 7.79045 3.20902C7.79045 8.87529 4.38938 12.7903 0.209555 12.7903C0.0948645 12.7903 0 12.8835 0 12.9993C0 13.1151 0.0934486 13.2083 0.209555 13.2083C4.38938 13.2083 7.79045 17.1233 7.79045 22.791C7.79045 22.9054 7.88389 23 8 23C8.11611 23 8.20955 22.9068 8.20955 22.791C8.20955 17.1247 11.6106 13.2083 15.7904 13.2083C15.9051 13.2083 16 13.1151 16 12.9993C16 12.8835 15.9066 12.7903 15.7904 12.7903Z"
        fill="url(#qodi-spark-gradient)"
      />
      <defs>
        <linearGradient id="qodi-spark-gradient" x1="11.1" y1="15.98" x2="5.31" y2="10.38" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-ai-blue)" />
          <stop offset="1" stopColor="var(--color-ai-purple)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function GradientChevron() {
  return (
    <svg aria-hidden="true" width={20} height={20} viewBox="0 0 20 20" fill="none" className="shrink-0">
      <path
        d="M7.917 5.833 12.083 10l-4.166 4.167"
        stroke="url(#qodi-chevron-gradient)"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="qodi-chevron-gradient" x1="-38" y1="10" x2="15.01" y2="9.9" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-ai-purple)" />
          <stop offset="0.288" stopColor="var(--color-ai-violet)" />
          <stop offset="0.659" stopColor="var(--color-ai-royal)" />
          <stop offset="1" stopColor="var(--color-ai-sky)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Piyasa liste sayfalarında başlığın altındaki Qodi bannerı (Figma 5973:46381).
 * Çerçeve yok; Figma "Shadow Hard/Extra small" gölgesi (#0A090B → grey-1100 token).
 * Arka plan: kullanıcının Figma'ya eklediği piksel görsel (Figma "Qodi banner" 5973:46302, 2026-12-09; sağdaki Qodi
 * logosu görselin içinde): public/images/qodi/qodi-banner-pixel.png (4096 × 293), Figma'daki kırpımla (soldan %5 taşar)
 */
export function QodiBanner({ topic, className }: { topic: string; className?: string }) {
  return (
    <aside
      aria-label="Qodi"
      className={cn(
        "relative flex items-start gap-3 overflow-hidden rounded-[20px] bg-background py-5 pr-28 pl-6 md:pr-6",
        "shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-grey-1100)_5%,transparent),0_2px_2px_-1px_color-mix(in_srgb,var(--color-grey-1100)_4%,transparent),0_2px_12px_-1px_color-mix(in_srgb,var(--color-grey-1100)_10%,transparent)]",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/qodi/qodi-banner-pixel.png"
        alt=""
        width={4096}
        height={293}
        className="pointer-events-none absolute top-[-0.16%] left-[-5.02%] h-[101.95%] w-[105.27%] max-w-none object-cover object-right"
      />
      <span className="relative">
        <QodiSpark />
      </span>
      <div className="relative flex min-w-0 flex-col gap-1.5">
        {/* TODO: Figma'da başlık ve açıklama lorem ipsum; metinler netleşince güncellenecek. */}
        <p className="text-base leading-[21px] font-medium tracking-[-0.16px] text-foreground">
          Qodi ile daha fazlasını gör
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-[13px] leading-[18px] text-foreground-muted">
            {topic} hakkındaki sorularınızı Qodi’ye sorun.
          </p>
          <a
            href={QODI_HREF}
            className="group inline-flex items-center text-sm leading-[19px] font-semibold tracking-[-0.14px]"
          >
            <span
              className="bg-clip-text text-transparent group-hover:underline"
              style={{ backgroundImage: LINK_GRADIENT }}
            >
              Qodi’yi dene
            </span>
            <GradientChevron />
          </a>
        </div>
      </div>
    </aside>
  );
}
