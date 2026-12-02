import { FooterWordmark } from "@/components/layout/footer-wordmark";
import { Logo } from "@/components/layout/logo";
import { socialIcons } from "@/components/layout/social-icons";
import { bistDisclaimer, footerColumns, socialLinks } from "@/lib/footer";
import { cn } from "@/lib/utils";

const CONTAINER = "mx-auto w-full max-w-[calc(1232px+2*var(--container-padding))] px-(--container-padding)";
// Sütun ve grup etiketleri: 12/14 Geist Mono, ikincil renk (Text Secondary; Figma 2026-11-17 güncellemesi)
const labelClass = "font-mono text-xs leading-[14px] text-foreground-secondary";

// Footer (Figma "Footer" 5686:79491): koyu ikincil zemin (Background Secondary), 1232px'lik alan, üstte 100px.
// Solda 305px'lik sütun: logo (108 × 18), 16px altında telif (12/16, soluk), 40px altında sosyal medya ikonları (16px,
// 24px'lik alanlarda, aralarında 12px, ikincil renk). 32px sağında 4 eşit menü sütunu (aralarında 40px, en uzun sütun
// kadar yüksek): solda 1px çizgi (son sütunun sağında da), yanlarda 10px; etiket (12/14 Geist Mono, ikincil), 16px altında
// linkler (13/18, aralarında 6px), gruplar arası 32px; sütunun en altında sıra numarası (01–04, 11/14 Geist Mono,
// soluk; en uzun sütunda içerikten 100px aşağıda → Figma'daki 572px yükseklik). 100px altında BİST uyarısı (tek paragraf, 11/16 Geist Mono, soluk).
// En altta noktalı "matriks" yazısı (kullanıcı isteği; Figma'da yok). Dar ekranda sol sütun üstte, menü 2 sütun
export function Footer({ className }: { className?: string }) {
  return (
    <footer className={cn("bg-background-secondary text-foreground", className)}>
      <div className={CONTAINER}>
        <div className="flex flex-col gap-12 pt-[100px] xl:flex-row xl:gap-8">
          <div className="flex shrink-0 flex-col gap-10 xl:w-[305px]">
            <div className="flex flex-col gap-4">
              <a href="/" aria-label="Matriks ana sayfa" className="inline-flex self-start text-strong">
                <Logo className="block h-auto w-[108px]" />
              </a>
              <p className="text-xs leading-4 tracking-[-0.12px] text-foreground-muted">
                © {new Date().getFullYear()} Matriks Finansal Teknolojiler A.Ş.
              </p>
            </div>
            <ul aria-label="Sosyal medya" className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = socialIcons[link.title];
                return (
                  <li key={link.title}>
                    <a
                      href={link.href}
                      aria-label={link.title}
                      className="grid size-6 place-items-center text-foreground-secondary transition-colors hover:text-foreground"
                    >
                      {Icon && <Icon className="size-4" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Alt menü" className="grid min-w-0 flex-1 grid-cols-2 gap-x-10 gap-y-12 md:grid-cols-4">
            {footerColumns.map((column, c) => (
              <div
                key={column.label}
                className="flex flex-col justify-between gap-10 border-l border-secondary-border px-2.5 even:border-r md:even:border-r-0 md:last:border-r lg:min-h-[572px] lg:gap-[100px]"
              >
                <div className="flex flex-col gap-8">
                  {column.groups.map((group, g) => {
                    // İlk grubun etiketi sütun başlığı
                    const label = g === 0 ? column.label : group.label;
                    return (
                      <div key={label ?? g} className="flex flex-col gap-4">
                        {label &&
                          (g === 0 ? (
                            <h2 className={labelClass}>{label}</h2>
                          ) : (
                            <h3 className={labelClass}>{label}</h3>
                          ))}
                        <ul className="flex flex-col gap-1.5">
                          {group.items.map((item) => (
                            <li key={item.title} className="flex">
                              <a
                                href={item.href}
                                className="text-[13px] leading-[18px] tracking-[-0.13px] text-foreground transition-colors hover:text-foreground-secondary"
                              >
                                {item.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
                <p aria-hidden="true" className="font-mono text-[11px] leading-[14px] text-foreground-muted">
                  {String(c + 1).padStart(2, "0")}
                </p>
              </div>
            ))}
          </nav>
        </div>

        {/* BİST uyarısı (Figma'da tek paragraf) */}
        <p className="mt-[100px] font-mono text-[11px] leading-4 text-foreground-muted">{bistDisclaimer.join(" ")}</p>

        {/* Noktalı "matriks" yazısı (kullanıcı isteği; Figma'da yok): uyarı metninin 100px altında, içerikle aynı
            genişlikte; alt kenarda kesilir */}
        <div className="mt-[100px]">
          <FooterWordmark />
        </div>
      </div>
    </footer>
  );
}
