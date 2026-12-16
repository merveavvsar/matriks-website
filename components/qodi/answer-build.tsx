"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import type { QodiBlock } from "@/lib/qodi/types";
import { cn } from "@/lib/utils";

// Qodi cevabının "oluşarak" gelmesi (kullanıcı isteği, 2026-12-11). Cevap bir anda değil, bloklar geldikçe sırayla belirir:
// etiket, başlık daktiloyla, özet kelime kelime, öne çıkanlar sırayla (onay işaretleri çizilerek), ardından bloklar
// aşağıdan hafif kayarak; tablo satırları ve kartlar tek tek, görseller bulanıktan netleşerek, rakamlar sayarak.
// - Gerçek streaming'e hazır: sıralayıcı (useBuildSequence) yalnızca o ana kadar gelmiş blokları açar; sıradaki blok
//   henüz gelmediyse bekler, gelince devam eder ("blok geldi" olayı: lib/qodi/ask-qodi.ts QodiStreamEvent).
// - Bir sonraki blok, öncekinin animasyonu yarılandığında başlar; toplam süre birkaç saniye. "Atla" (skip) tamamını
//   anında gösterir.
// - Bir kez oynar: aynı cevap (runId) aynı yerde (sohbet ya da sayfa) tekrar açılınca içerik hazır gelir (built).
// - Hareket azaltma açıksa animasyon yok, içerik doğrudan.
// - Sayfa zıplamasın: daktilo ve akışta metnin tamamı baştan yer kaplar (henüz yazılmayan kısım saydam); iskeletler son
//   boyutlara yakın.

const EASE = [0.16, 1, 0.3, 1] as const;

// ----- Bir kez oynasın -----

const built = new Set<string>();

/** Bu anahtarla (ör. "page:<runId>") animasyon oynamalı mı (ilk görüşte karar verilir). Bitince ya da en az kısa bir süre
 *  gösterildikten sonra kapanınca bir daha oynamaz */
/** Bu anahtar (ör. "page:runId") bu oturumda oluştu mu: sohbetteki "Sayfa oluştur" kartı sayfa oluşunca "Sayfa olarak aç" olur */
export function isBuilt(key: string) {
  return built.has(key);
}

export function useBuildOnce(key: string | undefined) {
  const reduce = useReducedMotion();
  const [play] = useState(() => !!key && !built.has(key) && !reduce);
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = performance.now();
    return () => {
      // Geliştirme modundaki çift bağlama hemen kapanır; gerçekten görüldüyse işaretlenir
      if (key && performance.now() - mountedAt.current > 300) built.add(key);
    };
  }, [key]);
  const markBuilt = () => {
    if (key) built.add(key);
  };
  return { animate: play, markBuilt };
}

// ----- Süreler -----

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const words = (s: string) => s.trim().split(/\s+/).length;

/** Hero'nun iç zamanlaması (ms): başlık, özet, öne çıkanlar */
export function heroTiming(block: Extract<QodiBlock, { type: "hero" }>) {
  const titleAt = 150;
  const titleMs = clamp(block.title.length * 18, 250, 450);
  const summaryAt = titleAt + titleMs;
  const summaryMs = clamp(words(block.summary) * 30, 250, 550);
  const highlightsAt = summaryAt + summaryMs * 0.6;
  const step = 90;
  const actionsAt = highlightsAt + (block.highlights?.length ?? 0) * step;
  return { titleAt, titleMs, summaryAt, summaryMs, highlightsAt, step, actionsAt, total: actionsAt + 400 };
}

/** Bloğun animasyon süresi (ms; tahmini) */
function blockDuration(block: QodiBlock): number {
  switch (block.type) {
    case "hero":
      return heroTiming(block).total;
    case "text":
      return 150 + clamp(words(block.text) * 25, 200, 700);
    case "list":
    case "steps":
      return clamp(300 + block.items.length * 80, 400, 900);
    case "comparison":
      return clamp(300 + block.rows.length * 80, 400, 1000);
    case "productCards":
    case "bento":
      return clamp(500 + block.items.length * 90, 700, 1100);
    case "stats":
      return 1000;
    case "media":
      return 900;
    default:
      return 400;
  }
}

/** Sonraki bloğun başlaması için geçmesi gereken süre: öncekinin yarısı kadar */
const leadOf = (block: QodiBlock) => Math.max(250, blockDuration(block) * 0.55);

// ----- Sıralayıcı -----

export type BuildReveal = { shown: number; instant: boolean };

/** Gelen blokları sırayla açar. enabled değilse hepsi hemen; complete: akış bitti (daha blok gelmeyecek) */
export function useBuildSequence(
  blocks: QodiBlock[],
  { enabled, complete, skip, onDone }: { enabled: boolean; complete: boolean; skip?: boolean; onDone?: () => void }
) {
  const [shown, setShown] = useState(enabled ? 0 : Number.POSITIVE_INFINITY);
  const [finished, setFinished] = useState(!enabled);
  const revealedAt = useRef(0);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const count = blocks.length;

  useEffect(() => {
    if (!enabled || finished || skip) return;
    if (shown < count) {
      // Önceki blok açıldıktan sonra geçmesi gereken süre (blok geç geldiyse beklemeden)
      const wait = shown === 0 ? 0 : Math.max(0, revealedAt.current + leadOf(blocks[shown - 1]) - performance.now());
      const id = window.setTimeout(() => {
        revealedAt.current = performance.now();
        setShown((s) => s + 1);
      }, wait);
      return () => window.clearTimeout(id);
    }
    if (complete) {
      const last = count ? blocks[count - 1] : null;
      const wait = last ? Math.max(0, revealedAt.current + blockDuration(last) - performance.now()) : 0;
      const id = window.setTimeout(() => {
        setFinished(true);
        onDoneRef.current?.();
      }, wait);
      return () => window.clearTimeout(id);
    }
  }, [enabled, finished, skip, shown, count, complete, blocks]);

  // Atla: tamamı anında
  useEffect(() => {
    if (enabled && skip && !finished) {
      setFinished(true);
      onDoneRef.current?.();
    }
  }, [enabled, skip, finished]);

  const instant = !enabled || !!skip || finished;
  return { shown: instant ? Number.POSITIVE_INFINITY : shown, instant, finished: instant };
}

/** Cevabın oluşma ayarı: key (ör. "page:<runId>"; yoksa animasyon yok), complete (akış bitti), skip ("Atla"),
 *  onBuilding (oluşma sürüyor mu; overlay'deki "Atla" ve paneldeki "Oluşturuluyor" için) */
export type BuildOptions = {
  key?: string;
  complete: boolean;
  skip?: boolean;
  onBuilding?: (building: boolean) => void;
};

/** Bir cevabın blok sıralaması (bir kez oynar) */
export function useAnswerBuild(blocks: QodiBlock[], build?: BuildOptions) {
  const once = useBuildOnce(build?.key);
  const seq = useBuildSequence(blocks, {
    enabled: once.animate,
    complete: build?.complete ?? true,
    skip: build?.skip,
    onDone: once.markBuilt,
  });
  const building = once.animate && !seq.finished;
  const onBuildingRef = useRef(build?.onBuilding);
  onBuildingRef.current = build?.onBuilding;
  useEffect(() => {
    if (!once.animate) return;
    onBuildingRef.current?.(building);
  }, [once.animate, building]);
  useEffect(() => () => onBuildingRef.current?.(false), []);
  return { reveal: { shown: seq.shown, instant: seq.instant } satisfies BuildReveal, building, animate: once.animate };
}

// ----- Blok sarmalayıcı -----

type BuildState = { animating: boolean };
const BuildCtx = createContext<BuildState>({ animating: false });
export const useBuild = () => useContext(BuildCtx);

/** Açılan bloğu aşağıdan kaydırarak getirir; içindeki satırlar ve kartlar sırayla, görseller bulanıktan netleşerek.
 *  instant: animasyonsuz (ya da "Atla" ile hemen bitir) */
export function BuildBlock({ block, instant, children }: { block: QodiBlock; instant: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const countersRef = useRef<{ controls: { stop: () => void }; node: ChildNode; text: string }[]>([]);
  // Bağlandığı anda karar verilir: hazır gelen blok animasyonsuz kalır
  const [animating] = useState(!instant);
  const active = animating && !instant;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!animating || !el || block.type === "hero") return;
    // Rakamlar sayarak (stats; ortak StatGrid'e dokunmadan, metin düğümü üzerinden). "25", "60+", "%40" gibi tek sayılı
    // değerler; diğerleri olduğu gibi
    const counters =
      block.type === "stats"
        ? [...el.querySelectorAll<HTMLElement>("li .tabular-nums")].flatMap((n, k) => {
            const node = n.firstChild;
            const m = node?.nodeValue?.match(/^(%?)(\d+)([+%]?)$/);
            if (!node || !m) return [];
            const [text, pre, num, post] = m;
            node.nodeValue = `${pre}0${post}`;
            const controls = animate(0, Number(num), {
              duration: 0.8,
              delay: 0.25 + k * 0.08,
              ease: "easeOut",
              onUpdate: (v) => (node.nodeValue = `${pre}${Math.round(v)}${post}`),
              onComplete: () => (node.nodeValue = text),
            });
            return [{ controls, node, text }];
          })
        : [];
    countersRef.current = counters;
    const items = [...el.querySelectorAll<HTMLElement>("li, tbody tr")];
    items.forEach((n, k) => {
      n.style.animation = `qodi-rise 0.45s cubic-bezier(0.16, 1, 0.3, 1) ${120 + k * 80}ms both`;
    });
    el.querySelectorAll<HTMLElement>("img").forEach((img) => {
      const k = Math.max(
        0,
        items.findIndex((n) => n.contains(img))
      );
      img.style.animation = `qodi-unblur 0.9s ease ${200 + k * 80}ms both`;
    });
    // Kapanışta (ve geliştirme modundaki çift çalıştırmada) sayaçlar durur, asıl değer geri yazılır
    return () =>
      counters.forEach(({ controls, node, text }) => {
        controls.stop();
        node.nodeValue = text;
      });
  }, [animating, block.type]);

  // Atla: süren satır / görsel / sayaç animasyonları hemen biter
  useEffect(() => {
    if (!instant || !animating) return;
    ref.current?.querySelectorAll<HTMLElement>("li, tbody tr, img").forEach((n) => (n.style.animation = "none"));
    countersRef.current.forEach(({ controls, node, text }) => {
      controls.stop();
      node.nodeValue = text;
    });
  }, [instant, animating]);

  return (
    <BuildCtx.Provider value={{ animating: active }}>
      <motion.div
        ref={ref}
        initial={animating ? { opacity: 0, y: 14 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: instant ? 0 : 0.45, ease: EASE }}
      >
        {children}
      </motion.div>
    </BuildCtx.Provider>
  );
}

// ----- Metin efektleri -----

/** rAF ile 0 → 1 ilerleme (delay sonra duration boyunca); animasyon yoksa 1 */
function useProgress(active: boolean, delay: number, duration: number) {
  const [p, setP] = useState(active ? 0 : 1);
  useEffect(() => {
    if (!active) {
      setP(1);
      return;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const v = clamp((now - start) / duration, 0, 1);
      setP(v);
      if (v < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, delay, duration]);
  return p;
}

/** Daktilo: harf harf yazılır; metnin tamamı baştan yer kaplar (yazılmayan kısım saydam) */
export function Typed({ text, delay = 0, duration }: { text: string; delay?: number; duration: number }) {
  const { animating } = useBuild();
  const p = useProgress(animating, delay, duration);
  if (p >= 1) return <>{text}</>;
  const n = Math.round(p * text.length);
  return (
    <>
      <span aria-hidden="true">
        {text.slice(0, n)}
        <span className="text-transparent">{text.slice(n)}</span>
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}

/** Akış: kelime kelime belirir; metnin tamamı baştan yer kaplar */
export function Streamed({ text, delay = 0, duration }: { text: string; delay?: number; duration: number }) {
  const { animating } = useBuild();
  const p = useProgress(animating, delay, duration);
  if (p >= 1) return <>{text}</>;
  const parts = text.split(/(\s+)/);
  const total = parts.filter((w) => w.trim()).length;
  const n = Math.ceil(p * total);
  let i = 0;
  return (
    <>
      <span aria-hidden="true">
        {parts.map((w, k) => {
          if (!w.trim()) return w;
          const visible = i++ < n;
          return (
            <span key={k} className={cn("transition-opacity duration-300", visible ? "opacity-100" : "opacity-0")}>
              {w}
            </span>
          );
        })}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}

/** Onay işareti: animasyonda çizilerek */
export function DrawCheck({ className, delay = 0 }: { className?: string; delay?: number }) {
  const { animating } = useBuild();
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn("size-4 shrink-0 text-primary", className)}>
      <motion.path
        d="M3.5 8.5l3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animating ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, delay: delay / 1000, ease: "easeOut" }}
      />
    </svg>
  );
}

/** Animasyonda gecikmeli belirme (hero'nun parçaları) */
export function Appear({
  delay = 0,
  className,
  children,
  as = "div",
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
  as?: "div" | "li" | "p";
}) {
  const { animating } = useBuild();
  const Comp = as === "li" ? motion.li : as === "p" ? motion.p : motion.div;
  return (
    <Comp
      className={className}
      initial={animating ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay / 1000, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

// ----- İskelet -----

const BONE = "rounded-lg bg-background-muted motion-safe:animate-pulse";

/** Sayfa cevabının hero'su gelene kadar: hero düzeninde soluk yer tutucular */
export function HeroSkeleton() {
  return (
    <div aria-hidden="true" className="@container">
      <div className="grid gap-8 @3xl:grid-cols-[minmax(0,1fr)_minmax(220px,300px)] @3xl:gap-12">
        <div className="flex flex-col gap-4">
          <span className={cn(BONE, "h-5 w-32")} />
          <span className="flex flex-col gap-2.5">
            <span className={cn(BONE, "h-9 w-[92%] @2xl:h-11")} />
            <span className={cn(BONE, "h-9 w-[70%] @2xl:h-11")} />
          </span>
          <span className="flex flex-col gap-2">
            <span className={cn(BONE, "h-5 w-full max-w-[600px]")} />
            <span className={cn(BONE, "h-5 w-[80%] max-w-[520px]")} />
          </span>
          <span className="mt-2 flex gap-2">
            <span className={cn(BONE, "h-11 w-36 rounded-full")} />
            <span className={cn(BONE, "h-11 w-44 rounded-full")} />
          </span>
        </div>
        <div className="flex flex-col gap-3 border-t border-secondary-border pt-6 @3xl:border-t-0 @3xl:border-s @3xl:ps-8 @3xl:pt-1">
          <span className={cn(BONE, "h-4 w-24")} />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={cn(BONE, "h-5 w-[85%]")} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Sıradaki bloklar gelene kadar: "Sayfa hazırlanıyor" ve kart boyutunda yer tutucu */
export function BlockSkeleton({ label = "Sayfa hazırlanıyor" }: { label?: string }) {
  return (
    <div className="flex flex-col gap-4">
      <p role="status" className="flex items-center gap-2.5 text-sm leading-5 tracking-[-0.14px] text-foreground-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/qodi/loading.svg"
          alt=""
          width={16}
          height={16}
          className="size-4 animate-spin [animation-duration:1.6s] motion-reduce:animate-none"
        />
        {label}
      </p>
      <div aria-hidden="true" className="grid gap-4 @2xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <span className={cn(BONE, "h-[220px] rounded-2xl")} />
        <span className="hidden flex-col gap-4 @2xl:flex">
          <span className={cn(BONE, "h-[102px] rounded-2xl")} />
          <span className={cn(BONE, "h-[102px] rounded-2xl")} />
        </span>
      </div>
    </div>
  );
}
