"use client";

import { useEffect, useState } from "react";
import { AnswerBlocks } from "@/components/qodi/answer-blocks";
import { CopyIcon, ThumbDownIcon, ThumbUpIcon } from "@/components/qodi/icons";
import type { QodiNavigation } from "@/components/qodi/qodi-provider";
import { answerToText } from "@/lib/qodi/ask-qodi";
import type { QodiAnswer } from "@/lib/qodi/types";
import { cn } from "@/lib/utils";

// Qodi cevabının altındaki küçük parçalar (kullanıcı isteği, 2026-12-11): kopyala ve beğen / beğenme (/qodi sohbetindekinin
// aynısı; artık ortak), "Durdur" butonu, durdurulan cevabın notu ve yönlendirme geri sayımı ("İptal" ile)

const ICON_BUTTON =
  "grid size-5 cursor-pointer place-items-center text-foreground-secondary transition-colors hover:text-foreground disabled:cursor-default disabled:opacity-40 disabled:hover:text-foreground-secondary";

/** Kopyala, beğendim, beğenmedim (/qodi sohbeti, yan panel ve kısa kart) */
export function QodiAnswerActions({ answer, className }: { answer: QodiAnswer; className?: string }) {
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(answerToText(answer));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Pano izni yoksa sessizce geç
    }
  };
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <button
        type="button"
        aria-label={copied ? "Kopyalandı" : "Kopyala"}
        onClick={copy}
        className={cn(ICON_BUTTON, copied && "text-foreground")}
      >
        {/* Figma'da ikon 180° döndürülmüş */}
        <CopyIcon className="rotate-180" />
      </button>
      <button
        type="button"
        aria-label="Beğendim"
        aria-pressed={vote === "up"}
        onClick={() => setVote((v) => (v === "up" ? null : "up"))}
        className={cn(ICON_BUTTON, vote === "up" && "text-foreground")}
      >
        <ThumbUpIcon />
      </button>
      <button
        type="button"
        aria-label="Beğenmedim"
        aria-pressed={vote === "down"}
        onClick={() => setVote((v) => (v === "down" ? null : "down"))}
        className={cn(ICON_BUTTON, vote === "down" && "text-foreground")}
      >
        <ThumbDownIcon />
      </button>
    </div>
  );
}

/** Cevap hazırlanırken "Durdur" (kısa kart; panelde gönder butonunun yerini alır) */
export function QodiStopButton({ onStop, className }: { onStop: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onStop}
      className={cn(
        "inline-flex h-8 w-fit cursor-pointer items-center gap-2 rounded-full border border-secondary-border ps-3 pe-3.5 text-[13px] leading-4 font-medium tracking-[-0.13px] text-foreground transition-colors hover:bg-(--color-grey-600-a25) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className
      )}
    >
      <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-foreground" />
      Durdur
    </button>
  );
}

/** Durdurulan cevabın notu */
export function QodiStoppedNote() {
  return <p className="text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-muted">Cevap durduruldu.</p>;
}

/** Yönlendirme cevabı: geri sayım sürerken "… sayfası N sn içinde açılıyor" ve "İptal"; bitince ya da iptalde sayfanın
 *  bağlantısı */
export function QodiNavigateNotice({
  answer,
  navigation,
  onCancel,
  onLinkClick,
}: {
  answer: QodiAnswer;
  navigation: QodiNavigation | null;
  onCancel: () => void;
  onLinkClick?: () => void;
}) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!navigation) return;
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, [navigation]);

  if (!navigation) return <AnswerBlocks answer={answer} density="compact" onLinkClick={onLinkClick} />;
  const seconds = Math.max(1, Math.ceil((navigation.at - now) / 1000));
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-2 text-sm leading-[21px] tracking-[-0.14px]">
        <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
        <span role="status">
          {navigation.title} sayfası <span className="tabular-nums">{seconds}</span> sn içinde açılıyor
        </span>
      </p>
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex h-8 w-fit cursor-pointer items-center rounded-full border border-secondary-border px-3.5 text-[13px] leading-4 font-medium tracking-[-0.13px] text-foreground transition-colors hover:bg-(--color-grey-600-a25) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        İptal
      </button>
    </div>
  );
}
