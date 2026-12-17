"use client";

// Kurumsal İletişim sayfasının onaylı formu. GitHub'daki güncellemede ortak ContactForm (contact-form.tsx) ürün
// sayfaları için yeni bir düzene geçti; İletişim sayfası onaylı görünümünü korusun diye önceki form bu dosyaya ayrıldı
// (2026-12-17)

import { ChevronRight, RotateCw } from "lucide-react";
import { useCallback, useEffect, useId, useState } from "react";
import { Dropdown } from "@/components/kurumsal/dropdown";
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

// Açılır liste: sitenin panel dilindeki açılır liste (components/kurumsal/dropdown.tsx; tarayıcının kendi seçim menüsü
// yerine, kullanıcı isteğiyle 2026-12-04). Alan görünümü öncekiyle aynı: seçim yapılmadan önce yer tutucu ikincil
// renkte, sağda 20px aşağı ok
function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  const [value, setValue] = useState("");
  return (
    <Dropdown
      label={label}
      name={name}
      required
      options={options.map((o) => ({ value: o, label: o }))}
      value={value}
      onChange={setValue}
    />
  );
}

// Doğrulama kodu (İletişim sayfası, ekip incelemesiyle 2026-12-07): eski hâlinde gri bir PNG alanın altına
// yapıştırılmış gibi duruyordu. Burada kod, alanlarla aynı dilde bir kutu: alanla yan yana, aynı yükseklikte (43px),
// Background Primary zemin, 10px köşe. Karakterler mono, hafif döndürülmüş ve üstlerinden ince bir çizgi geçiyor
// (okunur ama düz metin değil); sağda kodu yenileyen düğme. Kod istemcide üretilir (sunucu çizimiyle uyuşmazlık olmasın
// diye ilk çizimden sonra).
// TODO: Bu yalnızca görünüm. Gerçek doğrulama sunucuda yapılmalı; tercihen kullanıcıya hiç kod göstermeyen görünmez bir
// doğrulama (ör. Cloudflare Turnstile ya da reCAPTCHA v3) kullanılırsa bu alan tamamen kalkar
const CAPTCHA_CHARS = "ABCDEFGHJKLMNPRSTUVYZ23456789"; // Karışan karakterler (0/O, 1/I) yok
const randomCode = () => Array.from({ length: 5 }, () => CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)]).join("");

function CaptchaField() {
  const [code, setCode] = useState("");
  const refresh = useCallback(() => setCode(randomCode()), []);
  useEffect(refresh, [refresh]);
  return (
    <div className="flex w-full gap-3">
      <div className="min-w-0 flex-1">
        <Input label="Doğrulama kodu" name="captcha" autoComplete="off" required />
      </div>
      <div className="flex h-[43px] shrink-0 items-center gap-1 rounded-[10px] bg-background pr-1 pl-3">
        <svg viewBox="0 0 100 32" role="img" aria-label="Doğrulama kodu" className="h-8 w-[100px] select-none">
          {code.split("").map((c, i) => (
            <text
              key={`${i}${c}`}
              x={14 + i * 18}
              y={22}
              textAnchor="middle"
              transform={`rotate(${[-8, 6, -4, 9, -6][i]} ${14 + i * 18} 16)`}
              className="fill-foreground font-mono text-[19px] font-semibold"
            >
              {c}
            </text>
          ))}
          <path d="M2 19 C28 9 58 27 98 13" className="stroke-foreground-muted" strokeWidth={1.25} fill="none" />
        </svg>
        <button
          type="button"
          onClick={refresh}
          aria-label="Yeni kod"
          className="flex size-9 cursor-pointer items-center justify-center rounded-[8px] text-foreground-secondary transition-colors hover:bg-background-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
        >
          <RotateCw aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </button>
      </div>
    </div>
  );
}

// İletişim formu (Figma "Section: Form" 5466:46016, 2026-11-27): açık tema, Background Muted zemin, üstte 100px, altta
// 200px. Ortada başlık (46/54 SemiBold, -1px), 80px altında 960px'lik iki sütun (aralarında 80px). Alanlar beyaz
// (Background Primary), 10px köşe, 12px iç boşluk, 14/19; aralarında 24px. Sağda mesaj alanı sütunu doldurur, altında doğrulama kodu + görseli ve sağa dayalı "Talep gönder".
// TODO: form gönderimi bir servise bağlı değil; doğrulama görseli Figma'dan sabit bir yer tutucu (gerçek captcha gerekli)
export function IletisimForm({
  id,
  title,
  products,
  sources,
  captcha,
}: {
  id?: string;
  title: string;
  products: string[];
  /** Yoksa "Bize nereden ulaştınız" alanı gösterilmez (İletişim sayfasında kaldırıldı, 2026-12-07) */
  sources?: string[];
  /** Doğrulama görseli; verilmezse yeni doğrulama alanı (CaptchaField) */
  captcha?: string;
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
            {sources && <Select label="Bize nereden ulaştınız" name="source" options={sources} />}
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
            {captcha ? (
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
            ) : (
              <CaptchaField />
            )}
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
