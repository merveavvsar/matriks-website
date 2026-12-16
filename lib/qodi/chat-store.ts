import type { QodiAnswer } from "@/lib/qodi/types";

// Qodi sohbetlerinin tarayıcıdaki kaydı (yalnızca bu tarayıcıda). /qodi sohbet sayfası ve sitedeki yan panel aynı kaydı
// kullanır: panelde başlayan sohbet /qodi'de "Son sohbetler"de görünür (kullanıcı isteği, 2026-12-09).
// - Oluşturma ve son güncelleme tarihi (kullanıcı isteği, 2026-12-11: yan paneldeki geçmiş listesi tarihe göre gruplanır).
//   Tarihsiz eski kayıtlar okunurken bozulmadan taşınır: tarih sohbet kimliğindeki zamandan ("site-<zaman>" /
//   "<zaman>"; zaman base36 milisaniye), çıkmazsa listedeki sırasına göre birer gün geriye; taşınan liste bir kez yazılır.
// TODO: Qodi API'si bağlanınca sohbet geçmişi sunucudan gelecek

export type ChatMessage =
  | { role: "user"; text: string }
  | { role: "assistant"; status: "pending" }
  | { role: "assistant"; status: "done"; answer: QodiAnswer }
  | { role: "assistant"; status: "error" };

export type StoredChat = {
  id: string;
  title: string;
  messages: ChatMessage[];
  /** Oluşturma ve son mesaj zamanı (ms) */
  createdAt: number;
  updatedAt: number;
};

/** Kaydedilecek sohbet: tarihler verilmezse saveChat doldurur */
export type ChatDraft = Omit<StoredChat, "createdAt" | "updatedAt"> & Partial<Pick<StoredChat, "createdAt">>;

// v4: tipli cevap blokları (2026-12-09). Tarih alanları eklenince anahtar değişmedi (2026-12-11): eski kayıtlar okunurken taşınır
export const CHATS_KEY = "qodi-chats-v4";

const DAY = 24 * 60 * 60 * 1000;
// Kimlikten çıkan zamanın makul aralığı (2024 – yarın)
const MIN_TIME = Date.UTC(2024, 0, 1);

/** Sohbet kimliğindeki oluşturma zamanı ("site-lxyz1234ab12" / "lxyz1234ab12": ilk 8 karakter base36 ms) */
function timeFromId(id: string): number | null {
  const t = parseInt(id.replace(/^site-/, "").slice(0, 8), 36);
  return Number.isFinite(t) && t > MIN_TIME && t < Date.now() + DAY ? t : null;
}

type RawChat = Omit<StoredChat, "createdAt" | "updatedAt"> & Partial<Pick<StoredChat, "createdAt" | "updatedAt">>;

export function readChats(): StoredChat[] | null {
  try {
    const raw = window.localStorage.getItem(CHATS_KEY);
    if (!raw) return null;
    const list = JSON.parse(raw) as RawChat[];
    let migrated = false;
    const now = Date.now();
    const chats = list.map((c, i): StoredChat => {
      if (c.createdAt && c.updatedAt) return c as StoredChat;
      migrated = true;
      const created = c.createdAt ?? timeFromId(c.id) ?? now - i * DAY;
      return { ...c, createdAt: created, updatedAt: c.updatedAt ?? created };
    });
    if (migrated) writeChats(chats);
    return chats;
  } catch {
    return null;
  }
}

export function writeChats(chats: StoredChat[]) {
  try {
    window.localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
  } catch {
    // Depolama doluysa / kapalıysa sessizce geç
  }
}

/** Sohbeti kaydeder (varsa günceller; oluşturma tarihi korunur, son güncelleme şimdi) ve listenin en üstüne alır.
 *  Bekleyen cevaplar kaydedilmez */
export function saveChat(chat: ChatDraft) {
  const messages = chat.messages.filter((m) => !("status" in m && m.status === "pending"));
  if (!messages.length) return;
  const list = readChats() ?? [];
  const now = Date.now();
  const createdAt = list.find((c) => c.id === chat.id)?.createdAt ?? chat.createdAt ?? now;
  writeChats([{ ...chat, messages, createdAt, updatedAt: now }, ...list.filter((c) => c.id !== chat.id)]);
}

/** Kimliğiyle kayıtlı sohbet */
export function getChat(id: string): StoredChat | null {
  return readChats()?.find((c) => c.id === id) ?? null;
}

/** Sohbeti siler (2026-12-11) */
export function deleteChat(id: string) {
  writeChats((readChats() ?? []).filter((c) => c.id !== id));
}

/** Tüm geçmişi siler (2026-12-11). Kayıt boş liste olarak kalır (/qodi örnek sohbetleri yeniden doldurmasın) */
export function clearChats() {
  writeChats([]);
}

/** Kimliğiyle kayıtlı bir cevap (tam sayfa cevap için; sohbetlerin içinde aranır) */
export function findStoredAnswer(id: string): QodiAnswer | null {
  for (const chat of readChats() ?? []) {
    for (const m of chat.messages) {
      if ("status" in m && m.status === "done" && m.answer.id === id) return m.answer;
    }
  }
  return null;
}
