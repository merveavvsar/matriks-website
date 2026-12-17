import { FooterWordmark } from "@/components/layout/footer-wordmark";
import { Logo } from "@/components/layout/logo";
import { socialIcons } from "@/components/layout/social-icons";
import { bistDisclaimer, footerColumns, socialLinks } from "@/lib/footer";
import { cn } from "@/lib/utils";

const CONTAINER = "mx-auto w-full max-w-[calc(1232px+2*var(--container-padding))] px-(--container-padding)";

// Footer (Figma "Footer" 5905:21312): koyu ikincil zemin (Background Secondary), 1232px'lik alan, üstte 100px.
// Menü: 5 sütun (her biri 178px, aralarında eşit boşluk); her sütunda başlıklı link grupları (aralarında 32px).
// Başlık 13/18 SemiBold birincil renk, 16px altında linkler 13/18 Medium ikincil renk (aralarında 8px).
// Menünün 100px altında bilgi alanı (aralarında 24px): altı 1px çizgili satırda solda logo (96 × 16), sağda sosyal
// medya ikonları (16px, 24px'lik alanlarda, aralarında 12px); altında telif (12/16, soluk) ve BİST uyarısı
// (12/18, soluk, iki paragraf arasında bir satır boşluk). En altta noktalı "matriks" yazısı (kullanıcı isteği; Figma'da yok).
// Dar ekranda menü 2, orta ekranda 3 sütunluk ızgara
export function Footer({ className }: { className?: string }) {
  return (
    <footer className={cn("bg-background-secondary text-foreground", className)}>
      <div className={CONTAINER}>
        <nav
          aria-label="Alt menü"
          className="grid grid-cols-2 gap-x-6 gap-y-12 pt-[100px] text-[13px] leading-[18px] tracking-[-0.13px] md:grid-cols-3 lg:flex lg:justify-between lg:gap-6"
        >
          {footerColumns.map((column) => (
            // Sütunlar 178px; sayfa daraldığında (ör. Qodi yan paneli açıkken) taşmak yerine daralır (2026-12-09)
            <div key={column[0].label} className="flex min-w-0 flex-col gap-8 lg:w-[178px] lg:shrink">
              {column.map((group) => (
                <div key={group.label} className="flex flex-col gap-4">
                  <h2 className="font-semibold text-foreground">{group.label}</h2>
                  <ul className="flex flex-col gap-2">
                    {group.items.map((item) => (
                      <li key={item.title} className="flex">
                        <a
                          href={item.href}
                          className="font-medium text-foreground-secondary transition-colors hover:text-foreground"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="mt-[100px] flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-secondary-border py-3">
            <a href="/" aria-label="Matriks ana sayfa" className="inline-flex text-strong">
              <Logo className="block h-4 w-24" />
            </a>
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
          <p className="text-xs leading-4 tracking-[-0.12px] text-foreground-muted">
            © {new Date().getFullYear()} Matriks Finansal Teknolojiler A.Ş.
          </p>
          <div className="flex flex-col gap-[18px] text-xs leading-[18px] tracking-[-0.12px] text-foreground-muted">
            {bistDisclaimer.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>
        </div>

        {/* Noktalı "matriks" yazısı (kullanıcı isteği; Figma'da yok): uyarı metninin 100px altında */}
        <div className="mt-[100px]">
          <FooterWordmark />
        </div>
      </div>
    </footer>
  );
}
