import { FileDown } from "lucide-react";

// Blok metninin altındaki eylem butonları (eski sitedeki HFT "Genel Bakış" bölümündeki gibi; kullanıcı isteği,
// 2026-12-07): solda "Demo talep edin" (iletişim formuna), sağda "Ürün Broşürü (PDF)" bağlantısı. Kullanıcı isteğiyle
// dil seçeneği (TR / EN) kaldırıldı: broşür tek bağlantı, Türkçe PDF. Ana buton üst bölümdeki (ServiceHero) butonla aynı
// stilde, broşür çerçeveli ikincil buton.

export function DemoBrochureActions({
  demoHref = "#iletisim",
  brochureHref,
}: {
  demoHref?: string;
  /** Verilmezse yalnızca demo butonu gösterilir (ör. HFT Hibrit Genel Bakış) */
  brochureHref?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={demoHref}
        className="inline-flex h-11 items-center rounded-full bg-primary px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-(--color-white) transition-opacity hover:opacity-85"
      >
        Demo talep edin
      </a>
      {brochureHref && (
        <a
          href={brochureHref}
          target="_blank"
          rel="noopener"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-primary-border px-4 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground transition-colors hover:bg-background-muted"
        >
          <FileDown
            aria-hidden="true"
            className="size-4 text-foreground-secondary"
          />
          Ürün Broşürü (PDF)
        </a>
      )}
    </div>
  );
}
