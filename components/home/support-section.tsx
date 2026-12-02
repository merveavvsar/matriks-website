"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ChatMessage = { from: "support" | "user"; text: string };

// Göstermelik konuşma
const messages: ChatMessage[] = [
  { from: "support", text: "Merhaba, Matriks Destek'e hoş geldiniz. Size nasıl yardımcı olabiliriz?" },
  { from: "user", text: "Terminalde grafik ayarlarımı nasıl kaydedebilirim?" },
  { from: "support", text: "Grafik menüsünden “Şablon olarak kaydet”i seçmeniz yeterli. İsterseniz adım adım gösterelim." },
  { from: "user", text: "Tamam, teşekkürler!" },
];

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

type SupportSectionProps = {
  id?: string;
  /** WhatsApp destek numarası (görünen biçim) */
  phone: string;
  whatsappHref: string;
  helpHref: string;
  className?: string;
};

// Matriks Destek Hattı (örnek: "Live demo" bölümü): solda başlık, açıklama, numara ve butonlar;
// sağda açık zeminli bir panel içinde göstermelik WhatsApp sohbeti. Mesajlar ekrana girince sırayla belirir.
export function SupportSection({ id, phone, whatsappHref, helpHref, className }: SupportSectionProps) {
  return (
    <section id={id} data-theme="inverse" className={cn("bg-background text-foreground", className)}>
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-(--container-padding) lg:grid-cols-12 lg:gap-5">
        <div className="lg:col-span-6">
          <h2 className="text-[44px] leading-[1.1]">
            Sorunuz mu var?
            <br />
            WhatsApp&apos;tan yazın.
          </h2>
          <p className="mt-6 max-w-[460px] text-base leading-relaxed text-foreground-secondary">
            Sorularınız için artık bize WhatsApp üzerinden de kolayca ulaşabilirsiniz. Numaramızı rehberinize ekleyin,
            bize mesaj gönderin. Anında destek parmaklarınızın ucunda.
          </p>
          <p className="mt-10 text-[44px] leading-none font-light text-foreground tabular-nums md:text-[52px]">{phone}</p>
          <div className="mt-10 flex flex-wrap gap-2">
            <ButtonLink href={whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp&apos;tan yazın
            </ButtonLink>
            <ButtonLink href={helpHref} variant="secondary">
              Yardım merkezi
            </ButtonLink>
          </div>
        </div>

        {/* Göstermelik sohbet */}
        <div className="rounded-[28px] bg-background-secondary p-6 sm:p-12 lg:col-span-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={{ visible: { transition: { staggerChildren: 0.45, delayChildren: 0.2 } }, hidden: {} }}
            aria-label="Örnek destek konuşması"
            role="img"
            className="rounded-[24px] border border-secondary-border bg-background p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-secondary-border pb-5">
              <span className="font-mono text-[12px] leading-4 tracking-[0.08em] text-foreground-secondary uppercase">
                Canlı Destek
              </span>
              <span className="flex items-center gap-2 text-[13px] text-foreground-secondary">
                <span className="size-1.5 rounded-full bg-success" />
                Çevrimiçi
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {messages.map((m) => (
                <motion.p
                  key={m.text}
                  variants={item}
                  className={cn(
                    "max-w-[85%] rounded-[20px] px-5 py-3.5 text-[15px] leading-relaxed",
                    m.from === "support"
                      ? "self-start bg-background-secondary text-foreground"
                      : "self-end bg-strong text-on-strong"
                  )}
                >
                  {m.text}
                </motion.p>
              ))}
              <motion.p
                variants={item}
                className="mt-2 flex items-center gap-3 rounded-[16px] bg-background-secondary px-5 py-3.5 text-[15px] font-medium text-foreground"
              >
                <Check className="size-4 text-success" strokeWidth={2.5} />
                Talebiniz çözüldü
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
