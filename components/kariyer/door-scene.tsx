"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";

// Matriks'te hayat sahnesi: "gerçeklikten koda geçiş". Markanın çıkış noktası olan filme atıf, ama film görüntüsü değil:
// yeşil yok, renkler token paletinden (koyu zemin, soluk karakterler, marka mavisi vurgular); karakterler yalnızca 0/1
// değil, piyasa dilinden (rakamlar, %, ▲▼, ₺, MTRKS / XU100 gibi semboller).
// Kurumsal'daki dağ sahnesiyle aynı kurgu (components/kurumsal/kurumsal-hero.tsx → MountainScene): ekrana sabit bir katman,
// sayfa önünden kayar, sahnenin sonu sayfadaki data-scene-end işaretidir.
//  1. Karanlık bir duvarda aralık duran gölge bir kapı (kullanıcının paylaştığı referans: ışık hüzmeli siluet kapı);
//     masaüstünde sağda ve yukarıda (yazı ve sekmeler solda), telefonda yazının altında ortada.
//     Kanat sağdan menteşeli, zeminle aynı renkte, yalnızca arkasındaki ışıkla seçilir; soldaki aralıktan sızan ışık
//     yere, yazıya doğru bir hüzme düşürür,
//     duvara hafif bir hale vurur.
//  2. Kaydırınca kanat içeri doğru açılır, aralık ve hüzme genişler; kamera kapıya yaklaşır.
//  3. Yaklaştıkça kapının ardındaki parlak ışık söner ve arkada akan veri görünür; açıklık bütün ekranı kaplar (akış
//     büyütülmez, net kalsın diye yalnızca görünen alanı açıklıkla kırpılır).
//  4. Akış yavaşlar ve bir katman onu koyulaştırır: "Matriks'te biz" metni önünde okunur.
// Hareket azaltılmışsa kapı yok, son kare: koyulaşmış, durağan bir akış.
// Sahne yalnızca Matriks'te hayat sekmesinde görünür; Açık pozisyonlar'da (az hareket isteği) soluklaşıp durur.

const ACTIVE_PATH = "/kariyer/matrikste-hayat";

// Akıştaki karakterler: çoğunlukla 0/1, arada rakam ve piyasa işaretleri; bazı sütunlar bir sembolü yukarıdan aşağı yazar
const GLYPHS = "01010110100101101001234567890%.,▲▼₺+−";
const WORDS = ["MTRKS", "XU100", "BIST", "VIOP", "USDTRY", "XAUTRY", "EURTRY", "XU030"];
const FONT = 14;
const STEP = 18;
const FRAME_MS = 33;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeIn = (t: number) => t * t * t;

type Column = { y: number; speed: number; bright: boolean; word: string; wi: number; prev: string; row: number };

export function DoorScene({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const insideRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const doorRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const leafRef = useRef<SVGPolygonElement>(null);
  const handleRef = useRef<SVGRectElement>(null);
  const beamRef = useRef<SVGPolygonElement>(null);
  const beamSoftRef = useRef<SVGPolygonElement>(null);
  const haloRef = useRef<SVGRectElement>(null);
  const gradRef = useRef<SVGLinearGradientElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const active = pathname === ACTIVE_PATH;

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;

    // Renkler token'lardan (koyu tema); canvas CSS değişkeni okuyamadığı için çözülmüş değerleri alınır
    const css = getComputedStyle(canvas);
    const token = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
    const BLUE = token("--color-blue-500", "#4f6ef7");
    const BLUE_HEAD = token("--color-blue-300", BLUE);
    const DIM = token("--text-muted", "#888");
    const font = `${FONT}px ${css.fontFamily}`;

    let W = 0;
    let H = 0;
    let cols: Column[] = [];
    let end = 1;
    let speedMul = 1;
    let visible = true;
    let raf = 0;
    let last = 0;

    const newColumn = (y: number): Column => ({
      y,
      speed: 0.22 + Math.random() * 0.45,
      bright: Math.random() < 0.25,
      word: Math.random() < 0.12 ? WORDS[Math.floor(Math.random() * WORDS.length)] : "",
      wi: 0,
      prev: "",
      row: -1,
    });
    const glyph = (c: Column) => {
      if (c.word && c.wi < c.word.length) return c.word[c.wi++];
      c.word = "";
      return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = font;
      ctx.textBaseline = "top";
      const rows = H / STEP;
      cols = Array.from({ length: Math.ceil(W / STEP) }, () => newColumn(-Math.random() * rows));
      if (reduce) return drawStatic();
      // Kapı açıldığında akış dolu görünsün: ilk karede birkaç saniyelik akış önceden çizilir
      for (let k = 0; k < 160; k++) step();
    };

    // Hareket azaltılmışsa tek kare: ekrana dağılmış, soluk karakterler
    const drawStatic = () => {
      ctx.clearRect(0, 0, W, H);
      for (let x = 0; x < W; x += STEP) {
        for (let y = 0; y < H; y += STEP) {
          if (Math.random() > 0.35) continue;
          const bright = Math.random() < 0.15;
          ctx.globalAlpha = 0.2 + Math.random() * 0.5;
          ctx.fillStyle = bright ? BLUE : DIM;
          ctx.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)], x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      // İzler: her karede canvas biraz silinir (zemin CSS'ten gelir, canvas saydam kalır)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.06)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        c.y += c.speed * speedMul;
        const row = Math.floor(c.y);
        if (row === c.row) continue;
        const x = i * STEP;
        // Bir önceki baş karakter gövde rengine döner, yeni satıra parlak baş yazılır
        if (c.prev && c.row >= 0) {
          ctx.globalAlpha = c.bright ? 0.85 : 0.5;
          ctx.fillStyle = c.bright ? BLUE : DIM;
          ctx.clearRect(x, c.row * STEP, STEP, STEP);
          ctx.fillText(c.prev, x, c.row * STEP);
        }
        const ch = glyph(c);
        ctx.globalAlpha = c.bright ? 1 : 0.8;
        ctx.fillStyle = c.bright ? BLUE_HEAD : DIM;
        ctx.fillText(ch, x, row * STEP);
        c.prev = ch;
        c.row = row;
        if (row * STEP > H && Math.random() > 0.96) cols[i] = newColumn(-Math.random() * 12);
      }
      ctx.globalAlpha = 1;
    };
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (t - last < FRAME_MS) return;
      last = t;
      step();
    };

    const setRunning = () => {
      const run = active && !reduce && visible && !document.hidden;
      if (run && !raf) raf = requestAnimationFrame(frame);
      if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    // Kaydırmaya bağlı sahne. Ölçüler ekran yüksekliğine göre (vh): kanat 0–0.9 arasında 35° → 88° açılır, kamera
    // 0.15–1.0 arasında yaklaşır, kapının ardındaki ışık yaklaşmanın %15–70'i arasında söner, akış 0.9–1.4 arasında
    // koyulaşır, 1.3'ten sonra yavaşlar. Sayfa, metin gelmeden önce bu geçişe yer bırakır (Matriks'te hayat'taki boşluk;
    // app/kariyer/(sekmeler)/matrikste-hayat/page.tsx)
    const update = () => {
      const y = window.scrollY;
      const vh = H || window.innerHeight;
      speedMul = 1 - 0.6 * clamp((y - 1.3 * vh) / vh);
      // Sahnenin sonuna (bağlılık rakamı) yaklaşırken akış biraz daha koyulaşır: rakamın arkası sakin kalsın
      const shade = reduce
        ? 0.82
        : clamp((y - 0.9 * vh) / (0.5 * vh)) * 0.6 + clamp((y - (end - 0.9 * vh)) / (0.5 * vh)) * 0.22;
      if (shadeRef.current) shadeRef.current.style.opacity = String(shade);
      const wasVisible = visible;
      visible = y < end + vh;
      if (wasVisible !== visible) setRunning();

      const door = doorRef.current;
      const inside = insideRef.current;
      const svg = svgRef.current;
      const group = groupRef.current;
      if (reduce || !door || !inside || !svg || !group) {
        if (inside) inside.style.clipPath = "none";
        return;
      }
      // Kapı açıklığının (dönüşümsüz) yeri; offset* değerleri transform'dan etkilenmez
      const w = door.offsetWidth;
      const h = door.offsetHeight;
      const L = door.offsetLeft;
      const T = door.offsetTop;
      const R = L + w;
      const B = T + h;
      const cx = L + w / 2;
      const cy = T + h / 2;

      const open = easeInOut(clamp(y / (0.9 * vh)));
      const zoom = easeIn(clamp((y - 0.15 * vh) / (0.85 * vh)));

      // Kanat sağdan menteşeli, içeri açılır: serbest kenar sola değil menteşeye doğru gelir ve uzaklaştıkça kısalır
      const angle = ((35 + 53 * open) * Math.PI) / 180;
      const free = R - w * Math.cos(angle);
      const d = h * 0.07 * Math.sin(angle);
      leafRef.current?.setAttribute("points", `${R},${T} ${free},${T + d} ${free},${B - d} ${R},${B}`);
      handleRef.current?.setAttribute("x", String(free + 7));
      handleRef.current?.setAttribute("y", String(cy));
      // Yere düşen hüzme: kapının sol kenarındaki aralıktan çıkar, izleyiciye ve sola (yazıya) doğru genişleyerek söner
      const gap = free - L;
      const F = B + Math.max(260, H - B + 40);
      const beam = `${L},${B} ${free},${B} ${free - gap * 0.3 + 40},${F} ${L - gap * 4 - 280},${F}`;
      beamRef.current?.setAttribute("points", beam);
      beamSoftRef.current?.setAttribute("points", beam);
      gradRef.current?.setAttribute("y1", String(B));
      gradRef.current?.setAttribute("y2", String(F));
      const halo = haloRef.current;
      if (halo) {
        halo.setAttribute("x", String(L));
        halo.setAttribute("y", String(T));
        halo.setAttribute("width", String(gap));
        halo.setAttribute("height", String(h));
      }

      // Kamera yaklaşırken kapıya döner: kapının ortası ekranın ortasına kayar (kapı sağda duruyor; yalnızca büyüseydi
      // açıklık ekranı sağdan kaplar, solda uzun süre boş karanlık kalırdı). Kayma yaklaşmadan önce başlar ve biter
      const pan = easeInOut(clamp((y - 0.1 * vh) / (0.6 * vh)));
      const px = cx + (W / 2 - cx) * pan;
      const py = cy + (H / 2 - cy) * pan;
      // Açıklığın ekranı tamamen kaplaması için gereken büyüme (biraz payla)
      const sMax = 1.08 * Math.max(px / (w / 2), (W - px) / (w / 2), py / (h / 2), (H - py) / (h / 2));
      const s = 1 + (sMax - 1) * zoom;
      group.style.transformOrigin = `${cx}px ${cy}px`;
      group.style.transform = `translate(${px - cx}px, ${py - cy}px) scale(${s})`;
      svg.style.opacity = String(1 - clamp((zoom - 0.4) / 0.3));
      if (beamRef.current) beamRef.current.style.opacity = String(1 - clamp(zoom * 1.4));
      if (lightRef.current) lightRef.current.style.opacity = String(1 - clamp((zoom - 0.15) / 0.55));

      const hw = (w / 2) * s;
      const hh = (h / 2) * s;
      const top = Math.max(0, py - hh);
      const left = Math.max(0, px - hw);
      const right = Math.max(0, W - (px + hw));
      const bottom = Math.max(0, H - (py + hh));
      inside.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px)`;
    };

    const measure = () => {
      const marker = root.querySelector<HTMLElement>("[data-scene-end]");
      const bottom = marker ? marker.getBoundingClientRect().top + window.scrollY : root.offsetHeight;
      end = Math.max(1, bottom - window.innerHeight);
      update();
    };

    const onResize = () => {
      resize();
      measure();
    };
    const onVisibility = () => setRunning();

    resize();
    measure();
    setRunning();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", update);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active, reduce]);

  return (
    // overflow-clip: sabit katmanın negatif alt boşluğu sahnenin sonunda bir sonraki bölümün üstüne taşmasın
    <div ref={rootRef} className="relative overflow-clip">
      <div
        aria-hidden="true"
        className={`pointer-events-none sticky top-0 -mb-[100vh] h-screen overflow-hidden transition-opacity duration-500 ${active ? "animate-hero-fade opacity-100 motion-reduce:animate-none" : "opacity-0"}`}
      >
        {/* Kapı açıklığının yeri (görünmez): sahne ölçüleri buradan alınır */}
        <div
          ref={doorRef}
          className="absolute inset-x-0 top-[calc(var(--nav-height)+400px)] mx-auto h-[240px] w-[120px] md:top-[calc(var(--nav-height)+330px)] md:h-[300px] md:w-[150px] lg:top-[calc(var(--nav-height)+96px)] lg:right-[max(calc(var(--container-padding)+80px),calc((100vw-1232px)/2+180px))] lg:left-auto lg:mx-0 lg:h-[min(470px,calc(100vh-var(--nav-height)-200px))] lg:w-[min(225px,calc((100vh-var(--nav-height)-200px)*0.48))]"
        />

        {/* Kapının öbür tarafı: veri akışı ve önünde parlak ışık (yaklaştıkça söner); görünen alan açıklıkla kırpılır */}
        <div ref={insideRef} className="absolute inset-0" style={{ clipPath: "inset(50%)" }}>
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 55% at 50% 62%, color-mix(in srgb, var(--color-blue-500) 30%, transparent), transparent 75%)",
            }}
          />
          <canvas ref={canvasRef} className="absolute inset-0 size-full font-mono" />
          <div
            ref={lightRef}
            className="absolute inset-0 motion-reduce:hidden"
            style={{ background: "linear-gradient(to bottom, var(--color-blue-100), var(--color-blue-200) 60%, var(--color-blue-300))" }}
          />
        </div>

        {/* Kanat, hüzme ve hale: koordinatlar ekran pikseli (viewBox yok), kaydırmayla güncellenir */}
        <svg ref={svgRef} className="absolute inset-0 size-full overflow-visible motion-reduce:hidden">
          <defs>
            <linearGradient ref={gradRef} id="kariyer-beam" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--color-blue-200)", stopOpacity: 0.75 }} />
              <stop offset="0.45" style={{ stopColor: "var(--color-blue-400)", stopOpacity: 0.22 }} />
              <stop offset="1" style={{ stopColor: "var(--color-blue-500)", stopOpacity: 0 }} />
            </linearGradient>
            <filter id="kariyer-soft" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="28" />
            </filter>
          </defs>
          <g ref={groupRef} className="will-change-transform">
            {/* Duvara vuran hale ve hüzmenin buğusu (bulanık kopya) */}
            <rect ref={haloRef} filter="url(#kariyer-soft)" style={{ fill: "var(--color-blue-500)", opacity: 0.45 }} />
            <polygon ref={beamSoftRef} fill="url(#kariyer-beam)" filter="url(#kariyer-soft)" opacity={0.6} />
            <polygon ref={beamRef} fill="url(#kariyer-beam)" />
            {/* Kanat: zeminle aynı renk, yalnızca arkasındaki ışıkla seçilir; serbest kenarda küçük bir kol */}
            <polygon ref={leafRef} className="fill-background" />
            <rect ref={handleRef} width="7" height="2" rx="1" style={{ fill: "var(--color-blue-200)", opacity: 0.8 }} />
          </g>
        </svg>

        <div ref={shadeRef} className="absolute inset-0 bg-background opacity-0" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
