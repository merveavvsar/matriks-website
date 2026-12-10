"use client";

import { ArrowDown, ArrowUpRight, Mail, Phone } from "lucide-react";
import { WhatsApp } from "@/components/layout/social-icons";
import { mapHref, telHref, whatsappHref, type Office, type SupportUnit } from "@/lib/iletisim";
import { cn } from "@/lib/utils";

// İletişim bölümleri. Kart dili Basında biz ile aynı (1px Secondary Border çerçeve, 24px köşe; dağın önündeki kart
// buzlu cam), başlıklar Kurumsal sayfalarındaki gibi 35/44 SemiBold. Form, ürün sayfalarındaki onaylı iletişim formu
// (components/kurumsal/contact-form.tsx); bu sayfada yalnızca kullanılıyor

const containerClass = "mx-auto w-full max-w-[1080px]";
const sectionTitleClass = "text-[30px] leading-[38px] font-semibold tracking-[-1px] md:text-[35px] md:leading-[44px]";

// Giriş: dağın önünde (zemin şeffaf). Solda başlık, açıklama ve forma inen bağlantı; sağda buzlu cam kartta teknik destek
// hattı (büyük telefon numarası, e-posta, WhatsApp) ve birimlerin destek saatleri: her birim kendi başlığıyla, altında gün aralığı
// solda, saat sağda (tablo gibi okunur)
export function ContactIntro({
  title,
  description,
  formId,
  support,
  hours,
}: {
  title: string;
  description: string;
  formId: string;
  support: { title: string; phone: string; email: string; whatsapp: string };
  hours: SupportUnit[];
}) {
  return (
    <section className="px-(--container-padding) pt-20 pb-[120px] text-foreground lg:pt-[120px] lg:pb-[200px]">
      <div className={cn(containerClass, "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-[60px]")}>
        <div className="flex flex-col items-start gap-6">
          <h2 className={sectionTitleClass}>{title}</h2>
          <p className="max-w-[420px] text-base leading-6 font-medium tracking-[-0.16px] text-foreground-secondary">
            {description}
          </p>
          <a
            href={`#${formId}`}
            className="mt-2 inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-(--color-white) transition-opacity hover:opacity-85"
          >
            Talep gönder
            <ArrowDown aria-hidden="true" strokeWidth={2} className="size-[18px]" />
          </a>
        </div>

        <div className="flex flex-col gap-6 rounded-[24px] border border-secondary-border bg-background/60 p-5 backdrop-blur-xl md:p-7">
          <div className="flex flex-col gap-4">
            <h3 className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px]">{support.title}</h3>
            <a
              href={telHref(support.phone)}
              className="group inline-flex w-fit items-center gap-3 text-[24px] leading-[30px] font-semibold tracking-[-0.6px] tabular-nums transition-colors hover:text-primary md:text-[28px] md:leading-[34px] md:tracking-[-0.8px]"
            >
              <Phone aria-hidden="true" strokeWidth={1.75} className="size-6 text-primary" />
              {support.phone}
            </a>
            <a
              href={`mailto:${support.email}`}
              className="inline-flex w-fit items-center gap-3 text-base leading-6 font-medium tracking-[-0.16px] text-foreground-secondary transition-colors hover:text-foreground"
            >
              <Mail aria-hidden="true" strokeWidth={1.75} className="size-5 text-primary" />
              {support.email}
            </a>
            {/* WhatsApp: öncelikli iletişim kanalı olarak öne çıkar (Figma yorumu "wp ekleyelim daha belli olsun", ardından
                kullanıcı isteğiyle buton, 2026-12-07). Yeri e-postanın altında kalır: en üste taşınınca başlık gibi
                okunuyordu. Sitedeki Primary hap buton (44px, 22px iç boşluk; giriş bölümündeki "Talep gönder" ile aynı);
                yeni sekmede WhatsApp sohbeti açılır. Telefon numarası bu yüzden bir kademe küçüldü (34 → 28px) */}
            <a
              href={whatsappHref(support.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-primary px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-(--color-white) transition-opacity hover:opacity-85"
            >
              <WhatsApp className="size-[18px]" />
              WhatsApp’tan yazın
            </a>
          </div>

          <div className="flex flex-col border-t border-dashed border-primary-border">
            {hours.map((h) => (
              <div key={h.unit} className="flex flex-col gap-2 border-b border-dashed border-primary-border py-4 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h4 className="text-sm leading-5 font-semibold tracking-[-0.14px] text-foreground">{h.unit}</h4>
                  {h.note && <span className="text-[13px] leading-5 text-foreground-muted">{h.note}</span>}
                </div>
                <dl className="flex flex-col gap-1">
                  {h.rows.map((r) => (
                    <div key={r.days} className="flex items-baseline justify-between gap-4 text-sm leading-5 tracking-[-0.14px]">
                      <dt className="text-foreground-secondary">{r.days}</dt>
                      <dd className="shrink-0 font-mono text-[13px] text-foreground tabular-nums">{r.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Adresler: üç ofis kartı yan yana (mobilde alt alta). Kartta ofis adı, adres, telefon ve faks (mono), altta haritada
// açma bağlantısı (Google Haritalar, yeni sekme)
export function ContactOffices({ title, offices }: { title: string; offices: Office[] }) {
  return (
    <section aria-labelledby="adreslerimiz" className="bg-background px-(--container-padding) py-20 text-foreground lg:py-[130px]">
      <div className={cn(containerClass, "flex flex-col gap-10 lg:gap-12")}>
        <h2 id="adreslerimiz" className={sectionTitleClass}>
          {title}
        </h2>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {offices.map((o) => (
            <li key={o.name} className="flex flex-col gap-5 rounded-[24px] border border-secondary-border p-6">
              <h3 className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px]">{o.name}</h3>
              <address className="text-[15px] leading-[22px] font-medium tracking-[-0.15px] text-foreground-secondary not-italic">
                {o.address}
              </address>
              <dl className="flex flex-col gap-1.5 font-mono text-[13px] leading-4">
                <div className="flex gap-2">
                  <dt className="text-foreground-muted">T</dt>
                  <dd>
                    <a href={telHref(o.phone)} className="text-foreground transition-colors hover:text-primary">
                      {o.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-foreground-muted">F</dt>
                  <dd className="text-foreground-secondary">{o.fax}</dd>
                </div>
              </dl>
              <a
                href={mapHref(o.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
              >
                Haritada aç
                <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
