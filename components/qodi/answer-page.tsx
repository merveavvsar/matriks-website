"use client";

import { ContactForm } from "@/components/kurumsal/contact-form";
import { AnswerBlocks, QodiDisclaimer } from "@/components/qodi/answer-blocks";
import { BlockSkeleton, HeroSkeleton, useAnswerBuild, type BuildOptions } from "@/components/qodi/answer-build";
import { QODI_CONTACT_CTA } from "@/lib/qodi/ask-qodi";
import { SITE_PAGES } from "@/lib/qodi/site-pages";
import type { QodiAnswer } from "@/lib/qodi/types";
import { cn } from "@/lib/utils";

// Qodi cevabının sayfa içeriği; overlay'de gösterilir (components/qodi/qodi-overlay.tsx). Tam web sayfası olarak
// gösterilmez (kullanıcı isteği, 2026-12-11; önceden /qodi/cevap/[id] doğrudan açılınca navbar ve footer'lı tam sayfaydı,
// artık ana sayfanın üstünde overlay açılır). Sitenin doküman sayfalarının diliyle (components/kurumsal/doc-content.tsx DocArticle):
// kırıntı menü (Qodi → cevap), mavi üst etiket, başlık, özet; ardından cevabın blokları geniş halde (karşılaştırma
// tablosu, ürün kartları, adımlar, kaynaklar) ve en altta iletişim çağrısı ("Demo talep et / Bize ulaşın"). Çağrının
// bağlantıları ("#iletisim", "#destek") sayfanın altındaki iletişim formuna iner (kurumsal ürün sayfalarındaki form).
// - İçerik (AnswerArticle) ve iletişim formu site içinden açılan overlay'de de kullanılır (2026-12-11)
// - Cevap "hero" bloğuyla başlıyorsa (zengin cevap, 2026-12-11) sayfanın başlığı hero'dur (etiket, başlık, özet, öne
//   çıkanlar, butonlar); varsayılan başlık alanı gösterilmez

// Kurumsal ürün sayfalarındaki iletişim formunun seçenekleri (aynı metinler)
const FORM_SOURCES = ["Arama motoru", "Sosyal medya", "Tavsiye", "Diğer"];
const FORM_TITLE = "Detaylı bilgi için iletişime geçin";

// Formdaki ürün seçenekleri: cevaptaki ürün kartları, linkli bento kartları ve kaynaklar; yoksa sitedeki ürün sayfaları
function formProducts(answer: QodiAnswer): string[] {
  const titles = answer.blocks.flatMap((b) =>
    b.type === "productCards" || b.type === "sources"
      ? b.items.map((i) => i.title)
      : b.type === "bento"
        ? b.items.filter((i) => i.href?.startsWith("/urunler/")).map((i) => i.title)
        : []
  );
  const unique = [...new Set(titles)];
  return unique.length ? unique : SITE_PAGES.filter((p) => p.href.startsWith("/urunler/")).map((p) => p.title);
}

/** İletişim çağrısı cevapta yoksa en sona eklenir (akış sürerken eklenmez; cevabın kendi çağrısı henüz gelmemiş olabilir) */
const withCta = (answer: QodiAnswer, complete = true) =>
  !complete || answer.blocks.some((b) => b.type === "cta") ? answer.blocks : [...answer.blocks, QODI_CONTACT_CTA];

/** Cevabın sayfası: başlık (hero ya da varsayılan başlık alanı), bloklar ve not. Tam sayfa ve overlay'de ortak
 *  (kullanıcı isteği, 2026-12-11). build: oluşma animasyonu (overlay'de yeni gelen cevap; 2026-12-11): önce iskelet,
 *  hero ve bloklar geldikçe sırayla; aynı cevap yeniden açılınca hazır gelir */
export function AnswerArticle({
  answer,
  className,
  build,
}: {
  answer: QodiAnswer;
  className?: string;
  build?: BuildOptions;
}) {
  const blocks = withCta(answer, build?.complete ?? true);
  const { reveal, animate } = useAnswerBuild(blocks, build);
  // Hero gelene kadar iskelet; sonra kalan bloklar beklenirken altta "Sayfa hazırlanıyor"
  const waiting = animate && !reveal.instant;
  const heroPending = waiting && (blocks.length === 0 || reveal.shown === 0);
  const morePending = waiting && !heroPending && (reveal.shown < blocks.length || !build?.complete);
  const hasHero = blocks[0]?.type === "hero";
  // Kullanıcının sorduğu soru (sohbet kaydından; doğrudan açılan demo cevabında soru başlıkla aynı, gösterilmez)
  const question = answer.question !== answer.title && (
    <p className="font-mono text-xs leading-4 tracking-[0.02em] text-foreground-muted">Soru: {answer.question}</p>
  );
  return (
    // "Atla": oluşan bölümler yeniden bağlanır, animasyonsuz hazır gelir
    <article key={build?.skip ? "skip" : "build"} className={cn("flex flex-col", className)}>
      {heroPending ? (
        <HeroSkeleton />
      ) : hasHero ? (
        <div className="flex flex-col gap-10">
          <AnswerBlocks answer={{ blocks: blocks.slice(0, 1) }} density="page" reveal={reveal} />
          {question}
        </div>
      ) : (
        <header className="flex flex-col gap-4">
          <p className="text-sm leading-5 font-semibold text-primary">Qodi</p>
          <h1 className="text-[34px] leading-10 font-semibold tracking-[-1px] text-balance md:text-[44px] md:leading-[50px]">
            {answer.title}
          </h1>
          <p className="max-w-[680px] text-lg leading-7 tracking-[-0.2px] text-balance text-foreground-secondary">
            {answer.summary}
          </p>
          {question}
        </header>
      )}
      <div className="mt-10 flex flex-col gap-10 border-t border-secondary-border pt-10">
        <AnswerBlocks
          answer={{ blocks: hasHero ? blocks.slice(1) : blocks }}
          density="page"
          reveal={reveal}
          offset={hasHero ? 1 : 0}
        />
        {heroPending || morePending ? <BlockSkeleton /> : <QodiDisclaimer />}
      </div>
    </article>
  );
}

/** Cevabın altındaki iletişim formu (tam sayfa ve overlay). id: formun bölüm kimliği ("#iletisim") */
export function AnswerContactForm({ answer, id }: { answer: QodiAnswer; id: string }) {
  return (
    <ContactForm
      id={id}
      title={FORM_TITLE}
      products={formProducts(answer)}
      sources={FORM_SOURCES}
      captcha="/images/kurumsal/veri-servisleri/captcha.png"
    />
  );
}
