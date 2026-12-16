"use client";

import { useEffect, useMemo, useState } from "react";
import { History, Search, Trash2 } from "lucide-react";
import { getSuggestedQuestions } from "@/lib/qodi/ask-qodi";
import { readChats, type StoredChat } from "@/lib/qodi/chat-store";
import { cn } from "@/lib/utils";

// Yan paneldeki sohbet geçmişi (kullanıcı isteği, 2026-12-11). Panelin üst barındaki "Geçmiş" ikonu açar; yeni pencere
// açılmaz, sohbetin üstüne aynı zeminde gelir (altındaki sohbet ve kaydırma konumu korunur).
// - Kaynak lib/qodi/chat-store.ts (/qodi sayfasıyla ortak kayıt). Sohbetler yeniden eskiye (son mesaj zamanı), Bugün /
//   Dün / Son 7 gün / Daha eski gruplarında; her satırda başlık ve tarih (bugün ve dün saat, sonrası gün ay).
// - Üstte arama: başlıkta ve sorularda geçen kelimeyle süzer.
// - Satıra tıklayınca sohbet panelde açılır, kaldığı yerden sürer. Üzerine gelince (dokunmatikte her zaman) "Sil";
//   onay satırın içinde ("Silinsin mi?" Vazgeç / Sil). Listenin altında onaylı "Tüm geçmişi temizle".
// - Geçmiş boşsa sade boş durum ve 3 örnek soru (tıklayınca sorulur).

const DAY = 24 * 60 * 60 * 1000;
const GROUPS = ["Bugün", "Dün", "Son 7 gün", "Daha eski"] as const;
type Group = (typeof GROUPS)[number];

function groupOf(time: number, todayStart: number): Group {
  if (time >= todayStart) return "Bugün";
  if (time >= todayStart - DAY) return "Dün";
  if (time >= todayStart - 7 * DAY) return "Son 7 gün";
  return "Daha eski";
}

const timeFormat = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" });
const dayFormat = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short" });
const fullFormat = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", year: "numeric" });

function dateLabel(time: number, group: Group) {
  if (group === "Bugün" || group === "Dün") return timeFormat.format(time);
  return new Date(time).getFullYear() === new Date().getFullYear() ? dayFormat.format(time) : fullFormat.format(time);
}

const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/\s+/g, " ").trim();

const ROW_ACTION =
  "inline-flex h-7 cursor-pointer items-center rounded-full px-2.5 text-xs leading-4 font-medium tracking-[-0.12px] transition-colors focus-visible:outline-2 focus-visible:outline-primary";

export function QodiHistory({
  activeId,
  onOpen,
  onAsk,
  onDelete,
  onClear,
  className,
}: {
  /** Panelde açık sohbet (vurgulanır) */
  activeId: string;
  onOpen: (id: string) => void;
  onAsk: (question: string) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
  className?: string;
}) {
  const [chats, setChats] = useState<StoredChat[] | null>(null);
  const [query, setQuery] = useState("");
  // Silme onayı bekleyen satır / tüm geçmiş
  const [confirming, setConfirming] = useState<string | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);

  const reload = () =>
    setChats((readChats() ?? []).filter((c) => c.messages.length > 0).sort((a, b) => b.updatedAt - a.updatedAt));
  useEffect(reload, []);

  const grouped = useMemo(() => {
    const q = norm(query);
    const list = (chats ?? []).filter(
      (c) => !q || norm(c.title).includes(q) || c.messages.some((m) => m.role === "user" && norm(m.text).includes(q))
    );
    const todayStart = new Date().setHours(0, 0, 0, 0);
    return GROUPS.map((g) => ({
      group: g,
      items: list.filter((c) => groupOf(c.updatedAt, todayStart) === g),
    })).filter((g) => g.items.length);
  }, [chats, query]);

  // Kayıt okunana kadar boş (yanıp sönmesin)
  if (!chats) return <div className={className} />;

  if (!chats.length) {
    return (
      <div className={cn("flex flex-col items-center gap-5 px-6 pt-14 text-center", className)}>
        <span className="grid size-11 place-items-center rounded-full bg-background-muted text-foreground-secondary">
          <History aria-hidden="true" className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-[15px] leading-5 font-semibold tracking-[-0.15px]">Henüz sohbet yok</p>
          <p className="text-sm leading-5 tracking-[-0.14px] text-foreground-secondary">
            Qodi’ye sorduklarınız burada listelenir.
          </p>
        </div>
        <ul className="flex w-full flex-col gap-2">
          {getSuggestedQuestions().map((q) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => onAsk(q)}
                className="w-full cursor-pointer rounded-2xl border border-secondary-border bg-background px-4 py-3 text-start text-sm leading-5 font-medium tracking-[-0.14px] transition-colors hover:bg-background-muted focus-visible:outline-2 focus-visible:outline-primary"
              >
                {q}
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Arama */}
      <div className="shrink-0 px-4 pt-4 pb-2">
        <label className="flex h-10 items-center gap-2 rounded-full border-[0.5px] border-primary-border bg-background-muted px-3.5 transition-colors focus-within:border-primary">
          <Search aria-hidden="true" className="size-4 shrink-0 text-foreground-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Sohbetlerde ara"
            aria-label="Sohbetlerde ara"
            autoComplete="off"
            className="h-full min-w-0 flex-1 bg-transparent text-sm leading-5 tracking-[-0.14px] text-foreground outline-none placeholder:text-foreground-muted [&::-webkit-search-cancel-button]:hidden"
          />
        </label>
      </div>

      <div data-lenis-prevent className="qodi-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2">
        {grouped.length === 0 ? (
          <p className="px-3 pt-6 text-center text-sm leading-5 tracking-[-0.14px] text-foreground-secondary">
            “{query.trim()}” ile eşleşen sohbet yok.
          </p>
        ) : (
          grouped.map(({ group, items }) => (
            <section key={group} aria-label={group} className="pt-3">
              <h3 className="px-3 pb-1 font-mono text-xs leading-4 tracking-[0.02em] text-foreground-muted">{group}</h3>
              <ul className="flex flex-col">
                {items.map((c) => (
                  <li key={c.id} className="group relative">
                    {confirming === c.id ? (
                      <div
                        role="alertdialog"
                        aria-label={`${c.title} silinsin mi?`}
                        className="flex min-h-12 items-center gap-2 rounded-xl bg-background-muted ps-3 pe-2"
                      >
                        <p className="min-w-0 flex-1 truncate text-sm leading-5 font-medium tracking-[-0.14px]">
                          Silinsin mi?
                        </p>
                        <button
                          type="button"
                          autoFocus
                          onClick={() => setConfirming(null)}
                          className={cn(ROW_ACTION, "text-foreground hover:bg-background")}
                        >
                          Vazgeç
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDelete(c.id);
                            setConfirming(null);
                            reload();
                          }}
                          className={cn(ROW_ACTION, "bg-error text-(--color-white) hover:opacity-90")}
                        >
                          Sil
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onOpen(c.id)}
                          aria-current={c.id === activeId ? "true" : undefined}
                          className={cn(
                            "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl ps-3 pe-11 text-start transition-colors hover:bg-background-muted focus-visible:outline-2 focus-visible:outline-primary",
                            c.id === activeId && "bg-background-muted"
                          )}
                        >
                          <span
                            className={cn(
                              "min-w-0 flex-1 truncate text-sm leading-5 tracking-[-0.14px]",
                              c.id === activeId ? "font-semibold" : "font-medium"
                            )}
                          >
                            {c.title}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] leading-4 text-foreground-muted tabular-nums">
                            {dateLabel(c.updatedAt, group)}
                          </span>
                        </button>
                        {/* Sil: üzerine gelince / odakta; dokunmatik ekranda her zaman görünür */}
                        <button
                          type="button"
                          onClick={() => setConfirming(c.id)}
                          aria-label={`Sil: ${c.title}`}
                          title="Sil"
                          className="absolute end-2 top-1/2 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-background-muted text-foreground-secondary opacity-0 transition-opacity group-hover:opacity-100 hover:text-error focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-primary [@media(hover:none)]:opacity-100"
                        >
                          <Trash2 aria-hidden="true" className="size-3.5" />
                        </button>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>

      {/* Tüm geçmişi temizle (onaylı) */}
      <div className="shrink-0 border-t border-secondary-border px-4 py-3">
        {confirmAll ? (
          <div role="alertdialog" aria-label="Tüm geçmiş silinsin mi?" className="flex items-center gap-2">
            <p className="min-w-0 flex-1 text-[13px] leading-[18px] tracking-[-0.13px] text-foreground-secondary">
              Tüm sohbetler silinsin mi? Bu işlem geri alınamaz.
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => setConfirmAll(false)}
              className={cn(ROW_ACTION, "text-foreground hover:bg-background-muted")}
            >
              Vazgeç
            </button>
            <button
              type="button"
              onClick={() => {
                onClear();
                setConfirmAll(false);
                reload();
              }}
              className={cn(ROW_ACTION, "bg-error text-(--color-white) hover:opacity-90")}
            >
              Temizle
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmAll(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground-secondary transition-colors hover:text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Trash2 aria-hidden="true" className="size-3.5" />
            Tüm geçmişi temizle
          </button>
        )}
      </div>
    </div>
  );
}
