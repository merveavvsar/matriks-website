"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  BarGroupIcon,
  ChevronRightIcon,
  ClockCheckIcon,
  DotsIcon,
  DownloadIcon,
  FileIcon,
  LineChartIcon,
  NewChatIcon,
  NewspaperIcon,
  SearchIcon,
  SidebarIcon,
  SunIcon,
  XIcon,
} from "@/components/qodi/icons";
import { QodiAnswerActions } from "@/components/qodi/answer-actions";
import Link from "next/link";
import { AnswerBlocks, QodiDisclaimer, QodiThinking } from "@/components/qodi/answer-blocks";
import { chatBlocks, detailSummary, hasDetailPage } from "@/lib/qodi/answer-view";
import { QODI_VOICE_ENABLED } from "@/lib/qodi/flags";
import { answerToText, askQodi, getSampleHistory } from "@/lib/qodi/ask-qodi";
import { CHATS_KEY, readChats, type ChatMessage, type StoredChat } from "@/lib/qodi/chat-store";
import type { QodiAnswer, QodiBlock } from "@/lib/qodi/types";

// Qodi sohbet sayfası (Figma "Qodi chat" 6123:65331; durumlar: yazarken 6123:65718, mesaj gönderildi 6123:65629,
// cevap 6123:65210). Solda 290px kenar menüsü (yeni sohbet, sohbet ara, yasal bilgiler, son sohbetler), sağda üst bar ve
// 800px'lik sohbet alanı. Boşken başlık + ortada input + öneri hapları; mesaj gönderilince input alta iner, mesaj sağda
// mavi balonda, altında "Cevap hazırlanıyor" ve sonra cevap.

// Cevaplar lib/qodi/ask-qodi.ts'ten (askQodi; şimdilik demo). Sitedeki Qodi kutusuyla aynı cevap modeli (2026-12-09)

// Öneri hapları (Figma "Suggestion"). İlki Figma'daki metin ve mavi vurgulu; diğerleri Figma'da lorem.
// TODO: geçici sorular; içerik ekibinin listesiyle değiştirilecek
const SUGGESTIONS: { text: string; icon: ReactNode }[] = [
  { text: "Hangi Matriks ürününü tercih etmeliyim?", icon: <ArrowUpRightIcon /> },
  { text: "Ürünleri karşılaştırır mısın?", icon: <BarGroupIcon /> },
  { text: "Matriks’te son yenilikler neler?", icon: <NewspaperIcon /> },
  { text: "Matriks IQ ile neler yapabilirim?", icon: <LineChartIcon /> },
];

// Örnek geçmiş sohbetler (kullanıcı isteği; Figma'da lorem): tarayıcıda kayıtlı sohbet yoksa "Son sohbetler"de görünür.
// TODO: geçici içerik; Qodi bağlanınca kullanıcının gerçek geçmişi gelecek
// Tarihleri bugünden geriye birer buçuk gün arayla (yan paneldeki geçmiş listesinin gruplarında dağılsın; 2026-12-11)
const DAY = 24 * 60 * 60 * 1000;
const SAMPLE_CHATS: Chat[] = getSampleHistory().map(({ question, answer }, i) => ({
  id: `ornek-${i + 1}`,
  title: question,
  messages: [
    { role: "user", text: question },
    { role: "assistant", status: "done", answer },
  ],
  createdAt: Date.now() - i * 1.5 * DAY,
  updatedAt: Date.now() - i * 1.5 * DAY,
}));

// Kayıt lib/qodi/chat-store.ts'te (sitedeki yan panelle ortak). v3 kayıtları (başlık + metin + madde) yeni modele çevrilir
const STORAGE_KEY = CHATS_KEY;
const LEGACY_STORAGE_KEY = "qodi-chats-v3";
const THEME_KEY = "qodi-theme";

type Message = ChatMessage;

// v3 kaydındaki cevap: bölümler (başlık + metin + madde)
type LegacyMessage =
  Message | { role: "assistant"; status: "done"; blocks: { title: string; text: string; items?: string[] }[] };
const migrateLegacy = (
  chats: (Omit<Chat, "messages" | "createdAt" | "updatedAt"> & { messages: LegacyMessage[] })[]
): Chat[] =>
  chats.map((c, i) => ({
    ...c,
    // v3 kayıtlarında tarih yok: sırasına göre birer gün geriye (2026-12-11)
    createdAt: Date.now() - i * DAY,
    updatedAt: Date.now() - i * DAY,
    messages: c.messages.map((m): Message => {
      if (!("blocks" in m)) return m;
      const blocks: QodiBlock[] = m.blocks.flatMap((b): QodiBlock[] => [
        { type: "text", title: b.title, text: b.text },
        ...(b.items ? [{ type: "list" as const, items: b.items }] : []),
      ]);
      return {
        role: "assistant",
        status: "done",
        answer: {
          id: c.id,
          question: c.title,
          title: m.blocks[0]?.title ?? c.title,
          summary: "",
          mode: "panel",
          blocks,
        },
      };
    }),
  }));
type Chat = StoredChat;

// Yazı stilleri (Figma)
const BODY_S_MEDIUM = "text-[13px] leading-[18px] font-medium tracking-[-0.13px]";
const BODY_L = "text-[15px] leading-5 tracking-[-0.15px]";
const WARNING = "text-xs leading-4 tracking-[-0.12px] text-foreground-muted";
const ICON_BUTTON =
  "grid size-5 cursor-pointer place-items-center text-foreground-secondary transition-colors hover:text-foreground disabled:cursor-default disabled:opacity-40 disabled:hover:text-foreground-secondary";

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Tarayıcı depolaması kapalıysa sohbetler yalnızca bu oturumda kalır
  }
}

// Sohbet başlığı karşılaştırması: büyük / küçük harf ve boşluk farkı yok sayılır
const sameTitle = (a: string, b: string) =>
  a.trim().replace(/\s+/g, " ").toLocaleLowerCase("tr") === b.trim().replace(/\s+/g, " ").toLocaleLowerCase("tr");

/** Aynı başlıklı sohbetlerden yalnızca listede önce geleni (en yenisi) kalır */
const dedupeChats = (list: Chat[]) => list.filter((c, i) => list.findIndex((o) => sameTitle(o.title, c.title)) === i);

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** Kenar menüsündeki satır (Figma "Side navbar item"): 20px ikon + 13/18 Medium, 7px iç boşluk, 8px köşe */
function MenuItem({
  icon,
  label,
  onClick,
  href,
}: {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
}) {
  const cls = cn(
    "flex w-full cursor-pointer items-center gap-2 rounded-lg p-[7px] text-left text-foreground-secondary transition-colors hover:bg-background-muted hover:text-foreground",
    BODY_S_MEDIUM
  );
  const content = (
    <>
      <span className="grid size-5 shrink-0 place-items-center">{icon}</span>
      {label}
    </>
  );
  return href ? (
    <a href={href} className={cls}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {content}
    </button>
  );
}

// Sesli soru simülasyonu (kullanıcı isteği: ses varmış gibi; Figma voice 6131:69305, uzun konuşma 6131:69355).
// Mikrofona basınca bu cümlelerden biri kelime kelime yazıya dökülür; sırayla döner (ilki Figma'daki, ikincisi uzun örnek).
// TODO: gerçek ses tanıma yok; Qodi bağlanınca tarayıcı ses tanıma ya da Qodi'nin ses servisiyle değiştirilecek
const VOICE_PHRASES = [
  "Selam, Prime ve IQ ürününün farkı ne?",
  "Merhaba, birkaç yıldır Matriks IQ kullanıyorum ve lisansımın süresi gelecek ay doluyor. Yıllık pakete geçmek istiyorum ama mobil uygulamayı da aynı lisansla kullanabilir miyim, bir de veri paketlerini ayrıca mı almam gerekiyor?",
  "Ücretsiz deneme bittikten sonra ayarlarım silinir mi?",
  "Matriks IQ’yu Mac bilgisayarımda kullanabilir miyim?",
];
let voicePhraseIndex = 0;
const VOICE_WORD_MS = 220;
const WAVE_TICK_MS = 90;
// Ses dalgası (Figma "voice": 160px, 3px çubuk, 3px aralık); başlangıç yükseklikleri Figma'daki
const WAVE_START = [
  15, 22, 22, 23, 24, 25, 25, 16, 17, 14, 14, 18, 6, 6, 3, 3, 16, 3, 3, 12, 9, 9, 7, 7, 3, 9, 9, 9, 3, 10, 14, 15, 22,
  22, 23, 24,
];
const ROUND = "grid size-9 shrink-0 place-items-center rounded-full";

/** Kayıt sırasında akan ses dalgası: yeni çubuklar sağdan girer; konuşurken yüksek, susunca alçak */
function Waveform({ speaking }: { speaking: boolean }) {
  const [bars, setBars] = useState(WAVE_START);
  const speakingRef = useRef(speaking);
  speakingRef.current = speaking;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setBars((b) => {
        const next = speakingRef.current
          ? Math.random() < 0.15
            ? 3
            : Math.round(6 + Math.random() * 19)
          : Math.random() < 0.7
            ? 3
            : Math.round(4 + Math.random() * 4);
        return [...b.slice(1), next];
      });
    }, WAVE_TICK_MS);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div
      aria-hidden="true"
      className="flex h-[25px] w-[160px] shrink-0 items-center justify-end gap-[3px] overflow-hidden"
    >
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-[3px] shrink-0 rounded-full bg-foreground transition-[height] duration-75"
          style={{ height: h }}
        />
      ))}
    </div>
  );
}

/**
 * Sohbet inputu (Figma "Input"): Background Muted, 28px köşe, 12px iç boşluk; metin alanı + mikrofon + gönder / durdur.
 * Metin uzayıp tek satıra sığmayınca (ya da dar ekranda kayıt sırasında) metin üstte tam genişlikte, butonlar alt satırda
 * (Figma 6131:69355). Sesli modda: iptal (X), ses dalgası, kaydı bitir (kare), gönder
 */
function ChatInput({
  value,
  onChange,
  onSubmit,
  onStop,
  onRecordingChange,
  pending,
  inputRef,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (text: string) => void;
  onStop: () => void;
  onRecordingChange?: (recording: boolean) => void;
  pending: boolean;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
}) {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [speaking, setSpeaking] = useState(false);
  // Çok satırlı düzen: bir kez geçince metin silinene / kayıt bitene kadar kalır (geniş düzende tek satıra sığıp
  // tekrar dar düzene dönerek titremesin)
  const [multiline, setMultiline] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const transcriptRef = useRef<HTMLParagraphElement>(null);
  const timerRef = useRef<number | null>(null);

  const text = recording ? transcript : value;
  const hasText = text.trim() !== "";
  const stacked = multiline || (recording && narrow);

  useEffect(() => onRecordingChange?.(recording), [recording, onRecordingChange]);

  // Dar ekranda (kayıt düzeni yan yana sığmaz) butonlar alt satıra
  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 520));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Metin alanı içeriğe göre uzar (en fazla 8 satır); tek satırı aşınca çok satırlı düzen
  useLayoutEffect(() => {
    const ta = inputRef.current;
    if (ta && !recording) {
      ta.style.height = "auto";
      ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
    }
    const h = recording ? (transcriptRef.current?.offsetHeight ?? 0) : (ta?.scrollHeight ?? 0);
    if (!text) setMultiline(false);
    else if (h > 24) setMultiline(true);
  }, [text, recording, stacked, inputRef]);

  const clearTimer = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
  };
  useEffect(() => clearTimer, []);

  // Mikrofona basınca: sıradaki cümle kelime kelime yazıya dökülür
  const startRecording = () => {
    if (pending) return;
    const words = VOICE_PHRASES[voicePhraseIndex % VOICE_PHRASES.length].split(" ");
    voicePhraseIndex += 1;
    setRecording(true);
    setTranscript("");
    setSpeaking(true);
    let i = 0;
    const tick = () => {
      i += 1;
      setTranscript(words.slice(0, i).join(" "));
      if (i < words.length) timerRef.current = window.setTimeout(tick, VOICE_WORD_MS + Math.random() * 120);
      else {
        timerRef.current = null;
        setSpeaking(false);
      }
    };
    timerRef.current = window.setTimeout(tick, 500);
  };

  const endRecording = () => {
    clearTimer();
    setRecording(false);
    setSpeaking(false);
  };

  // Kaydı bitir: yazıya dökülen metin inputa geçer, düzenlenip gönderilebilir
  const finishRecording = () => {
    const t = transcript.trim();
    endRecording();
    if (t) onChange(value.trim() ? `${value.trim()} ${t}` : t);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  // İptal: kayıt ve yazıya dökülen metin silinir
  const cancelRecording = () => {
    endRecording();
    setTranscript("");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (pending || !hasText) return;
    if (recording) {
      const t = transcript.trim();
      endRecording();
      setTranscript("");
      onSubmit(value.trim() ? `${value.trim()} ${t}` : t);
    } else onSubmit(value);
  };

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      className={cn("flex w-full gap-2 rounded-[28px] bg-background-muted p-3", stacked ? "flex-col" : "items-center")}
    >
      {/* Metin alanı (Figma "Text area": 6px iç boşluk, 15/20). Kayıtta yazıya dökülen metin soluk renkte */}
      <label className={cn("min-w-0 p-1.5", !stacked && "flex-1")}>
        <span className="sr-only">Qodi’ye soru sorun</span>
        {recording ? (
          <p
            ref={transcriptRef}
            aria-live="polite"
            className={cn("min-h-5 break-words text-foreground-secondary", BODY_L)}
          >
            {transcript || "Dinleniyor..."}
          </p>
        ) : (
          <textarea
            ref={inputRef}
            rows={1}
            enterKeyHint="send"
            autoComplete="off"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              // Enter gönderir, Shift+Enter alt satır
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder="Qodi’ye istediğini sor..."
            // İmleç Figma'daki gibi Primary (500-600)
            className={cn(
              "block h-5 w-full resize-none overflow-y-auto bg-transparent text-foreground caret-primary-strong outline-none placeholder:text-foreground-secondary",
              BODY_L
            )}
          />
        )}
      </label>

      {/* Alt alan (Figma "bottom area"): çok satırlıda iptal solda, diğerleri sağda */}
      <div className={cn("flex h-9 shrink-0 items-center gap-2", stacked && "w-full")}>
        {recording && (
          <button
            type="button"
            aria-label="Kaydı iptal et"
            onClick={cancelRecording}
            className={cn(
              ROUND,
              "cursor-pointer bg-(--color-grey-600-a25) text-foreground transition-[filter] hover:brightness-125"
            )}
          >
            <XIcon />
          </button>
        )}
        <div className="ml-auto flex items-center gap-2">
          {recording ? (
            <>
              <Waveform speaking={speaking} />
              {/* Kaydı bitir (Figma: Grey 600 %25 zemin, 14px Text Secondary kare) */}
              <button
                type="button"
                aria-label="Kaydı bitir"
                onClick={finishRecording}
                className={cn(
                  ROUND,
                  "cursor-pointer bg-(--color-grey-600-a25) transition-[filter] hover:brightness-125"
                )}
              >
                <span className="size-3.5 rounded-[3px] bg-foreground-secondary" />
              </button>
            </>
          ) : (
            // Gerçek ses tanıma yokken gizli (bayrak: lib/qodi/flags.ts, 2026-12-11)
            QODI_VOICE_ENABLED && (
              <button
                type="button"
                aria-label="Sesli sor"
                onClick={startRecording}
                disabled={pending}
                className={cn(
                  ROUND,
                  "cursor-pointer bg-(--color-grey-600-a25) text-foreground transition-[filter] hover:brightness-125 disabled:cursor-default disabled:opacity-50 disabled:hover:brightness-100"
                )}
              >
                <svg aria-hidden="true" width={18} height={18} viewBox="0 0 18 18" fill="none">
                  <path
                    d="M3.29842 8.38286C3.49779 9.75273 4.18371 11.005 5.23068 11.9107C6.27766 12.8163 7.61569 13.3147 9 13.3147M9 13.3147C10.3843 13.3147 11.7223 12.8163 12.7693 11.9107C13.8163 11.005 14.5022 9.75273 14.7016 8.38286M9 13.3147V16.2M9.00082 1.8C8.34612 1.8 7.71823 2.06008 7.25528 2.52303C6.79233 2.98597 6.53225 3.61387 6.53225 4.26857V7.56C6.53225 8.21471 6.79233 8.8426 7.25528 9.30554C7.71823 9.76849 8.34612 10.0286 9.00082 10.0286C9.65553 10.0286 10.2834 9.76849 10.7464 9.30554C11.2093 8.8426 11.4694 8.21471 11.4694 7.56V4.26857C11.4694 3.61387 11.2093 2.98597 10.7464 2.52303C10.2834 2.06008 9.65553 1.8 9.00082 1.8Z"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )
          )}
          {pending ? (
            // Cevap hazırlanırken durdur (Figma: Primary zemin, 14px beyaz kare)
            <button
              type="button"
              aria-label="Durdur"
              onClick={onStop}
              className={cn(ROUND, "cursor-pointer bg-primary transition-[filter] hover:brightness-110")}
            >
              <span className="size-3.5 rounded-[3px] bg-(--color-white)" />
            </button>
          ) : (
            // Boşken soluk (Grey 600 %25, gri ok); metin varken Primary zemin, beyaz ok
            <button
              type="submit"
              aria-label="Gönder"
              disabled={!hasText}
              className={cn(
                ROUND,
                "transition-[background-color,color,filter] duration-200",
                hasText
                  ? "cursor-pointer bg-primary text-(--color-white) hover:brightness-110"
                  : "bg-(--color-grey-600-a25) text-foreground-secondary"
              )}
            >
              <ArrowUpIcon />
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

/** Qodi'nin cevabı: "Veriler alındı" + başlık / metin blokları + kopyala, beğen, beğenme */
function Answer({ answer }: { answer: QodiAnswer }) {
  return (
    <div className="flex w-full flex-col gap-5 py-3">
      <div className="flex items-center gap-1.5 text-foreground-secondary">
        <ClockCheckIcon />
        <span className="flex items-center gap-0.5">
          <span className="text-[15px] leading-5 tracking-[-0.075px]">Veriler alındı</span>
          <ChevronRightIcon />
        </span>
      </div>
      {/* Sohbette yalnızca yazı; tablo, görsel, kart gibi detaylar cevabın sayfasında (kullanıcı isteği, 2026-12-11) */}
      <AnswerBlocks answer={{ ...answer, blocks: chatBlocks(answer) }} />
      {hasDetailPage(answer) && (
        <Link
          href={`/qodi/cevap/${encodeURIComponent(answer.id)}`}
          className="group flex max-w-[480px] items-center gap-3 rounded-2xl border border-secondary-border px-4 py-3 transition-colors hover:bg-background-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[15px] leading-5 font-semibold tracking-[-0.15px]">Detaylı sayfayı aç</span>
            <span className="text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-secondary">
              Sayfada ayrıca {detailSummary(answer)} var.
            </span>
          </span>
          <ChevronRightIcon />
        </Link>
      )}
      <QodiDisclaimer />
      {/* Kopyala, beğen / beğenme: yan panel ve kısa kartla ortak (2026-12-11) */}
      <QodiAnswerActions answer={answer} />
    </div>
  );
}

export function QodiChat() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  // Son sohbetlerden açılan sohbette üst barda başlığı; yeni sohbette (Figma) "Yeni sohbet"
  const [openedFromHistory, setOpenedFromHistory] = useState(false);
  const [value, setValue] = useState("");
  const [light, setLight] = useState(false);
  // Masaüstünde kenar menüsü açık / kapalı; telefonda çekmece olarak açılır
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // Sesli kayıt sürerken öneriler gizlenir
  const [recording, setRecording] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  // Kayıtlı sohbetler okunmadan depoya yazılmasın (yoksa ilk boş liste kayıtların üzerine yazılır)
  const [loaded, setLoaded] = useState(false);

  const active = chats.find((c) => c.id === activeId) ?? null;
  const messages = active?.messages ?? [];
  const pending = messages.some((m) => m.role === "assistant" && m.status === "pending");

  // Kayıtlı sohbetler ve tema (yalnızca bu tarayıcıda)
  useEffect(() => {
    // Kayıt yoksa örnek geçmiş sohbetler
    const legacy = readStorage<Parameters<typeof migrateLegacy>[0] | null>(LEGACY_STORAGE_KEY, null);
    // Tarihsiz eski kayıtlar readChats'te taşınır (2026-12-11)
    const stored = readChats() ?? (legacy ? migrateLegacy(legacy) : SAMPLE_CHATS);
    // Aynı başlıklı eski kayıtlar tekilleştirilir (kullanıcı isteği: geçmişte aynı isimli sohbet olmasın)
    setChats(
      dedupeChats(stored).map((c) => ({
        ...c,
        messages: c.messages.filter((m) => !("status" in m && m.status === "pending")),
      }))
    );
    setLight(readStorage<boolean>(THEME_KEY, false));
    setLoaded(true);
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEY, chats);
  }, [chats, loaded]);

  useEffect(() => () => abortRef.current?.abort(), []);

  // Yeni mesajda en alta kaydır
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, pending]);

  const updateChat = (id: string, fn: (c: Chat) => Chat) =>
    setChats((list) => list.map((c) => (c.id === id ? fn(c) : c)));

  const send = (text: string) => {
    const q = text.trim();
    if (!q || pending) return;
    let id = activeId;
    const userMsg: Message = { role: "user", text: q };
    const pendingMsg: Message = { role: "assistant", status: "pending" };
    // Yeni sohbette aynı soru geçmişte varsa yeni kayıt açılmaz: o sohbet açılır ve mesaj ona eklenir
    const existing = !id || !active ? chats.find((c) => sameTitle(c.title, q)) : undefined;
    if (existing) {
      id = existing.id;
      setActiveId(id);
      setOpenedFromHistory(true);
    }
    if (!id || (!active && !existing)) {
      id = newId();
      const chat: Chat = {
        id,
        title: q,
        messages: [userMsg, pendingMsg],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setChats((list) => [chat, ...list]);
      setActiveId(id);
    } else {
      // Mesaj eklenen sohbet listenin en üstüne çıkar
      const target = id;
      setChats((list) => {
        const c = list.find((x) => x.id === target);
        if (!c) return list;
        return [
          { ...c, messages: [...c.messages, userMsg, pendingMsg], updatedAt: Date.now() },
          ...list.filter((x) => x.id !== target),
        ];
      });
    }
    setValue("");
    const chatId = id;
    const controller = new AbortController();
    abortRef.current = controller;
    const settle = (next: Message) =>
      updateChat(chatId, (c) => ({
        ...c,
        messages: c.messages.map((m) => ("status" in m && m.status === "pending" ? next : m)),
      }));
    askQodi(q, { pathname: "/qodi", pageTitle: "Qodi" }, { signal: controller.signal })
      .then((answer) => settle({ role: "assistant", status: "done", answer }))
      .catch(() => {
        // Durdurulduysa bekleyen mesaj stop() ile zaten kaldırıldı
        if (!controller.signal.aborted) settle({ role: "assistant", status: "error" });
      })
      .finally(() => {
        if (abortRef.current === controller) abortRef.current = null;
      });
  };

  const stop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (activeId)
      updateChat(activeId, (c) => ({
        ...c,
        messages: c.messages.filter((m) => !("status" in m && m.status === "pending")),
      }));
  };

  const newChat = () => {
    stop();
    setActiveId(null);
    setOpenedFromHistory(false);
    setValue("");
    setDrawerOpen(false);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const openChat = (id: string) => {
    stop();
    setActiveId(id);
    setOpenedFromHistory(true);
    setDrawerOpen(false);
  };

  const toggleTheme = () =>
    setLight((l) => {
      writeStorage(THEME_KEY, !l);
      return !l;
    });

  // Sohbeti düz metin olarak indir
  const download = () => {
    if (!active) return;
    const text = active.messages
      .map((m) =>
        m.role === "user" ? `Siz: ${m.text}` : m.status === "done" ? `Qodi:\n${answerToText(m.answer)}` : ""
      )
      .filter(Boolean)
      .join("\n\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "qodi-sohbet.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const recent = chats.filter((c) => c.title.toLocaleLowerCase("tr").includes(query.trim().toLocaleLowerCase("tr")));
  const title = openedFromHistory && active ? active.title : "Yeni sohbet";
  const empty = messages.length === 0;

  const sidebar = (
    <div className="flex h-full w-[290px] max-w-[85vw] flex-col border-r border-secondary-border bg-background">
      {/* Başlık (Figma "Headline", 58px: 16px dikey boşluk; üst barla aynı hizada) */}
      <div className="flex h-[58px] shrink-0 items-center justify-between border-b border-secondary-border px-6">
        <p className="text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground">Qodi</p>
        <button
          type="button"
          aria-label="Kenar menüsünü kapat"
          onClick={() => {
            setSidebarOpen(false);
            setDrawerOpen(false);
          }}
          className="grid size-5 cursor-pointer place-items-center text-foreground-secondary transition-colors hover:text-foreground"
        >
          <SidebarIcon />
        </button>
      </div>
      <nav aria-label="Qodi menüsü" className="flex shrink-0 flex-col gap-1 p-4">
        <MenuItem icon={<NewChatIcon />} label="Yeni Sohbet" onClick={newChat} />
        <MenuItem
          icon={<SearchIcon />}
          label="Sohbet Ara"
          onClick={() => {
            setSearchOpen((s) => !s);
            setQuery("");
          }}
        />
        {/* TODO: yasal bilgiler sayfası yok; bağlantı geçici */}
        <MenuItem icon={<FileIcon />} label="Yasal Bilgiler" href="#yasal-bilgiler" />
      </nav>
      {/* Son sohbetler (bu tarayıcıda kaydedilenler) */}
      {/* Figma: başlık ile liste arası 16px, satırlar arası 4px */}
      <div className="qodi-scrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
        {searchOpen && (
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Sohbetlerde ara..."
            aria-label="Sohbetlerde ara"
            className={cn(
              "w-full rounded-lg bg-background-muted px-2.5 py-2 text-foreground outline-none placeholder:text-foreground-secondary",
              BODY_S_MEDIUM
            )}
          />
        )}
        {chats.length > 0 && (
          <>
            <p className={cn("text-foreground", BODY_S_MEDIUM)}>Son sohbetler</p>
            <ul className="flex flex-col gap-1">
              {recent.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => openChat(c.id)}
                    aria-current={c.id === activeId ? "true" : undefined}
                    // Figma "Son sohbetler": 7px yan, 9px dikey boşluk, 14/19 Medium Text Secondary; açık sohbet (active)
                    // Background Muted zemin, 8px köşe. Üzerine gelince yazı Text Primary
                    className={cn(
                      "block w-full cursor-pointer truncate rounded-lg px-[7px] py-[9px] text-left text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-secondary transition-colors hover:text-foreground",
                      c.id === activeId && "bg-background-muted"
                    )}
                  >
                    {c.title}
                  </button>
                </li>
              ))}
              {recent.length === 0 && <li className={cn("px-1 text-foreground-muted", BODY_S_MEDIUM)}>Sonuç yok</li>}
            </ul>
          </>
        )}
      </div>
      {/* Kampanya afişi (Figma "Banner" 6275:39325, 2026-12-03): menünün en altında; üstte 16px, altta 32px, yanlarda 16px
          boşluk. Görsel 224:117 oranında, 1px çerçeveli (Secondary Border), 16px köşeli ve hafif gölgeli.
          TODO: afiş görseli kampanyaya göre değişecek; link yok */}
      <div className="flex shrink-0 flex-col justify-end px-4 pt-4 pb-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/qodi/sidebar-banner.png"
          alt="Matriks kampanyası: 6 veya 12 aylık avantajlı abone olun"
          width={1024}
          height={536}
          className="aspect-[224/117] w-full rounded-2xl border border-secondary-border object-contain shadow-[0_2px_4px_-1px_rgba(10,9,11,0.02),0_5px_13px_-5px_rgba(10,9,11,0.05)]"
        />
      </div>
    </div>
  );

  return (
    <div
      data-theme={light ? "inverse" : "default"}
      className="flex h-dvh w-full overflow-hidden bg-background text-foreground"
    >
      {/* Masaüstü kenar menüsü */}
      {sidebarOpen && <aside className="hidden shrink-0 lg:block">{sidebar}</aside>}
      {/* Telefon / tablet: çekmece */}
      <div
        className={cn(
          "fixed inset-0 z-20 bg-overlay transition-opacity lg:hidden",
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        className={cn(
          "fixed inset-y-0 left-0 z-30 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebar}
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        {/* Üst bar (Figma "Top Bar": 58px, kenar menüsü başlığıyla aynı; 24px sol, 32px sağ; ikonlar arası 24px). Yükseklik
            sabit: iç boşluktan hesaplanınca yazı tipine göre birkaç piksel kayıp menü başlığıyla hizası bozuluyordu */}
        <header className="flex h-[58px] shrink-0 items-center justify-between gap-4 border-b border-secondary-border bg-background pr-5 pl-4 sm:pr-8 sm:pl-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Kenar menüsünü aç"
              onClick={() => {
                setSidebarOpen(true);
                setDrawerOpen(true);
              }}
              className={cn(
                "grid size-5 shrink-0 cursor-pointer place-items-center text-foreground-secondary transition-colors hover:text-foreground",
                sidebarOpen && "lg:hidden"
              )}
            >
              <SidebarIcon />
            </button>
            <h1 className="truncate text-base leading-[25px] font-medium tracking-[-0.16px] text-foreground">
              {title}
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-6">
            <button
              type="button"
              aria-label={light ? "Koyu temaya geç" : "Açık temaya geç"}
              onClick={toggleTheme}
              className={ICON_BUTTON}
            >
              <SunIcon />
            </button>
            {/* Üç nokta ve indir yalnızca sohbet başlayınca (kullanıcı isteği); boş sohbette sadece güneş */}
            {!empty && (
              <>
                {/* TODO: diğer seçenekler menüsü tasarlanmadı */}
                <button type="button" aria-label="Diğer seçenekler" className={ICON_BUTTON}>
                  <DotsIcon />
                </button>
                <button type="button" aria-label="Sohbeti indir" onClick={download} className={ICON_BUTTON}>
                  <DownloadIcon />
                </button>
              </>
            )}
          </div>
        </header>

        {empty ? (
          // Boş sohbet: başlık, ortada input, altında öneriler (Figma: input dikeyde tam ortada; başlık 32px üstünde,
          // öneriler 27px altında); en altta uyarı
          <div className="mx-auto flex min-h-0 w-full max-w-[800px] flex-1 flex-col items-center py-8">
            <div className="relative min-h-[480px] w-full flex-1">
              <div className="absolute inset-x-5 bottom-[calc(50%+62px)] flex items-center justify-center gap-3">
                {/* Qodi logosu (Figma "Vector": 22px kutu, gölgeyle 26px) */}
                <span className="relative size-[22px] shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/qodi/qodi-logo.svg?v=2"
                    alt=""
                    width={26}
                    height={26}
                    className="absolute top-[-1px] left-[-2px] size-[26px] max-w-none"
                  />
                </span>
                <p className="text-center text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground">
                  Matriks hakkında merak ettiklerini Qodi’ye sor...
                </p>
              </div>
              {/* Input'un üstü sabit (60px'lik input dikey ortada); uzayınca aşağı doğru büyür, başlığın üstüne binmez */}
              <div className="absolute inset-x-5 top-[calc(50%-30px)]">
                <ChatInput
                  value={value}
                  onChange={setValue}
                  onSubmit={send}
                  onStop={stop}
                  onRecordingChange={setRecording}
                  pending={pending}
                  inputRef={inputRef}
                />
              </div>
              {/* Öneriler yazmaya başlayınca gizlenir (Figma "typing"). Üzerine gelince mavi zemin ve çapraz ok */}
              {value === "" && !recording && (
                <ul className="absolute inset-x-5 top-[calc(50%+57px)] flex flex-col items-start gap-3">
                  {/* Figma: en üstteki öneri mavi (Blue 600 %15 zemin, Primary 500-600 yazı, çapraz ok), diğerleri gri
                      (Background Muted, Text Secondary). Üzerine gelince renk değişmez, yalnızca hafif aydınlanır */}
                  {SUGGESTIONS.map((s, i) => (
                    <li key={s.text}>
                      <button
                        type="button"
                        onClick={() => send(s.text)}
                        className={cn(
                          "flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2.5 text-left transition-[filter] hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                          i === 0
                            ? "bg-(--color-blue-600-a15) text-primary-strong"
                            : "bg-background-muted text-foreground-secondary"
                        )}
                      >
                        <span className="grid size-5 shrink-0 place-items-center">{s.icon}</span>
                        <span className="text-sm leading-[19px] font-medium tracking-[-0.14px]">{s.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className={WARNING}>Yapay zekâ içerikleri hata içerebilir.</p>
          </div>
        ) : (
          <div className="flex min-h-0 w-full flex-1 flex-col">
            {/* Kaydırma alanı ana alanın tam genişliğinde: çubuk sayfanın en sağında (Figma "Scroll", 6132:69603) */}
            {/* İki kenarda eşit çubuk payı: mesajlar alttaki inputla aynı hizada kalır */}
            <div
              ref={bodyRef}
              className="qodi-scrollbar min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable_both-edges]"
            >
              {/* Mesajlar (Figma "Body": 800px, 32px üst, 20px yan boşluk, 16px aralık; kullanıcı mesajı sağda) */}
              <div className="mx-auto flex w-full max-w-[800px] flex-col items-end gap-4 px-5 pt-8">
                {messages.map((m, i) =>
                  m.role === "user" ? (
                    // Kullanıcı mesajı: Blue 600 %15 zemin, üstte Blue 600 %5 çizgi, sağ alt köşe 4px
                    <div
                      key={i}
                      className="max-w-[500px] shrink-0 rounded-[24px_24px_4px_24px] border-t border-(--color-blue-600-a5) bg-(--color-blue-600-a15) p-3.5 text-base leading-[25px] font-medium tracking-[-0.16px] break-words whitespace-pre-wrap text-primary-strong"
                    >
                      {m.text}
                    </div>
                  ) : m.status === "pending" ? (
                    <QodiThinking key={i} className="w-full shrink-0 py-3" />
                  ) : m.status === "error" ? (
                    <p
                      key={i}
                      role="alert"
                      className="w-full py-3 text-base leading-[25px] tracking-[-0.16px] text-foreground-secondary"
                    >
                      Qodi’ye şu an ulaşılamıyor. Biraz sonra tekrar deneyin.
                    </p>
                  ) : (
                    <Answer key={i} answer={m.answer} />
                  )
                )}
              </div>
            </div>
            {/* Input altta (Figma: 800px, 16px üst, 32px alt, 20px yan; altında uyarı) */}
            <div className="mx-auto flex w-full max-w-[800px] shrink-0 flex-col items-center gap-4 px-5 pt-4 pb-8">
              <ChatInput
                value={value}
                onChange={setValue}
                onSubmit={send}
                onStop={stop}
                onRecordingChange={setRecording}
                pending={pending}
                inputRef={inputRef}
              />
              <p className={WARNING}>Yapay zekâ içerikleri hata içerebilir.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
