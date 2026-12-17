import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Kurumsal sayfalardaki şemaların ortak yapı taşları (MQTT ve FinALGO şemaları). Görsel dil kullanıcının verdiği
// referanstan (2026-12-07; noktalı zemin ve çerçeve sonra kaldırıldı, şema sayfa zemininde): ince ve köşeleri
// yumuşatılmış bağlantı hatları, hap biçimli etiketler,
// renkli halkalı daireler (kişiler / dış taraflar), marka renginde çekirdek blok ve onun açık tonunda ikincil bloklar.
// Renkler sadece token (palet ve anlamsal token'lar). Akış yönü: küçük ok uçları + hat üzerinde ilerleyen noktalar
// (hareket azaltma tercihi olan kullanıcılarda noktalar gizli).

export type Pt = [number, number];

// 24px ikon kütüphanesinden (public/images/kurumsal/*/icons) yol verileri
export const ICON_PATHS = {
  globe:
    "M18.75 17.9531L15.4615 14.0769H13.3846L12 12.6923L14.7692 8.53846H19.6154M7.15385 5.07692L8.62236 6.54543C9.41145 7.33453 9.65436 8.51795 9.23991 9.55408C8.81626 10.6132 7.79047 11.3077 6.64977 11.3077H3.69231M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z",
  activity: "M4 11.6661H8L10.0404 5L14.4382 19L15.9903 11.6661H20",
  server:
    "M16.8001 12H7.19992M16.8001 12C19.451 12 21.6001 9.85097 21.6001 7.2C21.6001 4.54903 19.451 2.4 16.8001 2.4H7.19992C4.5489 2.4 2.39984 4.54913 2.39992 7.20016C2.40001 9.85106 4.54902 12 7.19992 12M16.8001 12C19.451 12 21.6001 14.149 21.6001 16.8C21.6001 19.451 19.451 21.6 16.8001 21.6H7.19992C4.54902 21.6 2.40001 19.4511 2.39992 16.8002C2.39984 14.1491 4.54889 12 7.19992 12M17.3998 7.2H11.3998M17.3998 16.8H11.3998M6.59977 16.8902V16.8M6.59977 7.2V7.10977",
  layers:
    "M17.3999 9.82233L21.5999 11.9752L11.9999 16.8959L2.3999 11.9752L6.67667 9.78298M17.3999 14.5265L21.5999 16.6793L11.9999 21.6L2.3999 16.6793L6.67667 14.4871M11.9999 2.40002L21.5999 7.32077L11.9999 12.2415L2.3999 7.32077L11.9999 2.40002Z",
  data: "M6.24 12C6.24 13.0604 5.38039 13.92 4.32 13.92C3.25961 13.92 2.4 13.0604 2.4 12C2.4 10.9396 3.25961 10.08 4.32 10.08C5.38039 10.08 6.24 10.9396 6.24 12ZM6.24 12H17.76M17.76 12C17.76 13.0604 18.6196 13.92 19.68 13.92C20.7404 13.92 21.6 13.0604 21.6 12C21.6 10.9396 20.7404 10.08 19.68 10.08C18.6196 10.08 17.76 10.9396 17.76 12ZM17.76 4.32C17.76 5.38039 18.6196 6.24 19.68 6.24C20.7404 6.24 21.6 5.38039 21.6 4.32C21.6 3.25961 20.7404 2.4 19.68 2.4C18.6196 2.4 17.76 3.25961 17.76 4.32ZM17.76 4.32H12.24C11.7098 4.32 11.28 4.74981 11.28 5.28V18.72C11.28 19.2502 11.7098 19.68 12.24 19.68H17.76M17.76 19.68C17.76 20.7404 18.6196 21.6 19.68 21.6C20.7404 21.6 21.6 20.7404 21.6 19.68C21.6 18.6196 20.7404 17.76 19.68 17.76C18.6196 17.76 17.76 18.6196 17.76 19.68Z",
  search:
    "M11.6998 21.6H5.69979C4.37431 21.6 3.2998 20.5254 3.2998 19.2L3.2999 4.80001C3.29991 3.47453 4.37442 2.40002 5.6999 2.40002H16.5002C17.8256 2.40002 18.9002 3.47454 18.9002 4.80002V9.60002M19.5002 18.6L20.7002 19.8M20.1002 16.2C20.1002 17.8569 18.757 19.2 17.1002 19.2C15.4433 19.2 14.1002 17.8569 14.1002 16.2C14.1002 14.5432 15.4433 13.2 17.1002 13.2C18.757 13.2 20.1002 14.5432 20.1002 16.2Z",
  cache:
    "M21.6 6.6C21.6 8.58823 17.3019 10.2 12 10.2C6.69807 10.2 2.4 8.58823 2.4 6.6M21.6 6.6C21.6 4.61177 17.3019 3 12 3C6.69807 3 2.4 4.61177 2.4 6.6M21.6 6.6V17.4C21.6 19.3882 17.3019 21 12 21C6.69807 21 2.4 19.3882 2.4 17.4V6.6M21.6 12C21.6 13.9882 17.3019 15.6 12 15.6C6.69807 15.6 2.4 13.9882 2.4 12",
  mqtt: "M6.375 3L3 6.375L6.375 9.75M3 6.375H21M17.625 21L21 17.625L17.625 14.25M21 17.625H3",
  code: "M10.7999 17.7001L13.1999 6.30005M5.9999 15.9001L2.3999 12.3L5.9999 8.70005M17.9999 8.70005L21.5999 12.3L17.9999 15.9",
  bank: "M3.9999 15V12.3313M9.33323 15V12.3313M14.6666 15V12.3313M19.9999 15V12.3313M2.3999 18.4H21.5999V21.6H2.3999V18.4ZM2.3999 8.8V6.66667L11.6054 2.4L21.5999 6.66667V8.8H2.3999Z",
  laptop:
    "M20.3999 15.6V6.23077C20.3999 5.1092 19.4597 4.2 18.2999 4.2H5.6999C4.5401 4.2 3.5999 5.1092 3.5999 6.23077V15.6M20.3999 15.6C21.0626 15.6 21.5999 16.1373 21.5999 16.8V18.6C21.5999 19.2627 21.0626 19.8 20.3999 19.8H3.5999C2.93716 19.8 2.3999 19.2627 2.3999 18.6V16.8C2.3999 16.1373 2.93716 15.6 3.5999 15.6M20.3999 15.6H16.1999L14.3999 16.8H9.8999L7.7999 15.6H3.5999",
  layout:
    "M11.9999 3.00002L11.9999 21M2.3999 12H20.9999M2.3999 6.00002L2.3999 18C2.3999 19.9882 4.01168 21.6 5.9999 21.6H17.9999C19.9881 21.6 21.5999 19.9882 21.5999 18V6.00002C21.5999 4.0118 19.9881 2.40003 17.9999 2.40002L5.9999 2.40002C4.01168 2.40002 2.3999 4.0118 2.3999 6.00002Z",
  fileText: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5ZM14 3v5h5M9 13h6M9 17h6",
  userCheck:
    "M2.3999 21.6L2.40031 17.9996C2.40053 16.0116 4.01224 14.4 6.00031 14.4H13.1998M16.1999 17.4L17.3999 18.6L21.5999 14.4M14.3999 6.00002C14.3999 7.98825 12.7881 9.60002 10.7999 9.60002C8.81167 9.60002 7.1999 7.98825 7.1999 6.00002C7.1999 4.0118 8.81167 2.40002 10.7999 2.40002C12.7881 2.40002 14.3999 4.0118 14.3999 6.00002Z",
  wallet:
    "M17.7599 3.04H3.89323C3.06849 3.04 2.40168 3.92664 2.40091 4.84C2.3999 6.04 3.06849 7.22666 3.89324 7.22666H19.4666C20.6448 7.22666 21.5999 6.98179 21.5999 8.16V18.4C21.5999 19.8138 20.4538 20.96 19.0399 20.96H4.9599C3.54605 20.96 2.3999 19.8138 2.3999 18.4V5.44M16.4966 13.2633L16.4799 13.28",
  coins:
    "M9.49332 17.8821C9.09253 17.9594 8.67788 18 8.25334 18C4.79972 18 2 15.3137 2 12C2 8.68629 4.79972 6 8.25334 6C8.67788 6 9.09253 6.04059 9.49332 6.11795M22 12C22 15.3137 19.2003 18 15.7467 18C12.293 18 9.49332 15.3137 9.49332 12C9.49332 8.68629 12.293 6 15.7467 6C19.2003 6 22 8.68629 22 12Z",
  link: "M10.0115 7.45264H6.85292C5.67327 7.45264 4.53155 7.91599 3.6943 8.76564C2.85705 9.61528 2.38138 10.7545 2.40046 11.971C2.38133 13.1875 2.85719 14.3269 3.6943 15.1764C4.55051 16.0453 5.65413 16.5088 6.83382 16.5088H9.9924M13.9883 16.5474H17.1469C18.3265 16.5474 19.4683 16.084 20.3055 15.2344C21.1428 14.3847 21.6184 13.2455 21.5993 12.029C21.5993 10.8319 21.1237 9.69263 20.2864 8.84298C19.4492 7.99333 18.3266 7.51062 17.1469 7.5106H13.9883M7.25235 11.9578L16.7281 11.9578",
} as const;

export type IconName = keyof typeof ICON_PATHS;

// Halka ve nokta renkleri (palet token'ları; Tailwind sınıfları sabit yazılmalı)
export const HUES = {
  lavender: { stroke: "stroke-lavender-400", fill: "fill-lavender-400" },
  orange: { stroke: "stroke-orange-400", fill: "fill-orange-400" },
  sky: { stroke: "stroke-blue-400", fill: "fill-blue-400" },
  pink: { stroke: "stroke-red-300", fill: "fill-red-300" },
} as const;
export type Hue = keyof typeof HUES;

// Inter 13px yarı kalın için yaklaşık metin genişliği (ortalamak için)
const textWidth = (s: string, size = 13) => s.length * size * 0.56;

/** Şemanın kabı: çerçevesiz ve zeminsiz, doğrudan sayfa zemininde (kullanıcı isteği, 2026-12-07: noktalı desen ve
 *  çerçeve kaldırıldı). Dar ekranda yatay kaydırılır; çekirdek bloğun ışıltısı kesilmesin diye dikeyde biraz boşluk */
export function DiagramFrame({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("overflow-x-auto py-4", className)}>{children}</div>;
}

function Icon({ name, x, y, size, className }: { name: IconName; x: number; y: number; size: number; className: string }) {
  return (
    <path
      d={ICON_PATHS[name]}
      transform={`translate(${x} ${y}) scale(${size / 24})`}
      fill="none"
      strokeWidth={24 / size + 0.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    />
  );
}

// Köşeleri yumuşatılmış dik açılı çizgi
function roundedPath(pts: Pt[], r = 8) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === pts.length - 1) {
      d += `L${x} ${y}`;
      break;
    }
    const [px, py] = pts[i - 1];
    const [nx, ny] = pts[i + 1];
    const inLen = Math.hypot(x - px, y - py);
    const outLen = Math.hypot(nx - x, ny - y);
    const rr = Math.min(r, inLen / 2, outLen / 2);
    const ax = x - (Math.sign(x - px) * rr);
    const ay = y - (Math.sign(y - py) * rr);
    const bx = x + Math.sign(nx - x) * rr;
    const by = y + Math.sign(ny - y) * rr;
    d += `L${ax} ${ay}Q${x} ${y} ${bx} ${by}`;
  }
  return d;
}

const GAP = 3; // ok ucu ile kutu kenarı arası
function trim(a: Pt, b: Pt): Pt {
  return [b[0] - Math.sign(b[0] - a[0]) * GAP, b[1] - Math.sign(b[1] - a[1]) * GAP];
}
function chevron(from: Pt, tip: Pt) {
  const dx = Math.sign(tip[0] - from[0]);
  const dy = Math.sign(tip[1] - from[1]);
  const s = 4;
  const [px, py] = [-dy, dx];
  const bx = tip[0] - dx * s;
  const by = tip[1] - dy * s;
  return `M${bx + px * s} ${by + py * s}L${tip[0]} ${tip[1]}L${bx - px * s} ${by - py * s}`;
}

export type WireProps = {
  points: Pt[];
  /** Ok ucu: sonda (varsayılan), iki uçta ya da yok */
  head?: "end" | "both" | "none";
  dashed?: boolean;
  /** primary: platformun veri hatları; muted: diğerleri; faint: oksuz ikincil bağlantılar */
  tone?: "muted" | "primary" | "faint";
  /** Kesişimde alttaki çizgiyi açan zemin renkli şerit */
  halo?: boolean;
  /** Hat üzerinde ilerleyen nokta (yönü gösterir); "both": iki yönde */
  flow?: boolean | "both";
  /** Akış noktasının gecikmesi (saniye), noktalar aynı anda yola çıkmasın diye */
  delay?: number;
};

const WIRE_TONE = {
  muted: "stroke-foreground-muted",
  primary: "stroke-blue-500",
  faint: "stroke-primary-border",
} as const;

export function Wire({ points, head = "end", dashed, tone = "muted", halo, flow, delay = 0 }: WireProps) {
  const pts = [...points];
  if (head !== "none") pts[pts.length - 1] = trim(pts[pts.length - 2], pts[pts.length - 1]);
  if (head === "both") pts[0] = trim(pts[1], pts[0]);
  const d = roundedPath(pts);
  const cls = WIRE_TONE[tone];
  const len = pts.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  const dur = `${Math.max(1.6, len / 70).toFixed(2)}s`;
  return (
    <g fill="none" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round">
      {halo && <path d={d} strokeWidth={7} strokeLinecap="butt" className="stroke-background" />}
      <path d={d} className={cls} strokeDasharray={dashed ? "3 4" : undefined} />
      {head !== "none" && <path d={chevron(pts[pts.length - 2], pts[pts.length - 1])} className={cls} />}
      {head === "both" && <path d={chevron(pts[1], pts[0])} className={cls} />}
      {flow && (
        <circle r={2.5} className="fill-blue-400 motion-reduce:hidden" opacity={0}>
          <animateMotion dur={dur} begin={`${delay}s`} repeatCount="indefinite" path={d} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur={dur} begin={`${delay}s`} repeatCount="indefinite" />
        </circle>
      )}
      {flow === "both" && (
        <circle r={2.5} className="fill-blue-400 motion-reduce:hidden" opacity={0}>
          <animateMotion dur={dur} begin={`${delay + 0.8}s`} repeatCount="indefinite" path={d} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur={dur} begin={`${delay + 0.8}s`} repeatCount="indefinite" />
        </circle>
      )}
    </g>
  );
}

export type BlockProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
  icon?: IconName;
  eyebrow?: string;
  /** Altta küçük teknoloji etiketi (ör. Cassandra); birden fazlaysa alt alta */
  tag?: string | string[];
  /** Başlığın altında küçük açıklama satırları (ikincil metin) */
  note?: string[];
  /** Etiketler yan yana (varsayılan alt alta) */
  tagsInline?: boolean;
  /** Küçük yazı (12px başlık, 10.5px açıklama); kalabalık şemalar için */
  compact?: boolean;
  /** Başlık yazı boyutu (compact'tan önce gelir); açıklama ve satır aralıkları buna göre ölçeklenir. Geniş gösterilen
   *  şemalarda (ör. HFT) yazılar büyümesin diye */
  fontSize?: number;
  /** İkon çerçevesiz ve zeminsiz, düz; başlığın ilk satırıyla aynı hizada. Varsayılan (kullanıcı isteği, 2026-12-07: tüm
   *  şemalarda ikonlar düz); false: eski çerçeveli ikon kutusu */
  plainIcon?: boolean;
  /** core: marka renginde ana blok; tint: marka renginin açık tonu; card: nötr kart; ghost: kesikli çerçeveli, zeminsiz
   *  (Matriks dışındaki taraflar) */
  variant?: "card" | "tint" | "core" | "ghost";
  align?: "left" | "center";
};

const BLOCK = {
  card: {
    rect: "fill-background-muted stroke-primary-border",
    chip: "fill-background-secondary stroke-primary-border",
    icon: "stroke-foreground-secondary",
    text: "fill-foreground",
    eyebrow: "fill-foreground-muted",
  },
  tint: {
    rect: "fill-blue-600-a15 stroke-blue-600",
    chip: "fill-blue-600-a15 stroke-blue-600/60",
    // Açık temada (data-theme="inverse") koyu mavi tonlar; koyu temada açık
    icon: "stroke-blue-300 in-data-[theme=inverse]:stroke-blue-600",
    text: "fill-blue-200 in-data-[theme=inverse]:fill-blue-700",
    eyebrow: "fill-blue-400 in-data-[theme=inverse]:fill-blue-600",
  },
  ghost: {
    rect: "fill-transparent stroke-foreground-muted",
    chip: "fill-background-secondary stroke-primary-border",
    icon: "stroke-foreground-secondary",
    text: "fill-foreground",
    eyebrow: "fill-foreground-muted",
  },
  core: {
    rect: "fill-primary stroke-blue-500",
    chip: "fill-(--color-white)/15 stroke-(--color-white)/25",
    icon: "stroke-(--color-white)",
    text: "fill-(--color-white)",
    eyebrow: "fill-blue-200",
  },
} as const;

export function Block({
  x,
  y,
  w,
  h,
  lines,
  icon,
  eyebrow,
  tag,
  note,
  tagsInline,
  compact,
  fontSize,
  plainIcon = true,
  variant = "card",
  align = "left",
}: BlockProps) {
  const fs = fontSize ?? (compact ? 12 : 13);
  const lh = fontSize ? Math.round(fontSize * 1.3 * 10) / 10 : compact ? 15 : 16;
  const nfs = fontSize ? fontSize * 0.86 : compact ? 10.5 : 11.5;
  const nlh = fontSize ? Math.round(nfs * 1.35 * 10) / 10 : compact ? 14 : 15;
  const s = BLOCK[variant];
  const tags = tag ? (Array.isArray(tag) ? tag : [tag]) : [];
  const notes = note ?? [];
  const chip = icon ? (plainIcon ? 16 : 26) : 0;
  const eb = eyebrow ? 14 : 0;
  const noteH = notes.length ? 4 + notes.length * nlh : 0;
  const tagW = (t: string) => t.length * 6.35 + 14;
  const tagH = tags.length ? (tagsInline ? 24 : tags.length * 24) : 0;
  const textH = eb + lines.length * lh + noteH + tagH;
  const textW = Math.max(
    ...lines.map((l) => textWidth(l, fs)),
    ...notes.map((n) => n.length * nfs * 0.52),
    ...(tagsInline ? [tags.reduce((sum, t) => sum + tagW(t) + 6, -6)] : tags.map(tagW))
  );
  const groupW = chip + (chip ? 10 : 0) + textW;
  const gx = align === "center" ? x + (w - groupW) / 2 : x + (plainIcon ? 16 : 12);
  const tx = gx + chip + (chip ? 10 : 0);
  const top = y + (h - textH) / 2;
  const lineTop = top + eb;
  const noteTop = lineTop + lines.length * lh + 4;
  const tagTop = lineTop + lines.length * lh + noteH;
  // İkonsuz, ortalı ve etiketsiz kutularda her satır kendi genişliğiyle ortalanır (çok satırlı başlıklar düzgün durur)
  const centerText = align === "center" && !icon && !eyebrow && tags.length === 0;
  return (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={w - 1}
        height={h - 1}
        rx={12}
        strokeWidth={1}
        strokeDasharray={variant === "ghost" ? "4 4" : undefined}
        className={s.rect}
      />
      {icon &&
        (plainIcon ? (
          <Icon name={icon} x={gx} y={lineTop + (lh - 16) / 2} size={16} className={s.icon} />
        ) : (
          <>
            <rect x={gx} y={y + (h - chip) / 2} width={chip} height={chip} rx={8} strokeWidth={1} className={s.chip} />
            <Icon name={icon} x={gx + 5} y={y + (h - 16) / 2} size={16} className={s.icon} />
          </>
        ))}
      {eyebrow && (
        <text x={tx} y={top + 9} fontSize={9.5} fontWeight={700} letterSpacing="0.1em" className={s.eyebrow}>
          {eyebrow.toUpperCase()}
        </text>
      )}
      {lines.map((line, i) => (
        <text
          key={line}
          x={centerText ? x + w / 2 : tx}
          y={lineTop + fs * 0.92 + i * lh}
          textAnchor={centerText ? "middle" : undefined}
          fontSize={fs}
          fontWeight={600}
          className={s.text}
        >
          {line}
        </text>
      ))}
      {notes.map((n, i) => (
        <text
          key={n}
          x={centerText ? x + w / 2 : tx}
          y={noteTop + nfs * 0.95 + i * nlh}
          textAnchor={centerText ? "middle" : undefined}
          fontSize={nfs}
          fontWeight={500}
          className="fill-foreground-secondary"
        >
          {n}
        </text>
      ))}
      {tags.map((t, i) => {
        // Yan yana: öncekilerin genişliği kadar sağa; alt alta: satır satır
        const tagX = tagsInline ? tx + tags.slice(0, i).reduce((sum, p) => sum + tagW(p) + 6, 0) : tx;
        const tagY = tagsInline ? tagTop : tagTop + i * 24;
        return (
          <g key={t}>
            <rect
              x={tagX}
              y={tagY + 6}
              width={tagW(t)}
              height={18}
              rx={9}
              strokeWidth={1}
              className="fill-background-secondary stroke-primary-border"
            />
            <text x={tagX + 7} y={tagY + 18.5} fontSize={10.5} className="fill-foreground-secondary font-mono">
              {t}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Hap biçimli etiket; isteğe bağlı renkli nokta ya da ikon */
export function Pill({
  cx,
  cy,
  label,
  dot,
  icon,
  h = 28,
  w,
  fontSize = 12,
}: {
  cx: number;
  cy: number;
  label: string;
  dot?: Hue;
  icon?: IconName;
  h?: number;
  w?: number;
  fontSize?: number;
}) {
  const lead = dot ? 14 : icon ? 22 : 0;
  const tw = label.length * fontSize * 0.5;
  const width = w ?? tw + lead + 28;
  // Genişliği verilen ve noktalı / ikonlu haplar (ör. alt alta piyasa listeleri): nokta / ikon soldan sabit boşlukta,
  // metin onun yanında sola hizalı; böylece liste düzgün hizalanır ve nokta uzun metinle çakışmaz. Diğerleri: metin
  // gerçek genişliğiyle ortalanır (text-anchor), nokta / ikon tahmini metin genişliğine göre solunda
  const fixedLead = w !== undefined && lead > 0;
  const textCx = cx + lead / 2;
  const gx = fixedLead ? cx - width / 2 + 12 : textCx - tw / 2 - lead;
  return (
    <g>
      <rect
        x={cx - width / 2}
        y={cy - h / 2}
        width={width}
        height={h}
        rx={h / 2}
        strokeWidth={1}
        className="fill-background-muted stroke-primary-border"
      />
      {dot && <circle cx={gx + 3.5} cy={cy} r={3.5} className={HUES[dot].fill} />}
      {icon && <Icon name={icon} x={gx} y={cy - 8} size={16} className="stroke-foreground-secondary" />}
      <text
        x={fixedLead ? gx + lead : textCx}
        y={cy + fontSize * 0.35}
        textAnchor={fixedLead ? "start" : "middle"}
        fontSize={fontSize}
        fontWeight={600}
        className="fill-foreground"
      >
        {label}
      </text>
    </g>
  );
}

/** Renkli halkalı daire: varsayılan kişi simgesi (kare baş, yarım daire gövde), istenirse ikon */
export function Avatar({ cx, cy, hue, icon, r = 20 }: { cx: number; cy: number; hue: Hue; icon?: IconName; r?: number }) {
  const c = HUES[hue];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} strokeWidth={2} className={cn("fill-background-muted", c.stroke)} />
      {icon ? (
        <Icon name={icon} x={cx - 9} y={cy - 9} size={18} className={c.stroke} />
      ) : (
        <>
          <rect x={cx - 4} y={cy - 9} width={8} height={8} rx={2} className={c.fill} />
          <path d={`M${cx - 10} ${cy + 11}A10 10 0 0 1 ${cx + 10} ${cy + 11}Z`} className={c.fill} />
        </>
      )}
    </g>
  );
}
