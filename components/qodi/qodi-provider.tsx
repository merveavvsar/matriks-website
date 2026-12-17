"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { askQodi } from "@/lib/qodi/ask-qodi";
import { isDetailBlock } from "@/lib/qodi/answer-view";
import { clearChats, deleteChat, getChat, saveChat, type ChatMessage } from "@/lib/qodi/chat-store";
import { getLenis } from "@/lib/scroll-control";
import type { QodiAnswer, QodiContext } from "@/lib/qodi/types";

// Sitedeki Qodi akışının ortak durumu (kullanıcı isteği, 2026-12-09: "A seçeneği"; cevaplar ayrı sayfaya gitmeden sitenin
// üstünde açılır). Kutu (components/layout/qodi-search.tsx), kısa cevap kartı ve yan panel bu durumu paylaşır.
// - Kısa kart açıkken arka sayfa kaymaz (Lenis durdurulur; hareket azaltmada Lenis yok, sayfa kaydırması kilitlenir).
// - Yönlendirme cevabında ("HFT sayfasını aç") kartta kısa bilgi gösterilir, sonra sayfaya gidilir.
// - Uzun cevap (mode "panel" / "page") kısa kart yerine doğrudan yan panelde açılır; kısa cevap kartta kalır, karttaki
//   "Yan panelde aç" ikonu paneli açar (kullanıcı isteği, 2026-12-09). Sohbet panelde sürer ve /qodi'deki sohbet kaydına yazılır ("Tüm sohbetler").
// - Sayfa değişince (kullanıcı isteği, 2026-12-11): masaüstünde yandaki panel açık kalır (sohbet ve kaydırma konumu
//   korunur; sağlayıcı kök düzende olduğu için silinmez), yalnızca kısa kart kapanır. Telefonda alttan açılan sayfa
//   kapanır ama sohbet bellekte kalır; Qodi kutusuna dokununca aynı sohbet geri açılır (qodi-search). Yan panel
//   kendiliğinden kapanmaz; yalnızca kullanıcı kapatır
// - Geçmiş (kullanıcı isteği, 2026-12-11): paneldeki geçmiş listesinden bir sohbet açılınca (loadChat) soru-cevapları
//   kayıttan yüklenir ve sohbet kaldığı yerden sürer; açmak sohbetin tarihini değiştirmez (yalnızca yeni soru değiştirir).
//   Açık sohbet silinirse panel yeni sohbete geçer
// - Overlay (kullanıcı isteği, 2026-12-11): paneldeki "Sayfa olarak aç" / büyüt, cevabı panelin solunda overlay olarak
//   açar (openAnswer: adres /qodi/cevap/[id], app/@qodi intercepting route'u cevabı bildirir: registerOverlay). Overlay
//   açıkken gelen sayfa cevabı ("page") overlay'e geçer; kısa cevaplar yalnızca panelde. Overlay'i kapatmak (geri)
//   paneli kapatmaz; paneli kapatmak overlay'i de kapatır. "Sohbeti gizle" paneli saklar (kapatmaz), overlay kapanınca
//   panel geri gelir
// - Akış (kullanıcı isteği, 2026-12-11): cevap askQodi'den olay olay gelir; önce başlık ve mod ("streaming", bloklar boş),
//   sonra bloklar tek tek eklenir, en son "done". Uzun cevapta panel / overlay geçişi mod bilinir bilinmez yapılır.
//   Her yeni soru-cevabın runId'si var: oluşma animasyonu yalnızca bu oturumda gelen cevaplarda oynar (geçmişten
//   yüklenenlerde yok). building: overlay'de oluşmakta olan cevabın kimliği (paneldeki kartta "Oluşturuluyor")
// - Küçük düzeltmeler (kullanıcı isteği, 2026-12-11): stop ("Durdur") hazırlanan cevabı keser; o ana kadar gelen bloklar
//   kalır, tur "stopped" olur (kayda yalnızca soru yazılır). retry ("Tekrar dene") hatalı turu aynı soru ve bağlamla
//   yeniden sorar. Yönlendirme cevabında hemen gidilmez: NAVIGATE_COUNTDOWN boyunca geri sayım (navigation), "İptal"
//   (cancelNavigate) ile durur; iptal edilince cevapta sayfanın bağlantısı kalır

export type QodiTurn = {
  question: string;
  /** loading: cevap bekleniyor; streaming: başlık geldi, bloklar geliyor; done: tamamlandı; stopped: kullanıcı durdurdu */
  status: "loading" | "streaming" | "done" | "error" | "stopped";
  answer?: QodiAnswer;
  /** Bu oturumda sorulan soru-cevabın kimliği (oluşma animasyonu bir kez oynasın; geçmişten yüklenende yok) */
  runId?: string;
  /** Cevabın tamamlandığı an (ms; overlay "yeni gelen cevap mı" diye bakar) */
  doneAt?: number;
  /** Sorunun sorulduğu bağlam ("Tekrar dene" aynı bağlamla sorar) */
  context?: QodiContext;
};

/** Yönlendirme geri sayımı: hangi cevap, nereye, ne zaman (ms, Date.now) */
export type QodiNavigation = { runId: string; href: string; title: string; at: number };

/** Cevabı henüz tamamlanmamış tur (bekleniyor ya da akıyor) */
const pending = (t: QodiTurn) => t.status === "loading" || t.status === "streaming";

type View = "closed" | "popover" | "panel";

/** Overlay'de gösterilen cevap: kimlik ve sunucudan gelen hali (sohbette yoksa) */
export type OverlayEntry = { id: string; initial: QodiAnswer | null };

type QodiState = {
  turns: QodiTurn[];
  /** Son soru-cevap */
  current: QodiTurn | null;
  view: View;
  /** Panelin başlığı: sohbetin ilk sorusu */
  title: string;
  /** Kayıttaki sohbetin kimliği (geçmiş listesinde açık sohbeti vurgulamak için) */
  chatId: string;
  ask: (question: string, context: QodiContext) => void;
  /** Hazırlanan cevabı durdurur (2026-12-11) */
  stop: () => void;
  /** Hatalı turu yeniden sorar (2026-12-11) */
  retry: (turn: QodiTurn) => void;
  /** Süren yönlendirme geri sayımı ve iptali (2026-12-11) */
  navigation: QodiNavigation | null;
  cancelNavigate: () => void;
  openPanel: () => void;
  newChat: () => void;
  /** Geçmişteki sohbeti açar (2026-12-11) */
  loadChat: (id: string) => void;
  /** Sohbeti / tüm geçmişi siler (2026-12-11) */
  removeChat: (id: string) => void;
  clearHistory: () => void;
  close: () => void;
  /** Overlay'de açık cevap (adres /qodi/cevap/[id] iken); yoksa null (2026-12-11) */
  overlay: OverlayEntry | null;
  /** Cevabı overlay'de açar; overlay açıksa o cevaba geçer (geçmişe yığılmaz) */
  openAnswer: (id: string) => void;
  /** Overlay'i kapatır: tarayıcıda geri (aynı sayfa, aynı kaydırma konumu) */
  closeOverlay: () => void;
  /** app/@qodi route'u açık cevabı bildirir; dönen fonksiyon kaydı siler */
  registerOverlay: (entry: OverlayEntry) => () => void;
  /** Overlay açıkken panel saklı mı ("Sohbeti gizle") */
  chatHidden: boolean;
  setChatHidden: (hidden: boolean) => void;
  /** Overlay'de oluşmakta olan cevabın kimliği (oluşma animasyonu sürerken) */
  building: string | null;
  setBuilding: (id: string | null) => void;
};

const Ctx = createContext<QodiState | null>(null);

export function useQodi() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useQodi, QodiProvider içinde kullanılmalı");
  return value;
}

// Yönlendirmeden önceki geri sayım (ms; önceden 0,9 sn sonra doğrudan gidiliyordu, 2026-12-11)
const NAVIGATE_COUNTDOWN = 3000;
// Panelin sayfanın yanında durduğu genişlik (qodi-panel ile aynı; daha darda alttan açılan sayfa)
const DESKTOP = "(min-width: 1024px)";

const newChatId = () => `site-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const newRunId = () => `run-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function QodiProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [turns, setTurns] = useState<QodiTurn[]>([]);
  const [view, setView] = useState<View>("closed");
  // Kayıttaki sohbetin kimliği ("Yeni sohbet" ile yenilenir)
  const [chatId, setChatId] = useState(newChatId);
  const abortRef = useRef<AbortController | null>(null);
  const navTimer = useRef<number | undefined>(undefined);
  const [navigation, setNavigation] = useState<QodiNavigation | null>(null);

  // Overlay: route'un bildirdiği cevap; yalnızca adres o cevabınkiyken açık sayılır (başka sayfaya geçince alan eski
  // haliyle kalsa da overlay görünmez; geri gelince yine görünür)
  // Overlay açıkken başka cevaba geçişte (router.replace) adres, yeni cevabın route'u gelmeden değişir: o arada overlay
  // kapanmış sayılmasın (navbar ve arka sayfa bir an görünmesin; 2026-12-11), adresteki cevapla açık kalır
  const [registered, setRegistered] = useState<OverlayEntry | null>(null);
  const cevapId = pathname.startsWith("/qodi/cevap/")
    ? decodeURIComponent(pathname.slice("/qodi/cevap/".length))
    : null;
  const overlay = useMemo<OverlayEntry | null>(
    () => (registered && cevapId ? (registered.id === cevapId ? registered : { id: cevapId, initial: null }) : null),
    [registered, cevapId]
  );
  const overlayRef = useRef(overlay);
  overlayRef.current = overlay;
  const [chatHidden, setChatHidden] = useState(false);
  const [building, setBuilding] = useState<string | null>(null);

  const registerOverlay = useCallback((entry: OverlayEntry) => {
    setRegistered(entry);
    return () => setRegistered((cur) => (cur?.id === entry.id ? null : cur));
  }, []);

  const openAnswer = useCallback(
    (id: string) => {
      const href = `/qodi/cevap/${id}`;
      if (overlayRef.current) {
        if (overlayRef.current.id !== id) router.replace(href, { scroll: false });
      } else router.push(href, { scroll: false });
    },
    [router]
  );

  // Cevap adresi doğrudan açılınca (/qodi/cevap/[id] → "/?cevap=[id]"; app/qodi/cevap/[id]): adresteki parametre
  // silinir ve cevap ana sayfanın üstünde overlay olarak açılır; kapatınca ana sayfa kalır (kullanıcı isteği, 2026-12-11)
  useEffect(() => {
    const url = new URL(window.location.href);
    const id = url.searchParams.get("cevap");
    if (!id) return;
    url.searchParams.delete("cevap");
    // Geçmişteki kayıt hemen temizlenir (router.replace push'tan önce işlenmiyordu: geri "?cevap=" adresine dönüyordu)
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    // Zamanlayıcı iptal edilmez: adres ilk çalışmada temizlendiği için (geliştirme modundaki çift çalışmada) ikinci
    // çalışma hiçbir şey yapmaz, cevap bir kez açılır
    window.setTimeout(() => router.push(`/qodi/cevap/${encodeURIComponent(id)}`, { scroll: false }), 0);
  }, [router]);

  const closeOverlay = useCallback(() => {
    if (overlayRef.current) router.back();
  }, [router]);

  // Overlay kapanınca saklanan panel geri gelir
  useEffect(() => {
    if (!overlay) setChatHidden(false);
  }, [overlay]);

  const close = useCallback(() => {
    // Paneli kapatmak overlay'i de kapatır (masaüstü; telefonda alttan açılan sayfa kapanınca overlay kalır)
    if (overlayRef.current && window.matchMedia(DESKTOP).matches) router.back();
    abortRef.current?.abort();
    abortRef.current = null;
    window.clearTimeout(navTimer.current);
    setNavigation(null);
    // Yarım kalan soru kaldırılır
    setTurns((list) => list.filter((t) => !pending(t)));
    setView("closed");
  }, [router]);

  const ask = useCallback(
    (question: string, context: QodiContext) => {
      abortRef.current?.abort();
      window.clearTimeout(navTimer.current);
      setNavigation(null);
      const controller = new AbortController();
      abortRef.current = controller;
      const runId = newRunId();
      setTurns((list) => [...list.filter((t) => !pending(t)), { question, status: "loading", runId, context }]);
      setView((v) => (v === "closed" ? "popover" : v));
      // Overlay açıkken detaylı sayfası olan cevap overlay'e geçer: ilk detay bloğu gelince (bir kez)
      let answerId: string | null = null;
      let movedToOverlay = false;
      const update = (fn: (t: QodiTurn) => QodiTurn) =>
        setTurns((list) => list.map((t) => (t.runId === runId ? fn(t) : t)));
      askQodi(question, context, {
        signal: controller.signal,
        onEvent: (event) => {
          if (controller.signal.aborted) return;
          if (event.type === "start") {
            const { answer } = event;
            update((t) => ({ ...t, status: "streaming", answer }));
            // Uzun cevap (mode "panel" / "page"): kısa kart yerine doğrudan yan panel; kısa cevap kartta kalır,
            // kullanıcı karttaki ikonla panele geçer
            if (answer.mode !== "short") setView((v) => (v === "popover" ? "panel" : v));
            answerId = answer.id;
          } else {
            // Overlay açıkken detaylı sayfası olan cevap (ilk detay bloğu gelince) overlay'e geçer ve orada oluşur;
            // yalnızca yazı olan cevaplar panelde kalır (2026-12-11; önceden yalnızca "page" cevapları)
            if (!movedToOverlay && answerId && overlayRef.current && isDetailBlock(event.block)) {
              movedToOverlay = true;
              openAnswer(answerId);
            }
            update((t) =>
              t.answer ? { ...t, answer: { ...t.answer, blocks: [...t.answer.blocks, event.block] } } : t
            );
          }
        },
      })
        .then((answer) => {
          if (controller.signal.aborted) return;
          update((t) => ({ ...t, status: "done", answer, doneAt: Date.now() }));
          const target = answer.blocks.find((b) => b.type === "navigate");
          if (target?.type === "navigate") {
            setNavigation({ runId, href: target.href, title: target.title, at: Date.now() + NAVIGATE_COUNTDOWN });
            navTimer.current = window.setTimeout(() => {
              setNavigation(null);
              // Yandaki panel açık kalır (2026-12-11); kısa kart kapanır
              setView((v) => (v === "panel" ? v : "closed"));
              router.push(target.href);
            }, NAVIGATE_COUNTDOWN);
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) update((t) => ({ question: t.question, status: "error", runId }));
        });
    },
    [router, openAnswer]
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setTurns((list) => list.map((t) => (pending(t) ? { ...t, status: "stopped" } : t)));
  }, []);

  const lastContext = useRef<QodiContext | null>(null);
  lastContext.current = turns.findLast((t) => t.context)?.context ?? lastContext.current;
  const retry = useCallback(
    (turn: QodiTurn) => {
      const context = turn.context ?? lastContext.current;
      if (!context) return;
      setTurns((list) => list.filter((t) => t !== turn));
      ask(turn.question, context);
    },
    [ask]
  );

  const cancelNavigate = useCallback(() => {
    window.clearTimeout(navTimer.current);
    setNavigation(null);
  }, []);

  const openPanel = useCallback(() => setView("panel"), []);

  const newChat = useCallback(() => {
    abortRef.current?.abort();
    window.clearTimeout(navTimer.current);
    setNavigation(null);
    setTurns([]);
    setChatId(newChatId());
  }, []);

  const loadChat = useCallback((id: string) => {
    const chat = getChat(id);
    if (!chat) return;
    abortRef.current?.abort();
    window.clearTimeout(navTimer.current);
    setNavigation(null);
    // Kayıttaki mesajlar soru-cevap çiftlerine çevrilir; cevapsız kalan soru alınmaz
    const loaded: QodiTurn[] = [];
    for (const m of chat.messages) {
      if (m.role === "user") loaded.push({ question: m.text, status: "loading" });
      else if (loaded.at(-1)?.status === "loading") {
        const last = loaded[loaded.length - 1];
        if (m.status === "done") loaded[loaded.length - 1] = { ...last, status: "done", answer: m.answer };
        else if (m.status === "error") loaded[loaded.length - 1] = { ...last, status: "error" };
      }
    }
    skipSave.current = true;
    setTurns(loaded.filter((t) => t.status !== "loading"));
    setChatId(id);
  }, []);

  const removeChat = useCallback(
    (id: string) => {
      deleteChat(id);
      if (id === chatId) newChat();
    },
    [chatId, newChat]
  );

  const clearHistory = useCallback(() => {
    clearChats();
    newChat();
  }, [newChat]);

  // Geçmişten açılan sohbet olduğu gibi yazılmasın (tarihi değişmesin); sonraki soru-cevaplar yazılır
  const skipSave = useRef(false);

  // Sohbet /qodi'deki kayda yazılır (biten soru-cevaplar)
  useEffect(() => {
    if (skipSave.current) {
      skipSave.current = false;
      return;
    }
    if (!turns.some((t) => !pending(t))) return;
    const messages = turns.flatMap((t): ChatMessage[] =>
      // Durdurulan cevap yazılmaz, yalnızca soru (/qodi'deki "Durdur" ile aynı; 2026-12-11)
      t.status === "stopped"
        ? [{ role: "user", text: t.question }]
        : [
            { role: "user", text: t.question },
            t.status === "done" && t.answer
              ? { role: "assistant", status: "done", answer: t.answer }
              : t.status === "error"
                ? { role: "assistant", status: "error" }
                : { role: "assistant", status: "pending" },
          ]
    );
    saveChat({ id: chatId, title: turns[0].question, messages });
  }, [turns, chatId]);

  // Sayfa değişince kısa kart kapanır; yandaki panel açık kalır, telefonda alttan açılan sayfa kapanır (sohbet kalır)
  // (kullanıcı isteği, 2026-12-11; önceden her görünüm kapanıyordu)
  const prevPath = useRef(pathname);
  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    setView((v) => (v === "popover" || (v === "panel" && !window.matchMedia(DESKTOP).matches) ? "closed" : v));
  }, [pathname]);

  // Sohbet sürerken sitedeki düz <a> linkleri (navbar, footer, sayfa içerikleri) tam sayfa yüklemesi yerine Next
  // yönlendirmesiyle açılır; yoksa sayfa yenilenip panel ve sohbet kayboluyordu (kullanıcı isteği, 2026-12-11). Yalnızca
  // aynı sitenin sayfaları: yeni sekme, indirme, değiştirici tuşlar, salt "#..." linkleri ve dosya adresleri tarayıcıda kalır.
  // Next <Link>'leri kendi yönlendirir (defaultPrevented); window'da dinlendiği için React'in işleyicisinden sonra çalışır
  const chatting = turns.length > 0;
  useEffect(() => {
    if (!chatting) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.hasAttribute("download") || (a.target && a.target !== "_self")) return;
      const raw = a.getAttribute("href");
      if (!raw || raw.startsWith("#") || /^(mailto|tel):/i.test(raw)) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || /\.[a-z0-9]{2,5}$/i.test(url.pathname)) return;
      // Aynı sayfadaki bir bölüme giden link: tarayıcı kaydırır
      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
      e.preventDefault();
      router.push(url.pathname + url.search + url.hash);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [chatting, router]);

  // Kısa kart açıkken arka sayfa kaymaz (yan panel kendi yönetir: yandayken sayfa kayar, alttan açılınca kaymaz)
  useEffect(() => {
    if (view !== "popover") return;
    const lenis = getLenis();
    if (lenis) {
      lenis.stop();
      return () => lenis.start();
    }
    document.documentElement.classList.add("overflow-hidden");
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, [view]);

  useEffect(
    () => () => {
      abortRef.current?.abort();
      window.clearTimeout(navTimer.current);
    },
    []
  );

  const value = useMemo<QodiState>(
    () => ({
      turns,
      current: turns.at(-1) ?? null,
      view,
      title: turns[0]?.question ?? "Yeni sohbet",
      chatId,
      ask,
      stop,
      retry,
      navigation,
      cancelNavigate,
      openPanel,
      newChat,
      loadChat,
      removeChat,
      clearHistory,
      close,
      overlay,
      openAnswer,
      closeOverlay,
      registerOverlay,
      chatHidden,
      setChatHidden,
      building,
      setBuilding,
    }),
    [
      turns,
      view,
      chatId,
      ask,
      stop,
      retry,
      navigation,
      cancelNavigate,
      openPanel,
      newChat,
      loadChat,
      removeChat,
      clearHistory,
      close,
      overlay,
      openAnswer,
      closeOverlay,
      registerOverlay,
      chatHidden,
      building,
    ]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
