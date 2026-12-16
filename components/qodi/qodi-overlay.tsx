"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Link2, PanelRightClose, PanelRightOpen } from "lucide-react";
import { AnswerArticle, AnswerContactForm } from "@/components/qodi/answer-page";
import { ArrowUpIcon, XIcon } from "@/components/qodi/icons";
import { useQodi } from "@/components/qodi/qodi-provider";
import { hasDetailPage } from "@/lib/qodi/answer-view";
import { findStoredAnswer } from "@/lib/qodi/chat-store";
import { getLenis } from "@/lib/scroll-control";
import type { QodiAnswer } from "@/lib/qodi/types";
import { cn } from "@/lib/utils";

// Büyütülen Qodi cevabı: yan panelin solunda overlay / canvas (kullanıcı isteği, 2026-12-11).
// - Site içinden açılınca (paneldeki "Sayfa olarak aç" ya da büyüt) adres /qodi/cevap/[id] olur, arkadaki sayfa değişmez
//   (app/@qodi intercepting route'u QodiOverlayRoute ile cevabı bildirir). Doğrudan açılan link ve yenileme tam sayfa
//   cevabı gösterir; içerik ikisinde ortak (AnswerArticle).
// - Masaüstü (1024px+): sayfanın içerik alanını (panelin solundaki alanın tamamı) kenarlardan 12px boşluklu, yuvarlak
//   köşeli büyük kart olarak kaplar; arkası karartılır. Panel ile aynı üst hizadan başlar (piyasa şeridinin altı); navbar
//   satırı overlay açıkken soluklaşıp gizlenir ve tıklanamaz (app/globals.css html.qodi-overlay-open), şerit kalır.
//   Sağdaki panel kapanmaz, aynı genişlikte kalır; panelin genişliği sürüklenince overlay de daralıp genişler
//   (--qodi-panel-w). Katman: karartma ve kart z-96, panel z-95, navbar z-100 (gizli).
// - Üst bar: solda cevap başlığı ve birden fazla sayfa cevabı varsa önceki / sonraki ("2 / 3"); sağda "Bağlantıyı
//   kopyala", "Sohbeti gizle / göster" (panel saklanınca overlay tam genişliğe yayılır) ve kapat.
// - Kapat, Esc (önce overlay, ikinci Esc paneli), karartmaya tıklama ve tarayıcının geri tuşu overlay'i kapatır: aynı
//   sayfa, aynı kaydırma konumu, panel açık. Başka sayfaya giden linkte overlay kapanır, arkadaki sayfa değişir.
// - Açılış: panelin sol kenarından sola doğru genişleyerek (clip-path); hareket azaltmada yalnızca belirme.
// - Açıkken arka sayfa kaymaz (Lenis durur), overlay'in kaydırma alanında data-lenis-prevent. role="dialog"; arka sayfa
//   inert: Tab odağı yalnızca overlay ile panel arasında gezer.
// - Cevaptaki "Demo talep et / Bize ulaşın" (#iletisim, #destek) overlay'in altındaki iletişim formuna kayar.
// - Telefonda (<1024px) tam ekran; altta sabit "Qodi’ye sor" çubuğu sohbeti alttan açılan sayfa olarak overlay'in üstüne
//   açar. Sayfada yeni sayfa cevabı gelince alttaki sayfa kapanır, overlay yeni cevabı gösterir (qodi-provider).
// - Oluşma (kullanıcı isteği, 2026-12-11): bu oturumda sorulan sayfa cevabı overlay'de ilk kez açılınca iskeletten
//   başlayıp bloklar geldikçe oluşur (answer-build.tsx); üst barda "Oluşturuluyor" ve "Atla" (tamamını anında gösterir).
//   Aynı cevap yeniden açılınca (oklarla, geri dönünce, geçmişten) hazır gelir. İletişim formu oluşma bitince eklenir.

const DESKTOP = "(min-width: 1024px)";
const GAP = 12;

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

const ICON_BUTTON =
  "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-foreground-secondary transition-colors hover:bg-(--color-grey-600-a25) hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent";

/** app/@qodi/(.)qodi/cevap/[id] route'u: açık cevabı sağlayıcıya bildirir (çizim QodiOverlay'de) */
export function QodiOverlayRoute({ id, initial }: { id: string; initial: QodiAnswer | null }) {
  const { registerOverlay } = useQodi();
  useEffect(() => registerOverlay({ id, initial }), [id, initial, registerOverlay]);
  return null;
}

/** Sohbetteki sayfa cevapları (overlay'de önceki / sonraki): kısa ve yönlendirme cevapları hariç, aynı cevap bir kez */
export function usePageAnswers() {
  const { turns } = useQodi();
  const list: QodiAnswer[] = [];
  for (const t of turns) {
    const a = t.answer;
    // Sohbettekiyle aynı içerikli (yalnızca yazı) cevapların sayfası yok (2026-12-11)
    if ((t.status !== "done" && t.status !== "streaming") || !a || !hasDetailPage(a)) continue;
    if (!list.some((x) => x.id === a.id)) list.push(a);
  }
  return list;
}

export function QodiOverlay() {
  const {
    overlay,
    turns,
    view,
    closeOverlay,
    openAnswer,
    chatHidden,
    setChatHidden,
    openPanel,
    building,
    setBuilding,
  } = useQodi();
  const desktop = useDesktop();
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const open = !!overlay;
  const id = overlay?.id;

  // Cevap: sohbetteki hali (kullanıcının sorusuyla), yoksa sunucudaki, yoksa bu tarayıcıdaki sohbet kaydındaki
  const turn = id ? [...turns].reverse().find((t) => t.answer?.id === id) : undefined;
  const fromChat = turn?.answer;
  const [stored, setStored] = useState<QodiAnswer | null>(null);
  useEffect(() => {
    if (id) setStored(findStoredAnswer(id));
  }, [id]);
  const answer = fromChat ?? overlay?.initial ?? (stored?.id === id ? stored : null);

  // Oluşma: bu oturumda sorulan cevabın (runId) sayfası overlay'de ilk açılışta oluşur ("Sayfa oluştur", büyüt ya da
  // oklarla; kullanıcı isteği, 2026-12-11: sayfa sohbetteki yazıdan sonra istenince oluşur). Yeniden açılınca hazır gelir;
  // "Atla" tamamını gösterir
  const [skip, setSkip] = useState(false);
  const buildingHere = !!id && building === id;
  const runId = turn?.runId;
  const buildKey = runId ? `page:${runId}` : undefined;

  const pages = usePageAnswers();
  const index = pages.findIndex((a) => a.id === id);
  const prev = index > 0 ? pages[index - 1] : null;
  const next = index >= 0 && index < pages.length - 1 ? pages[index + 1] : null;
  // Panel yandayken "Sohbeti gizle / göster"
  const panelBeside = desktop && view === "panel";
  const hidden = chatHidden && panelBeside;

  // Açıkken: navbar satırı gizlenir, arka sayfa inert ve kaymaz; Esc önce overlay'i kapatır
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("qodi-overlay-open");
    const background = [...document.body.children].filter(
      (el) =>
        !el.matches("[data-qodi-layer], [data-qodi-overlay], script, next-route-announcer") &&
        !el.querySelector("[data-qodi-layer], [data-qodi-overlay]") &&
        !el.hasAttribute("inert")
    );
    background.forEach((el) => el.setAttribute("inert", ""));
    const lenis = getLenis();
    if (lenis) lenis.stop();
    else root.classList.add("overflow-hidden");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      closeOverlay();
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      root.classList.remove("qodi-overlay-open", "overflow-hidden");
      background.forEach((el) => el.removeAttribute("inert"));
      if (lenis) lenis.start();
      window.removeEventListener("keydown", onKey, true);
      // Odak paneldeki kutuya döner
      document
        .querySelector<HTMLInputElement>("[aria-labelledby=qodi-panel-title] form input")
        ?.focus({ preventScroll: true });
    };
  }, [open, closeOverlay]);

  // Açılınca odak overlay'e; başka cevaba geçince en üste
  useEffect(() => {
    if (!id) return;
    bodyRef.current?.scrollTo({ top: 0 });
    dialogRef.current?.focus({ preventScroll: true });
    setCopied(false);
    setSkip(false);
  }, [id]);

  const copyLink = async () => {
    if (!id) return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/qodi/cevap/${id}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Pano izni yoksa sessizce geç
    }
  };

  // "#iletisim" / "#destek": overlay'in altındaki forma kayar (arkadaki sayfanın aynı adlı bölümüne değil)
  const onClickCapture = (e: ReactMouseEvent<HTMLDivElement>) => {
    const a = (e.target as Element).closest?.("a");
    const href = a?.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    e.preventDefault();
    formRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  // Yandaki panelin solu (gizliyken sağ kenar)
  const right = hidden ? "0px" : "var(--qodi-panel-w, 0px)";

  const motionProps = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : desktop
      ? {
          // Panelin sol kenarından sola doğru genişler
          initial: { clipPath: "inset(0 0 0 100% round 24px)" },
          animate: { clipPath: "inset(0 0 0 0% round 24px)" },
          exit: { clipPath: "inset(0 0 0 100% round 24px)" },
        }
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 24 } };

  return (
    <AnimatePresence>
      {open && (
        <div key="qodi-overlay" data-qodi-overlay data-theme="inverse" className="text-foreground">
          {/* Karartma: panelin solundaki alan (panel kararmaz); tıklayınca overlay kapanır */}
          {desktop && (
            <motion.div
              aria-hidden="true"
              onClick={closeOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className="qodi-overlay-frame fixed bottom-0 left-0 z-96 top-(--ticker-offset,0px) transition-[top,right] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{ right, backgroundColor: "color-mix(in srgb, var(--color-grey-1100) 40%, transparent)" }}
            />
          )}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-labelledby="qodi-overlay-title"
            tabIndex={-1}
            onClickCapture={onClickCapture}
            {...motionProps}
            transition={{ duration: reduce ? 0.15 : 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "qodi-overlay-frame fixed flex flex-col overflow-hidden bg-background outline-none",
              desktop
                ? "z-96 rounded-[24px] shadow-[0_24px_64px_-24px_color-mix(in_srgb,var(--color-grey-1100)_45%,transparent)] transition-[top,right] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                : "inset-0 z-101"
            )}
            style={
              desktop
                ? {
                    top: `calc(var(--ticker-offset, 0px) + ${GAP}px)`,
                    left: GAP,
                    bottom: GAP,
                    right: `calc(${right} + ${GAP}px)`,
                  }
                : undefined
            }
          >
            {/* Üst bar */}
            <div className="flex h-14 shrink-0 items-center gap-1 border-b border-secondary-border ps-5 pe-3 md:h-16 md:ps-6">
              <h2
                id="qodi-overlay-title"
                className="min-w-0 flex-1 truncate text-[15px] leading-5 font-semibold tracking-[-0.15px]"
              >
                {answer?.title ?? "Qodi"}
              </h2>
              {buildingHere && (
                <div className="flex shrink-0 items-center gap-2 pe-1">
                  <span
                    role="status"
                    className="hidden items-center gap-2 text-xs leading-4 text-foreground-muted sm:flex"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/qodi/loading.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="size-3.5 animate-spin [animation-duration:1.6s] motion-reduce:animate-none"
                    />
                    Oluşturuluyor
                  </span>
                  <button
                    type="button"
                    onClick={() => setSkip(true)}
                    className="h-8 cursor-pointer rounded-full border border-secondary-border px-3 text-[13px] leading-4 font-medium tracking-[-0.13px] text-foreground transition-colors hover:bg-(--color-grey-600-a25) focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    Atla
                  </button>
                </div>
              )}
              {pages.length > 1 && index >= 0 && (
                <div className="flex shrink-0 items-center gap-0.5 pe-1" aria-label="Sayfa cevapları">
                  <button
                    type="button"
                    onClick={() => prev && openAnswer(prev.id)}
                    disabled={!prev}
                    aria-label="Önceki cevap"
                    title={prev?.title}
                    className={ICON_BUTTON}
                  >
                    <ChevronLeft aria-hidden="true" className="size-4" />
                  </button>
                  <span className="min-w-9 text-center font-mono text-xs leading-4 text-foreground-secondary tabular-nums">
                    {index + 1} / {pages.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => next && openAnswer(next.id)}
                    disabled={!next}
                    aria-label="Sonraki cevap"
                    title={next?.title}
                    className={ICON_BUTTON}
                  >
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={copyLink}
                aria-label={copied ? "Bağlantı kopyalandı" : "Bağlantıyı kopyala"}
                title={copied ? "Kopyalandı" : "Bağlantıyı kopyala"}
                className={ICON_BUTTON}
              >
                {copied ? (
                  <Check aria-hidden="true" className="size-4 text-primary" />
                ) : (
                  <Link2 aria-hidden="true" className="size-4" />
                )}
              </button>
              {panelBeside && (
                <button
                  type="button"
                  onClick={() => setChatHidden(!chatHidden)}
                  aria-pressed={chatHidden}
                  aria-label={chatHidden ? "Sohbeti göster" : "Sohbeti gizle"}
                  title={chatHidden ? "Sohbeti göster" : "Sohbeti gizle"}
                  className={ICON_BUTTON}
                >
                  {chatHidden ? (
                    <PanelRightOpen aria-hidden="true" className="size-4" />
                  ) : (
                    <PanelRightClose aria-hidden="true" className="size-4" />
                  )}
                </button>
              )}
              <button type="button" onClick={closeOverlay} aria-label="Kapat" title="Kapat" className={ICON_BUTTON}>
                <XIcon />
              </button>
            </div>

            {/* Cevabın sayfası */}
            <div
              ref={bodyRef}
              data-lenis-prevent
              className={cn(
                "qodi-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain",
                !desktop && "pb-[calc(72px+env(safe-area-inset-bottom))]"
              )}
            >
              {answer ? (
                <>
                  <div className="mx-auto w-full max-w-[880px] px-5 pt-10 pb-16 md:px-10 md:pt-14 md:pb-20">
                    <AnswerArticle
                      key={answer.id}
                      answer={answer}
                      build={{
                        key: buildKey,
                        // Durdurulan cevapta da (gelen kısım gösterilir) tamamlanmış sayılır
                        complete: !turn || (turn.status !== "loading" && turn.status !== "streaming"),
                        skip,
                        onBuilding: (b) => setBuilding(b ? answer.id : null),
                      }}
                    />
                  </div>
                  <div ref={formRef} className="scroll-mt-0">
                    {!buildingHere && <AnswerContactForm answer={answer} id="qodi-iletisim" />}
                  </div>
                </>
              ) : (
                <div className="mx-auto flex w-full max-w-[880px] flex-col gap-4 px-5 pt-14 md:px-10">
                  <p className="text-2xl leading-8 font-semibold tracking-[-0.6px]">Bu cevap bulunamadı</p>
                  <p className="text-base leading-[26px] tracking-[-0.16px] text-foreground-secondary">
                    Cevap bu tarayıcıdaki sohbetlerde yok. Sorunuzu Qodi’ye yeniden sorabilirsiniz.
                  </p>
                  <Link
                    href="/qodi"
                    className="inline-flex h-10 w-fit items-center rounded-full bg-primary px-5 text-sm leading-[19px] font-medium tracking-[-0.14px] text-(--color-white) transition-opacity hover:opacity-85"
                  >
                    Qodi’ye sor
                  </Link>
                </div>
              )}
            </div>

            {/* Telefonda altta sabit "Qodi’ye sor": sohbet alttan açılan sayfa olarak overlay'in üstüne gelir */}
            {!desktop && (
              <div className="absolute inset-x-0 bottom-0 border-t border-secondary-border bg-background px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={openPanel}
                  className="flex h-12 w-full cursor-pointer items-center gap-2 rounded-full border-[0.5px] border-primary-border bg-background-muted ps-4 pe-1.5 text-start text-[15px] leading-5 tracking-[-0.15px] text-foreground-muted focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span className="min-w-0 flex-1 truncate">Qodi’ye sor</span>
                  <span className="grid size-9 place-items-center rounded-full bg-primary text-(--color-white)">
                    <ArrowUpIcon />
                  </span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
