"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { useId } from "react";
import { cn } from "@/lib/utils";

const FIELD =
  "w-full rounded-[10px] bg-background p-3 text-sm leading-[19px] tracking-[-0.14px] text-foreground outline-none placeholder:text-foreground-secondary focus-visible:ring-2 focus-visible:ring-primary/40";

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input id={id} placeholder={label} className={FIELD} {...props} />
    </div>
  );
}

// Açılır liste: seçim yapılmadan önce yer tutucu ikincil renkte (boş değer :invalid), sağda 20px aşağı ok
function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  const id = useId();
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        name={name}
        required
        defaultValue=""
        className={cn(FIELD, "h-11 cursor-pointer appearance-none pr-11 invalid:text-foreground-secondary")}
      >
        <option value="" disabled hidden>
          {label}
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
        className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-foreground"
      />
    </div>
  );
}

// İletişim formu (Figma "Section: Form" 5466:46016, 2026-11-27): açık tema, Background Muted zemin, üstte 100px, altta
// 200px. Ortada başlık (46/54 SemiBold, -1px), 80px altında 960px'lik iki sütun (aralarında 80px). Alanlar beyaz
// (Background Primary), 10px köşe, 12px iç boşluk, 14/19; aralarında 24px. Sağda mesaj alanı sütunu doldurur, altında doğrulama kodu + görseli ve sağa dayalı "Talep gönder".
// TODO: form gönderimi bir servise bağlı değil; doğrulama görseli Figma'dan sabit bir yer tutucu (gerçek captcha gerekli)
export function ContactForm({
  id,
  title,
  products,
  sources,
  captcha,
}: {
  id?: string;
  title: string;
  products: string[];
  sources: string[];
  captcha: string;
}) {
  const messageId = useId();
  return (
    <section
      id={id}
      className="bg-background-muted px-(--container-padding) pt-16 pb-24 text-foreground md:pt-[100px] md:pb-[200px]"
    >
      <div className="mx-auto flex w-full max-w-[960px] flex-col gap-10 md:gap-20">
        <h2 className="text-center text-[34px] leading-[1.15] font-semibold tracking-[-0.8px] md:text-[46px] md:leading-[54px] md:tracking-[-1px]">
          {title}
        </h2>

        <form onSubmit={(e) => e.preventDefault()} className="grid gap-6 md:grid-cols-2 md:gap-x-10 lg:gap-x-20">
          <div className="flex flex-col gap-6">
            <Input label="Adınız & Soyadınız" name="name" autoComplete="name" required />
            <Input label="E-posta adresiniz" name="email" type="email" autoComplete="email" required />
            <Select label="İlgilendiğiniz ürünler" name="product" options={products} />
            <Select label="Bize nereden ulaştınız" name="source" options={sources} />
            <Input label="Kurum adı" name="company" autoComplete="organization" />
            <Input label="Telefon numaranız" name="phone" type="tel" autoComplete="tel" />
          </div>

          <div className="flex flex-col items-end gap-6">
            <div className="flex w-full flex-1 flex-col">
              <label htmlFor={messageId} className="sr-only">
                Mesajınız
              </label>
              <textarea
                id={messageId}
                name="message"
                placeholder="Mesajınız"
                rows={6}
                className={cn(FIELD, "min-h-[159px] flex-1 resize-none")}
              />
            </div>
            <div className="flex w-full flex-col gap-3">
              <Input label="Doğrulama kodu" name="captcha" autoComplete="off" required />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={captcha}
                alt="Doğrulama kodu görseli"
                width={402}
                height={148}
                loading="lazy"
                className="h-[74px] w-[201px] select-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] text-(--color-white) transition-opacity hover:opacity-85"
            >
              Talep gönder
              <ChevronRight aria-hidden="true" strokeWidth={2} className="size-[18px]" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
