"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";
import { Dropdown } from "@/components/kurumsal/dropdown";
import { KY_BASE, kyPath, kySections } from "@/lib/kurumsal-yonetim";
import {
  IR_BASE,
  irContact,
  irDocUrl,
  irPath,
  irSections,
} from "@/lib/yatirimci-iliskileri";
import { cn } from "@/lib/utils";

/** Adresteki bölüm: /yatirimci-iliskileri → Borsa bilgileri; alt sayfalar (Kurumsal yönetim/…) üst bölümü seçili tutar */
function activeSlug(pathname: string) {
  const rest = pathname.replace(/\/$/, "").slice(IR_BASE.length).split("/")[1];
  return rest || "borsa-bilgileri";
}

/** Menü satırı: iç sayfa ya da yeni sekmede açılan dış adres (KAP, MKK, PDF) */
type NavItem = {
  key: string;
  title: string;
  href: string;
  external: boolean;
  group?: boolean;
};

const irItems: NavItem[] = irSections.map((s) => ({
  key: s.slug,
  title: s.title,
  href: irPath(s),
  external: !!s.url,
  group: s.kind === "group",
}));

const kyItems: NavItem[] = kySections.map((s) => ({
  key: s.slug,
  title: s.title,
  href: s.href ? irDocUrl(s.href) : kyPath(s),
  external: !!s.href,
}));

/** Kurumsal yönetim sekmesi: /kurumsal-yonetim → Yönetim kurulu */
function activeKySlug(pathname: string) {
  return (
    pathname.replace(/\/$/, "").slice(KY_BASE.length).split("/")[1] ||
    kySections[0].slug
  );
}

/**
 * Yatırımcı ilişkileri bölüm menüsü (kullanıcı isteği, 2026-12-10: 12 başlık hap sekmeye sığmadığı için, mevcut sitedeki
 * gibi solda dikey liste). Hareket yok; yalnızca hover renk geçişi.
 * - Masaüstü (lg+): 264px kolon, kaydırırken navbar'ın 24px altında sabit. Satır 40px, 12px yan boşluk, 10px köşe,
 *   14/19 Medium; seçili satır soluk zemin (Background Muted) ve ana renk, diğerleri ikincil renk (hover Background
 *   Secondary). Dış bölümler (KAP, MKK) yeni sekmede, sağda 16px arrow-up-right; Kurumsal yönetim kendi sayfasına
 *   gider (sağda chevron). Altında yatırımcı ilişkileri iletişim kartı
 * - Tablet / telefon: sitenin açılır listesi (Dropdown, field); seçimle bölüme gider (dış bölümler yeni sekmede)
 * - Kurumsal yönetim sayfalarında (kullanıcı isteği, 2026-12-10: "farklı bir sekmeyle gözükmeli") liste kendi 11
 *   başlığına döner; üstte "Yatırımcı ilişkileri" geri bağlantısı (13/18 Medium, ikincil renk, 16px arrow-left) ve
 *   bölüm adı (13/16 mono, soluk). Yönetim kurulu komiteleri mevcut sitedeki gibi PDF (yeni sekmede)
 */
export function IrNav() {
  const pathname = usePathname() ?? IR_BASE;
  const router = useRouter();
  const inKy = activeSlug(pathname) === "kurumsal-yonetim";
  const items = inKy ? kyItems : irItems;
  const active = inKy ? activeKySlug(pathname) : activeSlug(pathname);

  const back = inKy && (
    <Link
      href={IR_BASE}
      className="inline-flex items-center gap-1.5 text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground-secondary transition-colors hover:text-foreground"
    >
      <ArrowLeft aria-hidden="true" strokeWidth={1.75} className="size-4" />
      Yatırımcı ilişkileri
    </Link>
  );

  return (
    <div className="lg:sticky lg:top-[calc(var(--nav-offset)+24px)] lg:transition-[top] lg:duration-300 lg:ease-[cubic-bezier(0.16,1,0.3,1)]">
      <div className="lg:hidden">
        {back && <div className="mb-4">{back}</div>}
        <Dropdown
          label={
            inKy
              ? "Kurumsal yönetim başlıkları"
              : "Yatırımcı ilişkileri bölümleri"
          }
          options={items.map((s) => ({ value: s.key, label: s.title }))}
          value={active}
          onChange={(key) => {
            const s = items.find((x) => x.key === key);
            if (!s) return;
            if (s.external)
              window.open(s.href, "_blank", "noopener,noreferrer");
            else router.push(s.href);
          }}
        />
      </div>

      <nav
        aria-label={inKy ? "Kurumsal yönetim" : "Yatırımcı ilişkileri"}
        className="hidden lg:block"
      >
        {inKy && (
          <div className="mb-4 flex flex-col gap-4 px-3">
            {back}
            <p className="font-mono text-[13px] leading-4 text-foreground-muted">
              Kurumsal yönetim
            </p>
          </div>
        )}
        <ul className="flex flex-col gap-0.5">
          {items.map((s) => {
            const current = s.key === active;
            const className = cn(
              "flex h-10 items-center justify-between gap-3 rounded-[10px] px-3 text-sm leading-[19px] font-medium tracking-[-0.14px] transition-colors",
              current
                ? "bg-background-muted text-foreground"
                : "text-foreground-secondary hover:bg-background-secondary hover:text-foreground",
            );
            const icon = s.external ? (
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 shrink-0 text-foreground-muted"
              />
            ) : s.group ? (
              <ChevronRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 shrink-0 text-foreground-muted"
              />
            ) : null;
            return (
              <li key={s.key}>
                {s.external ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {s.title}
                    {icon}
                  </a>
                ) : (
                  <Link
                    href={s.href}
                    aria-current={current ? "page" : undefined}
                    className={className}
                  >
                    {s.title}
                    {icon}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        {/* İletişim: 1px çerçeve, 16px köşe, 16px iç boşluk; etiket (13/16 mono, soluk), ad (14/19 SemiBold) ve görev
            (13/18, ikincil); altında e-posta ve telefon bağlantıları (13/18 Medium, 16px ikon) */}
        <section
          aria-label="Yatırımcı ilişkileri iletişim"
          className="mt-6 rounded-[16px] border border-secondary-border p-4"
        >
          <p className="font-mono text-[13px] leading-4 text-foreground-muted">
            İletişim
          </p>
          <p className="mt-2 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground">
            {irContact.name}
          </p>
          <p className="mt-0.5 text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-secondary">
            {irContact.role}
          </p>
          <ul className="mt-3 flex flex-col gap-1.5 text-[13px] leading-[18px] font-medium tracking-[-0.13px]">
            <li>
              <a
                href={`mailto:${irContact.email}`}
                className="flex items-start gap-2 text-foreground transition-colors hover:text-primary"
              >
                <Mail
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="mt-px size-4 shrink-0 text-foreground-muted"
                />
                {/* Adres kolona sığmıyor: harf ortasından değil @ işaretinden sonra alt satıra geçer */}
                <span className="min-w-0">
                  {irContact.email.split("@")[0]}@<wbr />
                  {irContact.email.split("@")[1]}
                </span>
              </a>
            </li>
            {irContact.phones.map((p) => (
              <li key={p}>
                <a
                  href={`tel:${p.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-foreground tabular-nums transition-colors hover:text-primary"
                >
                  <Phone
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4 shrink-0 text-foreground-muted"
                  />
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </nav>
    </div>
  );
}
