"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { QodiPopover, type PopoverPlacement } from "@/components/qodi/qodi-popover";
import { useQodi } from "@/components/qodi/qodi-provider";
import { DEFAULT_QUESTION, sectionQuestion } from "@/lib/qodi/section-questions";
import { QODI_VOICE_ENABLED } from "@/lib/qodi/flags";
import type { QodiContext } from "@/lib/qodi/types";
import { cn } from "@/lib/utils";

// Daktilo efekti süreleri (ms): harf yazma, harf silme
const TYPE_SPEED = 40;
const DELETE_SPEED = 18;

// Qodi sohbet sayfası (app/qodi): bu kutu orada gösterilmez (cevap sayfalarında, /qodi/cevap/..., gösterilir)
const QODI_PATH = "/qodi";

// Ana sayfada kutu bu kadar kaydırılana kadar hero'daki yerinde durur, sonra ekranın altına iner
const DOCK_LIMIT = 8;
// Hero'dan alta (ve geri) iniş süresi (ms)
const DOCK_DURATION = 700;

// Kısa cevap kartı: kutuyla arasındaki boşluk, ekran kenarı payı, kartın altta açılması için gereken en az yükseklik
const POPOVER_GAP = 12;
const POPOVER_MARGIN = 16;
const POPOVER_MIN_BELOW = 260;

// Placeholder: soldan sağa solan yazı (Figma: Text Secondary → %53,178'de Text Dimmed)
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
      <path
        d="M14.25 8L9 3L3.75 8M9 3V15"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// 36px yuvarlak buton görünümü (Figma "voice" / "sent")
const ROUND_BUTTON =
  "grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,color] duration-300";

/** Kutunun altındaki bölümün başlığı (Qodi'ye bağlam olarak): o noktadaki bölümün ilk h1 / h2'si */
function sectionTitleAt(x: number, y: number, exclude: HTMLElement | null) {
  const el = document.elementsFromPoint(x, y).find((e) => !exclude?.contains(e));
  const heading = el?.closest("section")?.querySelector("h1, h2");
  return heading?.textContent?.replace(/\s+/g, " ").trim() || undefined;
}

/**
 * Qodi yapay zeka kutusu (kullanıcı isteği; Figma "Input" 6128:66218). Her sayfada ekranın altında sabit, ortalı
 * (en fazla 540px), 56px yükseklikte hap şeklinde kutu (Figma "Input" 6694:32157, 2026-12-09 güncellemesi): metin alanı,
 * mikrofon ve gönder. /qodi sohbet sayfasında gösterilmez.
 * - Gerçek bir input (kullanıcı isteği, 2026-12-09: "A seçeneği"; önceden /qodi'ye giden bağlantıydı). Gönderilen soru
 *   sayfa adresi, sayfa başlığı ve kutunun altındaki bölümle birlikte Qodi'ye sorulur (components/qodi/qodi-provider);
 *   cevap kutuya bağlı kısa kartta açılır (components/qodi/qodi-popover). Mikrofon şimdilik yalnızca görsel.
 * - Kart açıkken kutunun yeri ve teması dondurulur (zıplamaz), arka sayfa kaymaz.
 * - Placeholder'da kutunun üstünde durduğu bölüme özel soru (kullanıcı isteği, 2026-12-09; önceden örnek sorular sırayla
 *   dönüyordu; lib/qodi/section-questions.ts): bölüm değişince eski soru silinip yenisi daktiloyla yazılır. Kutu boşken
 *   gönderilirse bu soru sorulur. "/" tuşu kutuya odaklanır.
 * - Her bölümde açık tema (kullanıcı isteği, 2026-12-14; Figma 5517:53894 "Input" 6694:32157): Background Secondary
 *   zemin, Secondary Border, Text Secondary placeholder. Önceden altındaki bölümün temasını alıyordu (koyu bölümde koyu).
 * - Ana sayfada (kullanıcı isteği, 2026-12-09; Figma 5517:53894): sayfanın en üstündeyken hero'daki yerine
 *   ([data-qodi-dock]) oturur ve Figma'daki gibi açık temadadır; kaydırınca ekranın altına iner ve orada sabit kalır.
 *   Kaydırma yönüne göre gizlenme yok (kullanıcı isteği, 2026-12-09: hiçbir sayfada).
 * Navbar menüleri açılınca koyu katmanın altında kalır (z-index 90 < 99)
 */
export function QodiSearch() {
  const pathname = usePathname();
  const onChatPage = pathname === QODI_PATH;
  const { ask, view, close, turns, openPanel } = useQodi();
  // Kısa kart açıkken kutunun yeri ve teması yeniden ölçülmez (yan panel açıkken kutu gizli; sayfa kayar, ölçüm sürer)
  const openRef = useRef(false);
  openRef.current = view === "popover";
  // Kutunun yeri ölçülene kadar görünmez; sayfa açılışında ve sayfa değişiminde geçiş yok
  const [measured, setMeasured] = useState(false);
  const [instant, setInstant] = useState(true);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Sayfada hero yeri var mı (ana sayfa) ve kutu şu an orada mı: oradaysa alttaki yerinden hero'daki yerine kayma miktarı
  const [hasDock, setHasDock] = useState(false);
  const [dock, setDock] = useState<{ x: number; y: number } | null>(null);
  const [value, setValue] = useState("");
  // Kısa cevap kartının yeri (kutunun altı / üstü) ve en fazla yüksekliği
  const [placement, setPlacement] = useState<{ side: PopoverPlacement; max: number }>({ side: "above", max: 400 });
  // Placeholder: kutunun altındaki bölümün sorusu (hedef) ve ekranda yazılı kısmı (daktilo)
  const [question, setQuestion] = useState(DEFAULT_QUESTION);
  const [typed, setTyped] = useState("");
  const reduce = useReducedMotion();

  // Kutunun altındaki bölümün sorusu (ana sayfada kutu hero'dayken hero'nun sorusu)
  const readQuestion = () => {
    const wrap = wrapperRef.current?.getBoundingClientRect();
    if (!wrap) return;
    const hero = !!document.querySelector("[data-qodi-dock]") && window.scrollY <= DOCK_LIMIT;
    const under = document
      .elementsFromPoint(wrap.left + wrap.width / 2, wrap.top + 30)
      .find((el) => !wrapperRef.current?.contains(el));
    const pageHeading = document.querySelector("main h1")?.textContent?.replace(/\s+/g, " ").trim();
    setQuestion(sectionQuestion(pathname, under, { hero, pageHeading }));
  };

  // Ana sayfa: en üstteyken (en fazla DOCK_LIMIT kaydırılmışken) kutu hero'daki yerine kaydırılır. Kutunun alttaki yeri
  // (dönüşümsüz) dış katmana göre offsetLeft / offsetTop'tan hesaplanır
  const measureDock = () => {
    if (openRef.current) return;
    const slot = document.querySelector<HTMLElement>("[data-qodi-dock]");
    const wrap = wrapperRef.current;
    const box = boxRef.current;
    setHasDock(!!slot);
    if (!slot || !wrap || !box || window.scrollY > DOCK_LIMIT) {
      setDock(null);
      return;
    }
    const s = slot.getBoundingClientRect();
    const w = wrap.getBoundingClientRect();
    const x = Math.round(s.left + (s.width - box.offsetWidth) / 2 - (w.left + box.offsetLeft));
    const y = Math.round(s.top - (w.top + box.offsetTop));
    setDock((d) => (d && d.x === x && d.y === y ? d : { x, y }));
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measureDock);
    };
    // Hero metni yazı tipi yüklenince / ekran değişince yer değiştirebilir
    const slot = document.querySelector<HTMLElement>("[data-qodi-dock]");
    const ro = new ResizeObserver(update);
    if (slot?.parentElement) ro.observe(slot.parentElement);
    document.fonts?.ready.then(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Sayfa açılınca / değişince: ekran boyanmadan önce ölç, geçişsiz uygula, sonra göster
  useLayoutEffect(() => {
    setInstant(true);
    measureDock();
    readQuestion();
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
        if (openRef.current) return;
        readQuestion();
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

  // Kart kutunun o anki yerine göre: hero'dayken ve altında yeterli yer varsa altında, değilse üstünde. Yüksekliği
  // navbar ile ekranın altı arasındaki boşlukla sınırlı
  const place = () => {
    const box = boxRef.current?.getBoundingClientRect();
    if (!box) return;
    const navBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 64;
    const below = window.innerHeight - box.bottom - POPOVER_GAP - POPOVER_MARGIN;
    const above = box.top - navBottom - POPOVER_GAP - POPOVER_MARGIN;
    const side: PopoverPlacement = dock && below >= POPOVER_MIN_BELOW ? "below" : "above";
    setPlacement({ side, max: Math.max(160, Math.round(side === "below" ? below : above)) });
  };

  // Kart açıkken: ekran boyutu değişince yeri yeniden hesaplanır; Esc ve kutu / kart dışına tıklama kapatır
  useEffect(() => {
    if (view !== "popover") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      inputRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) close();
    };
    window.addEventListener("resize", place);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, close, dock]);

  // Panel kapanınca odak kutuya döner (sayfa değişmediyse). Dokunmatik ekranda dönmez: klavye kendiliğinden açılmasın
  const prevView = useRef(view);
  const prevPath = useRef(pathname);
  useEffect(() => {
    if (
      prevView.current === "panel" &&
      view === "closed" &&
      prevPath.current === pathname &&
      !window.matchMedia("(pointer: coarse)").matches
    ) {
      inputRef.current?.focus({ preventScroll: true });
    }
    prevView.current = view;
    prevPath.current = pathname;
  }, [view, pathname]);

  // "/" ile kutuya odaklan (bir metin alanına yazılmıyorsa)
  useEffect(() => {
    if (onChatPage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onChatPage]);

  // Telefonda sohbet sürüyorsa kutuya dokununca aynı sohbet alttan açılan panelde açılır (sayfa değişince panel kapanır,
  // sohbet kalır; kullanıcı isteği, 2026-12-11). Masaüstünde kutu her zamanki gibi
  const resumeChat = () => {
    if (!turns.length || view !== "closed" || window.matchMedia("(min-width: 1024px)").matches) return false;
    inputRef.current?.blur();
    openPanel();
    return true;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Kutu boşsa placeholder'daki bölüm sorusu sorulur
    const typedValue = value.trim();
    const asked = typedValue || (question !== DEFAULT_QUESTION ? question : "");
    if (!asked) return;
    const box = boxRef.current?.getBoundingClientRect();
    const context: QodiContext = {
      pathname,
      pageTitle: document.title.replace(/\s+—\s+Matriks$/, "") || undefined,
      section: box ? sectionTitleAt(box.left + box.width / 2, box.top + box.height / 2, wrapperRef.current) : undefined,
    };
    place();
    ask(asked, context);
    setValue("");
  };

  // Placeholder hedef soruya daktiloyla ulaşır: hedefle başlamıyorsa harf harf silinir, sonra yazılır. Hareket
  // azaltılmışsa doğrudan değişir
  const rotating = !onChatPage && !value;
  useEffect(() => {
    if (!rotating || typed === question) return;
    if (reduce) {
      setTyped(question);
      return;
    }
    const typing = question.startsWith(typed);
    const id = window.setTimeout(
      () => setTyped(typing ? question.slice(0, typed.length + 1) : typed.slice(0, -1)),
      typing ? TYPE_SPEED : DELETE_SPEED
    );
    return () => window.clearTimeout(id);
  }, [rotating, typed, question, reduce]);

  if (onChatPage) return null;

  return (
    <div
      ref={wrapperRef}
      data-qodi-layer
      // Her bölümde açık tema (Figma 6694:32157; kullanıcı isteği, 2026-12-14)
      data-theme="inverse"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-90 flex justify-center px-4 pb-[max(16px,env(safe-area-inset-bottom))] text-foreground md:px-6 md:pb-6",
        !measured && "invisible",
        instant && "[&_*]:transition-none!"
      )}
    >
      {/* Ana sayfanın en üstündeyken hero'daki yerine kaydırılır (style translate); hero ile alt arasında geçişli */}
      <div
        ref={boxRef}
        inert={view === "panel"}
        className={cn(
          // Figma'daki genişlik 540px (2026-12-14; önceden 580px)
          "relative w-full max-w-[540px] transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          // Yan panel açıkken gizli: giriş paneldeki kutudan (kullanıcı isteği, 2026-12-09); yeri değişmez
          view === "panel" ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"
        )}
        style={
          hasDock
            ? { translate: dock ? `${dock.x}px ${dock.y}px` : "0 0", transitionDuration: `${DOCK_DURATION}ms` }
            : undefined
        }
      >
        <QodiPopover id="qodi-cevap" placement={placement.side} maxHeight={placement.max} />
        {/* Figma (6694:32157): Background Secondary zemin, 0,5px Secondary Border, solda 16px sağda 12px iç boşluk, 12px
            aralık, tam yuvarlak. Odakta kenarlık marka mavisi */}
        <form
          role="search"
          aria-label="Qodi"
          onSubmit={submit}
          className="flex h-14 w-full items-center gap-3 rounded-full border-[0.5px] border-secondary-border bg-background-secondary py-3 ps-4 pe-3 transition-[background-color,border-color] duration-300 focus-within:border-primary"
          style={{ boxShadow: INPUT_SHADOW }}
        >
          {/* Metin alanı (Figma: 14/19 Medium, placeholder Text Secondary). Kutu boşken örnek sorular daktilo gibi harf
              harf yazılıp silinir */}
          <div className="relative h-8 min-w-0 flex-1 overflow-hidden">
            {!value && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 truncate text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-secondary"
              >
                {typed}
              </span>
            )}
            <input
              ref={inputRef}
              type="text"
              name="q"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              // Telefonda süren sohbet varsa dokununca o açılır (klavye açılmaz)
              onPointerDown={(e) => {
                if (resumeChat()) e.preventDefault();
              }}
              autoComplete="off"
              enterKeyHint="send"
              aria-label="Qodi’ye soru sorun"
              aria-controls="qodi-cevap"
              aria-expanded={view === "popover"}
              className="absolute inset-0 size-full bg-transparent text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground outline-none"
            />
          </div>
          <span className="flex shrink-0 items-center gap-2">
            {/* Mikrofon şimdilik yalnızca görsel; gerçek ses tanıma yokken gizli (bayrak: lib/qodi/flags.ts, 2026-12-11) */}
            {QODI_VOICE_ENABLED && (
              <span aria-hidden="true" className={`${ROUND_BUTTON} bg-(--color-grey-600-a25) text-foreground`}>
                <MicrophoneIcon />
              </span>
            )}
            {/* Ok her iki temada beyaz (Figma) */}
            <button
              type="submit"
              aria-label="Gönder"
              className={`${ROUND_BUTTON} cursor-pointer bg-primary text-(--color-white) hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
            >
              <ArrowUpIcon />
            </button>
          </span>
        </form>
      </div>
    </div>
  );
}
