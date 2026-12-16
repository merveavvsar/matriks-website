"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useId } from "react";
import { ContactLandscape } from "@/components/kurumsal/contact-landscape";
import { cn } from "@/lib/utils";

// Alanlar: ana zemin, 1px çerçeve, 10px köşe, 48px yükseklik, 15/20; odakta marka renginde çerçeve
const FIELD =
  "w-full rounded-[10px] border border-primary-border bg-background px-4 text-[15px] leading-5 tracking-[-0.15px] text-foreground outline-none transition-colors placeholder:text-foreground-muted hover:border-foreground-muted focus-visible:border-primary";

// Alanın üstündeki etiket: 12/16 Geist Mono, yazıldığı gibi (büyük harfe çevrilmez; kullanıcı isteği, 2026-12-08); zorunluysa yıldız
function FieldLabel({ htmlFor, label, required }: { htmlFor: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="font-mono text-xs leading-4 text-foreground">
      {label}
      {required && "*"}
    </label>
  );
}

function Input({
  label,
  className,
  required,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      <input id={id} required={required} className={cn(FIELD, "h-12")} {...props} />
    </div>
  );
}

// Açılır liste: seçim yapılmadan önce "Seçiniz" soluk renkte (boş değer :invalid), sağda 20px aşağı ok
function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <FieldLabel htmlFor={id} label={label} required />
      <div className="relative">
        <select
          id={id}
          name={name}
          required
          defaultValue=""
          className={cn(FIELD, "h-12 cursor-pointer appearance-none truncate pr-11 invalid:text-foreground-muted")}
        >
          <option value="" disabled hidden>
            Seçiniz
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="text-foreground">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.67}
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-foreground"
        />
      </div>
    </div>
  );
}

// İletişim bölümü (kullanıcı isteği, 2026-12-08; referans: Browserbase iletişim sayfası). Muted zeminde 1232px'lik alan:
// solda başlık ve varsa açıklama / adımlar, sağda kart içinde form; alanların üstünde Geist Mono etiketler (yalnızca ilk harf büyük),
// iki sütunlu satırlar, tam genişlikte mesaj, doğrulama kodu ve sola dayalı "Talep gönder". Alt kenarda alanın tüm
// genişliğine (sayfa kenarından kenarına) yayılan piksel manzara (solda yüksek tepe); form kartı manzaranın üstünde durur. Dar ekranda başlık,
// form ve manzara alt alta. Renkler tokenlardan
// TODO: form gönderimi bir servise bağlı değil; doğrulama görseli Figma'dan sabit bir yer tutucu (gerçek captcha gerekli)
export function ContactForm({
  id,
  title,
  products,
  sources,
  captcha,
  intro,
}: {
  id?: string;
  title: string;
  products: string[];
  sources: string[];
  captcha: string;
  /** Başlığın altında kısa açıklama ve (isteğe bağlı) numaralı adımlar, ör. "Görüşmede neleri ele alacağız?" */
  intro?: { description?: string; steps?: { title: string; description: string }[] };
}) {
  const messageId = useId();
  return (
    <section id={id} className="relative overflow-hidden bg-background-muted px-(--container-padding) text-foreground">
      {/* Piksel manzara: alt kenarda, sayfanın tüm genişliğinde (kenarlarda kesilmez; kullanıcı isteği, 2026-12-08) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] md:h-[300px] lg:h-[420px]">
        <ContactLandscape />
      </div>
      <div className="relative mx-auto w-full max-w-[1232px] pt-16 pb-[180px] md:pt-[100px] lg:pb-[120px]">

        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="flex flex-col gap-5">
            <h2 className="text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] text-balance md:text-[46px] md:leading-[54px] md:tracking-[-1px]">
              {title}
            </h2>
            {intro?.description && (
              <p className="max-w-[480px] text-base leading-[25px] font-medium tracking-[-0.16px] text-foreground-secondary">
                {intro.description}
              </p>
            )}
            {intro?.steps && (
              <ol className="mt-2 flex max-w-[480px] flex-col">
                {intro.steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4 border-t border-primary-border py-4">
                    <span className="font-mono text-[13px] leading-5 text-foreground-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-col gap-1">
                      <p className="text-[15px] leading-5 font-semibold tracking-[-0.15px]">{step.title}</p>
                      <p className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-secondary">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Form kartı */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-6 rounded-[16px] bg-background p-6 shadow-[0_1px_2px_0_rgb(0_0_0/0.04)] md:p-8"
          >
            <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-5">
              <Input label="Adınız & soyadınız" name="name" autoComplete="name" required />
              <Input label="E-posta adresiniz" name="email" type="email" autoComplete="email" required />
              <Input label="Kurum adı" name="company" autoComplete="organization" />
              <Input label="Telefon numaranız" name="phone" type="tel" autoComplete="tel" />
              <Select label="İlgilendiğiniz ürünler" name="product" options={products} />
              <Select label="Bize nereden ulaştınız" name="source" options={sources} />
            </div>
            <div className="flex flex-col gap-2">
              <FieldLabel htmlFor={messageId} label="Mesajınız" />
              <textarea
                id={messageId}
                name="message"
                rows={4}
                className={cn(FIELD, "block min-h-[132px] resize-y py-3.5")}
              />
            </div>
            {/* Doğrulama kodu: alan ve görseli yan yana */}
            <div className="flex items-end gap-3">
              <Input label="Doğrulama kodu" name="captcha" autoComplete="off" required className="flex-1" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={captcha}
                alt="Doğrulama kodu görseli"
                width={402}
                height={148}
                loading="lazy"
                className="h-12 w-auto shrink-0 rounded-[10px] border border-primary-border select-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-11 w-fit cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-[15px] leading-5 font-semibold tracking-[-0.15px] text-(--color-white) transition-opacity hover:opacity-85"
            >
              Talep gönder
              <ArrowRight aria-hidden="true" strokeWidth={2} className="size-[18px]" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
