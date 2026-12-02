"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// Placeholder'da sırayla dönen örnek sorular: kullanıcının Matriks sitesinde merak edip arayabileceği kısa sorular
// (finans / piyasa sorusu değil; kullanıcı isteği). İlki Figma'daki metin.
// TODO: örnek sorular geçici; içerik ekibinin listesiyle değiştirilecek
const PLACEHOLDERS = [
  "Qodi’ye Matriks hakkında istediğinizi sor...",
  "Hangi ürün bana uygun?",
  "Matriks IQ’yu nasıl indiririm?",
  "Ücretsiz deneme nasıl başlar?",
  "Lisansımı nasıl yenilerim?",
  "Mobil uygulama hangi cihazlarda çalışır?",
  "Destek ekibine nasıl ulaşırım?",
  "Kurumsal çözümleriniz neler?",
  "Eğitim videoları nerede?",
];
// Daktilo efekti süreleri (ms): harf yazma, harf silme, tamamlanınca bekleme, silindikten sonra yeni soruya geçiş
const TYPE_SPEED = 45;
const DELETE_SPEED = 22;
const HOLD_DURATION = 2200;
const NEXT_DELAY = 300;

// Tıklayınca açılan Qodi sohbet sayfası (app/qodi). Bu kutu orada gösterilmez
const QODI_PATH = "/qodi";

// Kaydırma yönünün sayılması için en az bu kadar kaydırılmalı (navbar'daki REVEAL_TOLERANCE ile aynı)
const REVEAL_TOLERANCE = 6;

// Placeholder: soldan sağa solan yazı (Figma: Text Secondary → %53,178'de Text Dimmed)
const PLACEHOLDER_BG = "linear-gradient(90deg, var(--text-secondary) 0%, var(--text-dimmed) 53.178%)";

// Figma "Shadow Soft/Medium": 0 11 24 -9 %14 + 0 0 3 -1 %4 (#0A090B; en yakın token grey-1100 #0a0a0a)
const INPUT_SHADOW =
  "0 11px 24px -9px color-mix(in srgb, var(--color-grey-1100) 14%, transparent), 0 0 3px -1px color-mix(in srgb, var(--color-grey-1100) 4%, transparent)";

// Figma ikonları (microphone-01, arrow-up): 18px, 1,5px çizgi
function MicrophoneIcon() {
  return (
    <svg aria-hidden="true" width={18} height={18} viewBox="0 0 18 18" fill="none">
      <path
        d="M3.29842 8.38286C3.49779 9.75273 4.18371 11.005 5.23068 11.9107C6.27766 12.8163 7.61569 13.3147 9 13.3147M9 13.3147C10.3843 13.3147 11.7223 12.8163 12.7693 11.9107C13.8163 11.005 14.5022 9.75273 14.7016 8.38286M9 13.3147V16.2M9.00082 1.8C8.34612 1.8 7.71823 2.06008 7.25528 2.52303C6.79233 2.98597 6.53225 3.61387 6.53225 4.26857V7.56C6.53225 8.21471 6.79233 8.8426 7.25528 9.30554C7.71823 9.76849 8.34612 10.0286 9.00082 10.0286C9.65553 10.0286 10.2834 9.76849 10.7464 9.30554C11.2093 8.8426 11.4694 8.21471 11.4694 7.56V4.26857C11.4694 3.61387 11.2093 2.98597 10.7464 2.52303C10.2834 2.06008 9.65553 1.8 9.00082 1.8Z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg aria-hidden="true" width={18} height={18} viewBox="0 0 18 18" fill="none">
      <path d="M14.25 8L9 3L3.75 8M9 3V15" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// 36px yuvarlak buton görünümü (Figma "voice" / "sent"); kutunun tamamı tek bağlantı olduğu için yalnızca görsel
const ROUND_BUTTON = "grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color] duration-300";

/**
 * Qodi yapay zeka kutusu (kullanıcı isteği; Figma "Input" 6128:66218). Her sayfada ekranın altında sabit, ortalı
 * (en fazla 500px), 60px yükseklikte kutu: metin alanı, mikrofon ve gönder. Kutunun tamamı Qodi sohbet sayfasına
 * (/qodi; Figma 6123:65331) giden bir bağlantı; yazma orada yapılır. Sohbet sayfasının kendisinde gösterilmez.
 * - Navbar gibi: aşağı kaydırınca aşağı kayıp gizlenir, yukarı kaydırınca (ya da sayfanın en üstünde) geri gelir.
 * - Placeholder örnek soruları daktilo gibi sürekli yazıp siler. "/" tuşu sohbet sayfasını açar.
 * - Altındaki bölümün temasını alır (kullanıcı isteği): koyu bölümde Figma'daki koyu hali, açık bölümde (data-theme="inverse")
 *   aynı token'ların açık karşılıkları. Figma'da açık hali yok.
 * Navbar menüleri açılınca koyu katmanın altında kalır (z-index 90 < 99)
 */
export function QodiSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const onChatPage = pathname === QODI_PATH || pathname.startsWith(`${QODI_PATH}/`);
  const [hidden, setHidden] = useState(false);
  // Kutunun altındaki bölümün teması ("inverse" = açık)
  const [light, setLight] = useState(false);
  // Tema ölçülene kadar kutu görünmez (yoksa açık sayfada önce koyu çizilip açığa dönüyordu); sayfa açılışında ve sayfa
  // değişiminde renk geçişi yok, geçiş yalnızca kaydırırken bölüm değişince
  const [measured, setMeasured] = useState(false);
  const [instant, setInstant] = useState(true);
  const wrapperRef = useRef<HTMLDivElement>(null);
  // Daktilo placeholder: hangi örnekte olduğu, ekranda yazılı kısmı ve aşama (yazılıyor / bekliyor / siliniyor)
  const [ph, setPh] = useState<{ i: number; text: string; phase: "typing" | "hold" | "deleting" }>({
    i: 0,
    text: PLACEHOLDERS[0],
    phase: "hold",
  });
  const reduce = useReducedMotion();
  const shown = !hidden;

  // Navbar gibi: aşağı kaydırınca gizlen, yukarı kaydırınca (ya da en üstte) görün
  useEffect(() => {
    let anchorY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      if (y <= 8) {
        setHidden(false);
        anchorY = y;
      } else if (Math.abs(y - anchorY) >= REVEAL_TOLERANCE) {
        setHidden(y > anchorY);
        anchorY = y;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  // Altındaki bölümün teması: kutunun durduğu noktada (gizliyken de aynı yer; dış katman kaymaz), kutunun kendisi
  // dışındaki en üstteki öğenin en yakın data-theme atası ("inverse" = açık)
  const readTheme = () => {
    const wrap = wrapperRef.current?.getBoundingClientRect();
    if (!wrap) return null;
    const under = document
      .elementsFromPoint(wrap.left + wrap.width / 2, wrap.top + 30)
      .find((el) => !wrapperRef.current?.contains(el));
    return under?.closest("[data-theme]")?.getAttribute("data-theme") === "inverse";
  };

  // Sayfa açılınca / değişince: ekran boyanmadan önce ölç, geçişsiz uygula, sonra göster
  useLayoutEffect(() => {
    setInstant(true);
    const t = readTheme();
    if (t !== null) setLight(t);
    setMeasured(true);
    let f2 = 0;
    const f1 = requestAnimationFrame(() => {
      f2 = requestAnimationFrame(() => setInstant(false));
    });
    return () => {
      cancelAnimationFrame(f1);
      cancelAnimationFrame(f2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Kaydırınca ve boyut değişince yeniden bakılır (geçişli)
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const t = readTheme();
        if (t !== null) setLight(t);
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // "/" ile sohbet sayfasını aç (bir metin alanına yazılmıyorsa)
  useEffect(() => {
    if (onChatPage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      router.push(QODI_PATH);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onChatPage, router]);

  // Örnek sorular daktilo gibi sürekli yazılıp silinir (gizliyken durur). Hareket azaltılmışsa sorular bekleme süresi
  // sonunda doğrudan değişir
  const rotating = shown && !onChatPage;
  useEffect(() => {
    if (!rotating) return;
    const target = PLACEHOLDERS[ph.i];
    let delay: number;
    let next: typeof ph;
    if (reduce) {
      const i = (ph.i + 1) % PLACEHOLDERS.length;
      delay = HOLD_DURATION;
      next = { i, text: PLACEHOLDERS[i], phase: "hold" };
    } else if (ph.phase === "hold") {
      delay = HOLD_DURATION;
      next = { ...ph, phase: "deleting" };
    } else if (ph.phase === "deleting") {
      if (ph.text.length > 0) {
        delay = DELETE_SPEED;
        next = { ...ph, text: ph.text.slice(0, -1) };
      } else {
        delay = NEXT_DELAY;
        next = { i: (ph.i + 1) % PLACEHOLDERS.length, text: "", phase: "typing" };
      }
    } else if (ph.text.length < target.length) {
      delay = TYPE_SPEED;
      next = { ...ph, text: target.slice(0, ph.text.length + 1) };
    } else {
      delay = 0;
      next = { ...ph, phase: "hold" };
    }
    const id = window.setTimeout(() => setPh(next), delay);
    return () => window.clearTimeout(id);
  }, [rotating, ph, reduce]);

  if (onChatPage) return null;

  return (
    <div
      ref={wrapperRef}
      data-theme={light ? "inverse" : "default"}
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-90 flex justify-center px-4 pb-[max(16px,env(safe-area-inset-bottom))] text-foreground md:px-6 md:pb-6",
        !measured && "invisible",
        instant && "[&_*]:transition-none!"
      )}
    >
      {/* Gizlenince alt boşluğuyla birlikte ekranın altına kayar ve söner (navbar'daki geçişle aynı süre ve eğri) */}
      <div
        inert={!shown}
        className={
          "relative w-full max-w-[500px] transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none " +
          (shown ? "pointer-events-auto translate-y-0 opacity-100" : "translate-y-[calc(100%+40px)] opacity-0")
        }
      >
        {/* Figma: Background Muted zemin, 0,5px Primary Border, 12px iç boşluk, 8px aralık, 28px köşe */}
        <Link
          href={QODI_PATH}
          aria-label="Qodi’ye soru sorun"
          className="group flex h-15 w-full items-center gap-2 rounded-[28px] border-[0.5px] border-primary-border bg-background-muted p-3 transition-[background-color,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          style={{ boxShadow: INPUT_SHADOW }}
        >
          {/* Metin alanı (Figma "Text area": 6px iç boşluk, 15/20 Regular). Placeholder Figma'daki gibi soldan sağa solan
              yazı; örnek sorular daktilo gibi harf harf yazılıp silinir */}
          <span aria-hidden="true" className="relative h-8 min-w-0 flex-1 overflow-hidden">
            <span
              className="absolute inset-1.5 truncate bg-clip-text text-[15px] leading-5 tracking-[-0.15px] text-transparent"
              style={{ backgroundImage: PLACEHOLDER_BG }}
            >
              {ph.text}
            </span>
          </span>
          <span aria-hidden="true" className="flex shrink-0 items-center gap-2">
            <span className={`${ROUND_BUTTON} bg-(--color-grey-600-a25) text-foreground group-hover:brightness-125`}>
              <MicrophoneIcon />
            </span>
            {/* Ok her iki temada beyaz (Figma) */}
            <span className={`${ROUND_BUTTON} bg-primary text-(--color-white) group-hover:brightness-110`}>
              <ArrowUpIcon />
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}
