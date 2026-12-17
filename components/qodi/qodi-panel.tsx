"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileText, History } from "lucide-react";
import { AnswerBlocks, QodiDisclaimer, QodiThinking } from "@/components/qodi/answer-blocks";
import { isBuilt } from "@/components/qodi/answer-build";
import { QodiAnswerActions, QodiNavigateNotice, QodiStoppedNote } from "@/components/qodi/answer-actions";
import { QodiHistory } from "@/components/qodi/qodi-history";
import { ArrowUpIcon, ExpandIcon, PlusIcon, XIcon } from "@/components/qodi/icons";
import { useQodi, type QodiTurn } from "@/components/qodi/qodi-provider";
import { QodiUnavailable } from "@/components/qodi/qodi-unavailable";
import { chatBlocks, detailSummary, hasDetailPage } from "@/lib/qodi/answer-view";
import { getLenis } from "@/lib/scroll-control";
import { cn } from "@/lib/utils";

// Qodi yan paneli (kullanıcı isteği, 2026-12-09: "A seçeneği"). Kısa karttaki "Detaylı gör" ile ya da cevap uzunsa
// (mode "panel" / "page") açılır; sohbet burada sürer, önceki soru-cevaplar görünür.
// - Masaüstünde (1024px+) sayfanın üstüne değil yanına açılır (kullanıcı isteği, 2026-12-09; referans: Cloudflare
//   panelindeki AI paneli): sağa yaslı (kısa süre solda denendi, kullanıcı isteğiyle yine sağda; 2026-12-09), piyasa
//   şeridinin altından en alta 440px'lik sütun (şerit tam genişlikte panelin de üstünde kalır, panelin üst barı navbar
//   satırıyla aynı hizada; 2026-12-09); sayfa içeriği ve navbar satırı o kadar daralır (--qodi-panel-w: body'nin sağ
//   boşluğu, app/globals.css; navbar'ın sağı), sayfa kaydırılabilir ve tıklanabilir kalır. Sohbet kutusu havası olmasın diye gölge
//   ve yuvarlak köşe yok; solda ince çizgi, zemin Background Secondary.
//   Daha dar ekranda alttan açılan tam genişlik sayfa (bottom sheet): arkası hafif karartılır, arka sayfa kaymaz;
//   klavye açılınca klavyenin üstüne çıkar (visualViewport), altta safe-area boşluğu.
// - Üst bar: başlık (sohbetin ilk sorusu), "Yeni sohbet", büyüt (son cevabın tam sayfası: /qodi/cevap/[id]), kapat.
//   Büyüt, üç nokta menüsünün ("Tüm sohbetler") ve cevap sonundaki "Detaylandır ve sayfa oluştur" butonunun yerine geldi
//   (kullanıcı isteği, 2026-12-09)
// - Panel açıkken sitedeki Qodi kutusu gizlenir (giriş paneldeki kutudan)
// - role="dialog": açılınca odak paneldeki inputa gider, Esc kapatır; kapanınca odak sitedeki kutuya döner
//   (components/layout/qodi-search.tsx). Alttan açılan sayfada Tab panelin içinde döner. Kaydırma alanında
//   data-lenis-prevent.
// - Tema: açıldığı anda navbar'ın teması (koyu / açık, data-theme="inverse"); kaydırınca değişmez
// - Masaüstünde genişliği sol kenarındaki tutamaçla sürükleyerek ayarlanır (kullanıcı isteği, 2026-12-09): en az
//   PANEL_MIN, en çok PANEL_MAX ve sayfaya en az PAGE_MIN kalacak kadar; klavyede ok tuşları, çift tıklama varsayılana
//   döndürür. Genişlik bu tarayıcıda hatırlanır (localStorage)
// Katman: navbar (z-100) ve menüsünün (z-99) altında, Qodi kutusunun (z-90) üstünde
// - Sayfa değişince masaüstünde açık kalır (kullanıcı isteği, 2026-12-11; qodi-provider): paneldeki ürün kartları,
//   kaynaklar ve sayfa linkleri paneli kapatmaz, arkadaki sayfa değişir; sohbet ve kaydırma konumu korunur, panel yeniden
//   kaymaz (yalnızca ilk açılışta). Sonraki sorular o anki sayfanın adresi ve başlığıyla gider. /qodi sohbet sayfasında
//   (aynı sohbetler orada tam ekran) gizlenir, oradan çıkınca geri gelir
// - Üst bardaki "Geçmiş" ikonu (kullanıcı isteği, 2026-12-11) sohbetin üstünde geçmiş listesini açar
//   (components/qodi/qodi-history.tsx); altındaki sohbet ve kaydırma konumu korunur. Listeden sohbet açılınca, yeni sohbet
//   başlayınca ya da örnek soru sorulunca liste kapanır; Esc önce listeyi kapatır
// - Overlay (kullanıcı isteği, 2026-12-11; components/qodi/qodi-overlay.tsx): büyüt ve her sayfa / panel cevabının
//   altındaki "Sayfa olarak aç" kartı cevabı panelin solunda overlay olarak açar; overlay'de gösterilen cevabın kartı
//   vurgulu. Overlay açıkken panel yerinde ve aynı genişlikte kalır; "Sohbeti gizle" paneli sağa kaydırıp saklar (sayfa
//   düzeni değişmez). Telefonda alttan açılan sayfa tam ekran overlay'in üstünde açılır

// Sayfanın yanına yerleştiği genişlik (daha darda alttan açılan sayfa)
const DESKTOP = "(min-width: 1024px)";
const PANEL_WIDTH = 440;
// Sürükleyerek ayarlanan genişliğin sınırları ve klavyede bir adım (px)
const PANEL_MIN = 360;
const PANEL_MAX = 760;
const PAGE_MIN = 880;
const RESIZE_STEP = 24;
const WIDTH_KEY = "qodi-panel-width";

const clampWidth = (w: number, viewport: number) =>
  Math.round(Math.max(PANEL_MIN, Math.min(w, PANEL_MAX, viewport - PAGE_MIN)));

// Figma "Shadow Soft/Medium" (kutuyla aynı)
const SHADOW =
  "0 11px 24px -9px color-mix(in srgb, var(--color-grey-1100) 14%, transparent), 0 0 3px -1px color-mix(in srgb, var(--color-grey-1100) 4%, transparent)";

const ICON_BUTTON =
  "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-foreground-secondary transition-colors hover:bg-(--color-grey-600-a25) hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary";

function useDesktop() {
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
}

// Telefonda klavyenin kapladığı yükseklik (alt sayfa klavyenin üstünde dursun)
function useKeyboardInset(active: boolean) {
  const [inset, setInset] = useState(0);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!active || !vv) {
      setInset(0);
      return;
    }
    const update = () => setInset(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, [active]);
  return inset;
}

// Yanda açıkken sayfa içeriği panel kadar daralır; alttan açılan sayfada arka sayfa kaymaz
function usePageLayout(open: boolean, desktop: boolean, width: number) {
  useEffect(() => {
    if (!open || !desktop) return;
    const root = document.documentElement;
    root.style.setProperty("--qodi-panel-w", `${width}px`);
  }, [open, desktop, width]);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    if (desktop) return () => root.style.removeProperty("--qodi-panel-w");
    const lenis = getLenis();
    if (lenis) {
      lenis.stop();
      return () => lenis.start();
    }
    root.classList.add("overflow-hidden");
    return () => root.classList.remove("overflow-hidden");
  }, [open, desktop]);
}

export function QodiPanel() {
  const {
    turns,
    view,
    title,
    chatId,
    ask,
    newChat,
    loadChat,
    removeChat,
    clearHistory,
    close,
    overlay,
    openAnswer,
    chatHidden,
    building,
    stop,
    retry,
    navigation,
    cancelNavigate,
  } = useQodi();
  const pathname = usePathname();
  const open = view === "panel" && pathname !== "/qodi";
  const reduce = useReducedMotion();
  const desktop = useDesktop();
  const keyboard = useKeyboardInset(open && !desktop);
  // Overlay'deki "Sohbeti gizle": panel açık kalır (sayfa düzeni değişmez) ama sağa kayıp saklanır
  const hidden = desktop && chatHidden && !!overlay;
  // Yandaki panelin genişliği: kullanıcının seçtiği (sürükleyerek; bu tarayıcıda hatırlanır) pencereye sığacak kadar
  // sınırlanır; pencere daralıp genişleyince seçilen genişlik kaybolmaz
  const [preferred, setPreferred] = useState(PANEL_WIDTH);
  const [viewport, setViewport] = useState(1440);
  const [resizing, setResizing] = useState(false);
  useEffect(() => {
    const saved = Number(localStorage.getItem(WIDTH_KEY));
    if (saved) setPreferred(saved);
    const sync = () => setViewport(window.innerWidth);
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);
  const width = clampWidth(preferred, viewport);
  const saveWidth = (w: number) => {
    const next = clampWidth(w, window.innerWidth);
    setPreferred(next);
    localStorage.setItem(WIDTH_KEY, String(next));
  };
  usePageLayout(open, desktop, width);

  // Sol kenardaki tutamaç: sürüklerken genişlik imlece göre; sayfa ve navbar geçişsiz izler (html.qodi-resizing)
  const startResize = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const handle = e.currentTarget;
    handle.setPointerCapture(e.pointerId);
    const root = document.documentElement;
    root.classList.add("qodi-resizing");
    setResizing(true);
    let latest = width;
    const move = (ev: PointerEvent) => {
      latest = clampWidth(window.innerWidth - ev.clientX, window.innerWidth);
      setPreferred(latest);
    };
    const end = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
      root.classList.remove("qodi-resizing");
      setResizing(false);
      saveWidth(latest);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  };
  // Klavye: sol ok genişletir, sağ ok daraltır; Home / End en dar / en geniş
  const resizeByKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const next =
      e.key === "ArrowLeft"
        ? width + RESIZE_STEP
        : e.key === "ArrowRight"
          ? width - RESIZE_STEP
          : e.key === "Home"
            ? PANEL_MIN
            : e.key === "End"
              ? PANEL_MAX
              : null;
    if (next === null) return;
    e.preventDefault();
    saveWidth(next);
  };
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [light, setLight] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const last = turns.at(-1);
  // Cevap hazırlanıyor (gönder yerine "Durdur")
  const preparing = last?.status === "loading" || last?.status === "streaming";
  // Büyüt: detaylı sayfası olan son cevabın sayfası (sohbettekiyle aynı içerikli kısa cevaplar ve yönlendirmeler hariç;
  // kullanıcı isteği, 2026-12-11)
  const lastAnswer = [...turns]
    .reverse()
    .find((t) => t.status === "done" && t.answer && hasDetailPage(t.answer))?.answer;

  // Açılırken: navbar'ın o anki teması (panel sitenin parçası gibi navbar'la aynı tonda), odak inputa
  useLayoutEffect(() => {
    if (!open) return;
    setLight(document.querySelector("header")?.getAttribute("data-theme") === "inverse");
    const id = requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, [open, desktop]);

  // Yeni mesajda en alta
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [turns.length, last?.status, reduce]);

  // Esc kapatır (geçmiş açıksa önce onu)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (historyOpen) setHistoryOpen(false);
      else close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, historyOpen]);

  // Panel kapanınca geçmiş listesi de kapanır (yeniden açılınca sohbet görünür)
  useEffect(() => {
    if (!open) setHistoryOpen(false);
  }, [open]);

  // Odak panelin içinde döner
  const trapFocus = (e: KeyboardEvent<HTMLDivElement>) => {
    if (desktop || e.key !== "Tab" || !panelRef.current) return;
    const items = [
      ...panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ),
    ].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const lastItem = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      lastItem.focus();
    } else if (!e.shiftKey && document.activeElement === lastItem) {
      e.preventDefault();
      first.focus();
    }
  };

  const askHere = (question: string) =>
    ask(question, { pathname, pageTitle: document.title.replace(/\s+—\s+Matriks$/, "") || undefined });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const question = value.trim();
    if (!question) return;
    askHere(question);
    setValue("");
  };

  const startNew = () => {
    newChat();
    setHistoryOpen(false);
    setValue("");
    inputRef.current?.focus();
  };

  const focusInput = () => requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));

  const motionProps = reduce
    ? { initial: false as const, animate: { x: 0, y: 0 }, exit: { opacity: 0, transition: { duration: 0 } } }
    : desktop
      ? { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } }
      : { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } };

  return (
    <AnimatePresence>
      {open && (
        <div key="qodi-panel" data-qodi-layer data-theme={light ? "inverse" : "default"} className="text-foreground">
          {/* Alttan açılan sayfada arka katman: hafif karartma, tıklayınca kapanır (yandayken yok: sayfa kullanılabilir) */}
          {!desktop && (
            <motion.div
              aria-hidden="true"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className={cn("fixed inset-0", overlay ? "z-102" : "z-94")}
              style={{ backgroundColor: "color-mix(in srgb, var(--color-grey-1100) 40%, transparent)" }}
            />
          )}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal={!desktop}
            aria-labelledby="qodi-panel-title"
            onKeyDown={trapFocus}
            {...motionProps}
            {...(hidden ? { animate: { x: "100%" } } : {})}
            inert={hidden}
            transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "fixed flex flex-col",
              // Telefonda overlay (z-101) açıkken alttan açılan sayfa onun üstünde
              overlay && !desktop ? "z-103" : "z-95",
              desktop
                ? // Piyasa şeridinin altından başlar (navbar satırıyla aynı hizada); şerit kalkınca en üstte
                  "top-(--ticker-offset,0px) right-0 bottom-0 border-l border-secondary-border bg-background-secondary transition-[top] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                : "inset-x-0 bg-background max-h-[calc(100dvh-var(--nav-offset)-16px)] min-h-[60dvh] rounded-t-[28px] border-t border-secondary-border pb-[env(safe-area-inset-bottom)]"
            )}
            style={desktop ? { width } : { bottom: keyboard, boxShadow: SHADOW }}
          >
            {/* Genişlik tutamacı (yalnızca yandayken): sol kenarda 12px'lik görünmez alan; üstüne gelince / sürüklerken
                kenarda mavi çizgi */}
            {desktop && (
              <div
                role="separator"
                aria-orientation="vertical"
                aria-label="Panel genişliği"
                aria-valuenow={width}
                aria-valuemin={PANEL_MIN}
                aria-valuemax={PANEL_MAX}
                tabIndex={0}
                title="Genişliği ayarlamak için sürükleyin"
                onPointerDown={startResize}
                onKeyDown={resizeByKey}
                onDoubleClick={() => saveWidth(PANEL_WIDTH)}
                className="group absolute inset-y-0 -left-1.5 z-10 w-3 cursor-col-resize touch-none outline-none"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100",
                    resizing && "opacity-100"
                  )}
                />
              </div>
            )}
            {/* Üst bar */}
            <div
              className={cn(
                "flex shrink-0 items-center gap-1 border-b border-secondary-border ps-5 pe-3",
                // Yandayken navbar satırıyla aynı yükseklikte
                desktop ? "h-16" : "h-14"
              )}
            >
              <h2
                id="qodi-panel-title"
                className="min-w-0 flex-1 truncate text-[15px] leading-5 font-semibold tracking-[-0.15px]"
              >
                {historyOpen ? "Sohbet geçmişi" : title}
              </h2>
              <button
                type="button"
                onClick={() => setHistoryOpen((o) => !o)}
                aria-pressed={historyOpen}
                aria-label="Geçmiş"
                title="Geçmiş"
                className={cn(ICON_BUTTON, historyOpen && "bg-(--color-grey-600-a25) text-foreground")}
              >
                <History aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                onClick={startNew}
                aria-label="Yeni sohbet"
                title="Yeni sohbet"
                className={ICON_BUTTON}
              >
                {/* Sade artı (kullanıcı isteği, 2026-12-09; önceden kalemli yeni sohbet ikonu) */}
                <PlusIcon />
              </button>
              {lastAnswer ? (
                <button
                  type="button"
                  onClick={() => openAnswer(lastAnswer.id)}
                  aria-label="Büyüt: cevabı sayfa olarak aç"
                  title="Büyüt"
                  className={cn(ICON_BUTTON, overlay?.id === lastAnswer.id && "text-primary")}
                >
                  <ExpandIcon />
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-label="Büyüt"
                  title="Büyüt"
                  className={cn(
                    ICON_BUTTON,
                    "cursor-default opacity-40 hover:bg-transparent hover:text-foreground-secondary"
                  )}
                >
                  <ExpandIcon />
                </button>
              )}
              <button type="button" onClick={close} aria-label="Kapat" className={ICON_BUTTON}>
                <XIcon />
              </button>
            </div>

            {/* Sohbet ve girdi; geçmiş listesi bunların üstüne gelir (sohbet altta korunur) */}
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div inert={historyOpen} className="flex min-h-0 flex-1 flex-col">
                {/* Sohbet */}
                <div
                  ref={bodyRef}
                  data-lenis-prevent
                  aria-live="polite"
                  className="qodi-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5"
                >
                  {turns.length === 0 ? (
                    <p className="pt-6 text-center text-[15px] leading-5 tracking-[-0.15px] text-foreground-secondary">
                      Matriks hakkında merak ettiklerini Qodi’ye sor...
                    </p>
                  ) : (
                    <div className="flex flex-col gap-6">
                      {turns.map((t, i) => (
                        <div key={i} className="flex flex-col items-end gap-4">
                          {/* Soru: /qodi'deki mavi balon */}
                          <p className="max-w-[85%] rounded-[20px_20px_4px_20px] border-t border-(--color-blue-600-a5) bg-(--color-blue-600-a15) px-3.5 py-2.5 text-sm leading-[21px] font-medium tracking-[-0.14px] break-words whitespace-pre-wrap text-primary-strong">
                            {t.question}
                          </p>
                          <div className="w-full">
                            {t.status === "loading" && <QodiThinking />}
                            {t.status === "error" && <QodiUnavailable question={t.question} onRetry={() => retry(t)} />}
                            {t.status === "stopped" && !t.answer?.blocks.length && <QodiStoppedNote />}
                            {t.status !== "loading" &&
                              t.status !== "error" &&
                              !!t.answer?.blocks.length &&
                              (t.answer.blocks[0]?.type === "navigate" ? (
                                // Yönlendirme: geri sayım ve "İptal"; sonra sayfanın bağlantısı (2026-12-11)
                                <QodiNavigateNotice
                                  answer={t.answer}
                                  navigation={navigation?.runId === t.runId ? navigation : null}
                                  onCancel={cancelNavigate}
                                />
                              ) : (
                                <TurnAnswer
                                  turn={t}
                                  active={overlay?.id === t.answer.id}
                                  building={building === t.answer.id}
                                  onOpen={() => openAnswer(t.answer!.id)}
                                />
                              ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Input (sitedeki kutunun görünümü) */}
                <form onSubmit={submit} className="shrink-0 px-4 pt-2 pb-4">
                  <div className="flex h-14 items-center gap-2 rounded-[28px] border-[0.5px] border-primary-border bg-background-muted py-2.5 ps-4 pe-2.5 transition-colors focus-within:border-primary">
                    <input
                      ref={inputRef}
                      type="text"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      placeholder="Qodi’ye Matriks hakkında istediğinizi sor..."
                      aria-label="Qodi’ye soru sorun"
                      autoComplete="off"
                      enterKeyHint="send"
                      className="h-full min-w-0 flex-1 bg-transparent text-[15px] leading-5 tracking-[-0.15px] text-foreground outline-none placeholder:text-foreground-muted"
                    />
                    {preparing ? (
                      // Cevap hazırlanırken "Durdur" (/qodi'deki gibi: Primary zemin, beyaz kare; 2026-12-11)
                      <button
                        type="button"
                        onClick={stop}
                        aria-label="Durdur"
                        title="Durdur"
                        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-primary transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span aria-hidden="true" className="size-3 rounded-[3px] bg-(--color-white)" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        aria-label="Gönder"
                        disabled={!value.trim()}
                        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-(--color-white) transition-opacity hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-40"
                      >
                        <ArrowUpIcon />
                      </button>
                    )}
                  </div>
                </form>
              </div>
              {historyOpen && (
                <QodiHistory
                  activeId={turns.length ? chatId : ""}
                  onOpen={(id) => {
                    loadChat(id);
                    setHistoryOpen(false);
                    focusInput();
                  }}
                  onAsk={(q) => {
                    newChat();
                    askHere(q);
                    setHistoryOpen(false);
                  }}
                  onDelete={removeChat}
                  onClear={clearHistory}
                  className={cn("absolute inset-0", desktop ? "bg-background-secondary" : "bg-background")}
                />
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** Paneldeki sayfa / panel cevabının altındaki "Sayfa olarak aç" kartı (2026-12-11): cevabı overlay'de açar; overlay'de
 *  gösterilen cevabın kartı vurgulu */
/** Paneldeki cevap: bloklar oluşarak gelir (kullanıcı isteği, 2026-12-11; bu oturumda sorulanlarda bir kez), bitince
 *  "Sayfa olarak aç" kartı ve not. Overlay bu cevabı oluştururken kart "Oluşturuluyor" gösterir */
function TurnAnswer({
  turn,
  active,
  building,
  onOpen,
}: {
  turn: QodiTurn;
  active: boolean;
  building: boolean;
  onOpen: () => void;
}) {
  const full = turn.answer!;
  // Sohbette yalnızca yazı; tablo, görsel, kart gibi detaylar sayfada (lib/qodi/answer-view.ts; 2026-12-11)
  const answer = { ...full, blocks: chatBlocks(full) };
  const detail = hasDetailPage(full);
  const [buildingHere, setBuildingHere] = useState(false);
  const ready = turn.status === "done" && !buildingHere;
  const stopped = turn.status === "stopped";
  return (
    <div className="flex flex-col gap-4">
      {/* Kısa kartla aynı boyutlar: başlık 15px, metin 14px (kullanıcı isteği, 2026-12-09; önceden 18 / 16px) */}
      {/* Linkler paneli kapatmaz (2026-12-11) */}
      <AnswerBlocks
        answer={answer}
        density="compact"
        build={{
          key: turn.runId ? `chat:${turn.runId}` : undefined,
          complete: turn.status !== "streaming",
          // Durdurulunca gelen kısım hemen gösterilir
          skip: stopped,
          onBuilding: setBuildingHere,
        }}
      />
      {stopped && <QodiStoppedNote />}
      {detail && !stopped && (ready || active || building) && (
        <OpenAsPage
          title={full.title}
          detail={detailSummary(full)}
          created={!turn.runId || isBuilt(`page:${turn.runId}`)}
          active={active}
          building={building}
          onOpen={onOpen}
        />
      )}
      {ready && (
        <>
          <QodiDisclaimer />
          {/* Kopyala, beğen / beğenme (/qodi sohbetindekinin aynısı; 2026-12-11) */}
          <QodiAnswerActions answer={answer} />
        </>
      )}
    </div>
  );
}

/** Detaylı sayfası olan cevabın altındaki kart (kullanıcı isteği, 2026-12-11): sayfa henüz oluşmadıysa "Detaylı sayfa
 *  oluşturayım mı?" diye sorar ve sayfada neler olduğunu söyler; kartın tamamı (sağda büyüt ikonu) tıklanınca sayfa
 *  overlay'de oluşur. Oluştuktan sonra
 *  "Sayfa olarak aç"; overlay'de gösterilen cevabın kartı vurgulu */
function OpenAsPage({
  title,
  detail,
  created,
  active,
  building,
  onOpen,
}: {
  title: string;
  detail: string;
  created: boolean;
  active: boolean;
  building?: boolean;
  onOpen: () => void;
}) {
  // Henüz oluşmamış sayfa: aynı kart, soru ve sayfadaki içerikle; sağdaki büyüt ikonu yeterli (mavi "Sayfa oluştur"
  // butonu kaldırıldı; kullanıcı isteği, 2026-12-11)
  const offer = !created && !active && !building;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={offer ? `Detaylı sayfa oluştur: ${title}` : undefined}
      aria-current={active ? "true" : undefined}
      className={cn(
        "group flex w-full cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        active
          ? "border-primary bg-(--color-blue-600-a15)"
          : "border-secondary-border bg-background hover:bg-background-muted"
      )}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-[10px]",
          active ? "bg-primary text-(--color-white)" : "bg-background-muted text-foreground-secondary"
        )}
      >
        <FileText aria-hidden="true" className="size-4" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={cn("text-[13px] leading-[18px] font-semibold tracking-[-0.13px]", !offer && "truncate")}>
          {offer ? "Detaylı sayfa oluşturayım mı?" : title}
        </span>
        <span className="text-xs leading-4 tracking-[-0.12px] text-foreground-secondary">
          {offer ? (
            `Sayfada ayrıca ${detail} var.`
          ) : building ? (
            <span role="status" className="flex items-center gap-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/qodi/loading.svg"
                alt=""
                width={12}
                height={12}
                className="size-3 animate-spin [animation-duration:1.6s] motion-reduce:animate-none"
              />
              Oluşturuluyor
            </span>
          ) : active ? (
            "Sayfada gösteriliyor"
          ) : (
            "Sayfa olarak aç"
          )}
        </span>
      </span>
      <span className={cn("shrink-0", active ? "text-primary" : "text-foreground-muted group-hover:text-foreground")}>
        <ExpandIcon />
      </span>
    </button>
  );
}
