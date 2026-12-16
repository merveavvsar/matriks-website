"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PanelRight, X } from "lucide-react";
import { AnswerBlocks, QodiDisclaimer, QodiThinking } from "@/components/qodi/answer-blocks";
import { chatBlocks } from "@/lib/qodi/answer-view";
import {
  QodiAnswerActions,
  QodiNavigateNotice,
  QodiStopButton,
  QodiStoppedNote,
} from "@/components/qodi/answer-actions";
import { useQodi } from "@/components/qodi/qodi-provider";
import { QodiUnavailable } from "@/components/qodi/qodi-unavailable";
import { cn } from "@/lib/utils";

// Kısa cevap kartı (kullanıcı isteği, 2026-12-09): Qodi kutusuna bağlı açılır. Kutu hero'da ortadayken ve altında yer
// varsa kutunun altında, ekranın altına sabitken kutunun üstünde; yüksekliği ekrandaki boşlukla sınırlı, içi kendi
// içinde kayar (data-lenis-prevent). Kutunun genişliğinde, kutuyla aynı zeminde (Background Secondary, 0,5px Secondary
// Border; Figma "Input" 6694:32157), 28px köşe. Odak kutuda kalır (ek soru yazılabilir); Esc ve dışarı tıklama kapatır
// (kutuda). Üst satırda "Yan panelde aç" ve kapat ikonları (kullanıcı isteği, 2026-12-09; önceden cevabın altında
// "Detaylı gör" butonu vardı). Uzun cevaplar kısa karta hiç gelmeden yan panelde açılır (qodi-provider)

// Figma "Shadow Soft/Medium" (kutuyla aynı)
const SHADOW =
  "0 11px 24px -9px color-mix(in srgb, var(--color-grey-1100) 14%, transparent), 0 0 3px -1px color-mix(in srgb, var(--color-grey-1100) 4%, transparent)";

const ICON_BUTTON =
  "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-foreground-secondary transition-colors hover:bg-(--color-grey-600-a25) hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary";

export type PopoverPlacement = "above" | "below";

export function QodiPopover({
  id,
  placement,
  maxHeight,
}: {
  id: string;
  placement: PopoverPlacement;
  maxHeight: number;
}) {
  const { current, view, close, openPanel, stop, retry, navigation, cancelNavigate } = useQodi();
  const reduce = useReducedMotion();
  const open = view === "popover" && !!current;
  const offset = placement === "below" ? -8 : 8;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          id={id}
          key="qodi-popover"
          role="dialog"
          aria-label="Qodi cevabı"
          initial={reduce ? false : { opacity: 0, y: offset, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: offset, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "absolute inset-x-0 flex flex-col overflow-hidden rounded-[28px] border-[0.5px] border-secondary-border bg-background-secondary text-foreground",
            placement === "below" ? "top-full mt-3 origin-top" : "bottom-full mb-3 origin-bottom"
          )}
          style={{ maxHeight, boxShadow: SHADOW }}
        >
          {/* Üst satır: sorulan soru, yan panelde aç, kapat */}
          <div className="flex shrink-0 items-center gap-3 py-3 ps-5 pe-3">
            <p className="min-w-0 flex-1 truncate text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground-secondary">
              {current.question}
            </p>
            <span className="flex shrink-0 items-center gap-0.5">
              {/* Sohbet yan panelde sürer (önceki soru-cevaplarla); cevap gelince etkin */}
              <button
                type="button"
                onClick={openPanel}
                disabled={current.status !== "done" || current.answer?.blocks[0]?.type === "navigate"}
                aria-label="Yan panelde aç"
                title="Yan panelde aç"
                className={cn(ICON_BUTTON, "disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent")}
              >
                <PanelRight aria-hidden="true" className="size-4" />
              </button>
              <button type="button" onClick={close} aria-label="Kapat" title="Kapat" className={ICON_BUTTON}>
                <X aria-hidden="true" className="size-4" />
              </button>
            </span>
          </div>
          <div
            data-lenis-prevent
            aria-live="polite"
            className="qodi-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5"
          >
            {current.status === "loading" && (
              <div className="flex flex-col gap-3 py-1">
                <QodiThinking />
                {/* Cevap hazırlanırken "Durdur" (kullanıcı isteği, 2026-12-11) */}
                <QodiStopButton onStop={stop} />
              </div>
            )}
            {current.status === "error" && (
              <QodiUnavailable question={current.question} onLinkClick={close} onRetry={() => retry(current)} />
            )}
            {current.status === "stopped" && !current.answer?.blocks.length && <QodiStoppedNote />}
            {current.status !== "loading" && current.status !== "error" && !!current.answer?.blocks.length && (
              <div className="flex flex-col gap-4">
                {current.answer.blocks[0]?.type === "navigate" ? (
                  // Yönlendirme: geri sayım ve "İptal", ardından sayfaya gidilir (provider; 2026-12-11)
                  <QodiNavigateNotice
                    answer={current.answer}
                    navigation={navigation?.runId === current.runId ? navigation : null}
                    onCancel={cancelNavigate}
                    onLinkClick={close}
                  />
                ) : (
                  <>
                    {/* Oluşarak gelir (kullanıcı isteği, 2026-12-11; yan panelle aynı kimlik: panele geçince tekrar oynamaz) */}
                    {/* Sohbette yalnızca yazı; detaylar sayfada (lib/qodi/answer-view.ts; 2026-12-11) */}
                    <AnswerBlocks
                      answer={{ ...current.answer, blocks: chatBlocks(current.answer) }}
                      density="compact"
                      onLinkClick={close}
                      build={{
                        key: current.runId ? `chat:${current.runId}` : undefined,
                        complete: current.status !== "streaming",
                        skip: current.status === "stopped",
                      }}
                    />
                    {current.status === "streaming" && <QodiStopButton onStop={stop} />}
                    {current.status === "stopped" && <QodiStoppedNote />}
                    {current.status === "done" && (
                      <>
                        <QodiDisclaimer />
                        {/* Kopyala, beğen / beğenme (/qodi sohbetindekinin aynısı; 2026-12-11) */}
                        <QodiAnswerActions answer={current.answer} />
                      </>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
