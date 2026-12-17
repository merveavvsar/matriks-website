import type { ReactNode } from "react";
import { ICON_PATHS, type IconName } from "@/components/kurumsal/diagram-kit";

// Çizgisel ("blueprint") şemaların ortak yapı taşları (kullanıcı isteği, 2026-12-08; referans: Browserbase'in çizgisel
// ürün illüstrasyonları). Matriks Analist (MQTT) ve FinALGO şemaları bu dili kullanır:
// - Panel: ince çerçeve, kenarlara yakın ve panel boyunca uzanan kılavuz çizgiler
// - Kutu: köşeleri neredeyse keskin, 1px çerçeve; ikon ve mono etiket (cümle düzeninde, yalnızca ilk harf büyük)
// - Pencere: başlık şeridinde ○○○ (ve isteğe bağlı sağda teknoloji adı), gövdede metinsiz küçük çizim, altta başlık
// - Hat: düz, oksuz; akış yönünü hat üzerinde ilerleyen küçük kareler gösterir (hareket azaltma tercihinde gizli)
// Referanstaki turuncu vurgu yerine marka mavisi; diğer çizgi ve çubuklar gökyüzü tonlarında (sky-*). Renkler token;
// koyu tema varsayılan, açık temada (data-theme="inverse") koyu tonlar.

export type Pt = [number, number];

export const BP = {
  panel: "fill-background-secondary stroke-primary-border",
  guide: "stroke-primary-border",
  /** Kesişimde alttaki çizgiyi açan, panel zemini renginde şerit */
  halo: "stroke-background-secondary",
  box: "fill-background stroke-sky-4/70 in-data-[theme=inverse]:fill-(--color-white) in-data-[theme=inverse]:stroke-sky-4",
  accentBox: "fill-blue-600-a10 stroke-blue-500",
  line: "stroke-sky-4/70 in-data-[theme=inverse]:stroke-sky-4",
  faint: "stroke-sky-4/35 in-data-[theme=inverse]:stroke-sky-5",
  accent: "stroke-blue-500",
  label: "fill-foreground-secondary",
  accentLabel: "fill-blue-300 in-data-[theme=inverse]:fill-blue-600",
  muted: "fill-foreground-muted",
  bar: "fill-sky-4 in-data-[theme=inverse]:fill-sky-3",
  thin: "fill-sky-4/35 in-data-[theme=inverse]:fill-sky-6",
  accentFill: "fill-blue-500",
  dot: "stroke-sky-4 in-data-[theme=inverse]:stroke-sky-3",
} as const;

/** 10.5px Geist Mono karakter genişliği (tarayıcıda ölçüldü) */
export const MONO = 6.35;

export function BpIcon({ name, x, y, size, className }: { name: IconName; x: number; y: number; size: number; className: string }) {
  return (
    <path
      d={ICON_PATHS[name]}
      transform={`translate(${x} ${y}) scale(${size / 24})`}
      fill="none"
      strokeWidth={24 / size}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    />
  );
}

/** Mono etiket (yazıldığı gibi) */
export function Label({
  x,
  y,
  children,
  anchor = "start",
  size = 10.5,
  className = BP.label,
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
  size?: number;
  className?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} className={`font-mono ${className}`}>
      {children}
    </text>
  );
}

/** Panel ve kılavuz çizgiler (gx: dikey, gy: yatay çizgilerin konumları) */
export function Panel({ w, h, gx, gy }: { w: number; h: number; gx: number[]; gy: number[] }) {
  return (
    <>
      <rect x={0.5} y={0.5} width={w - 1} height={h - 1} rx={4} strokeWidth={1} className={BP.panel} />
      <g strokeWidth={1} className={BP.guide}>
        {gx.map((x) => (
          <path key={`x${x}`} d={`M${x + 0.5} 0V${h}`} />
        ))}
        {gy.map((y) => (
          <path key={`y${y}`} d={`M0 ${y + 0.5}H${w}`} />
        ))}
      </g>
    </>
  );
}

/** İnce çerçeveli kutu; ikon (ya da renkli kare işaret) ve mono etiket ortalı, çok satırlıysa alt alta */
export function Box({
  x,
  y,
  w,
  h,
  lines,
  icon,
  marker,
  accent,
  dashed,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
  icon?: IconName;
  /** İkon yerine küçük dolu kare (renk sınıfı, ör. "fill-lavender-400") */
  marker?: string;
  accent?: boolean;
  /** Kesikli çerçeve: Matriks dışı servisler */
  dashed?: boolean;
}) {
  const lead = icon ? 22 : marker ? 15 : 0;
  const textW = Math.max(...lines.map((l) => l.length * MONO));
  const gx = x + (w - lead - textW) / 2;
  const lh = 14;
  const top = y + h / 2 - (lines.length * lh) / 2;
  return (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={w - 1}
        height={h - 1}
        rx={2}
        strokeWidth={1}
        strokeDasharray={dashed ? "3 3" : undefined}
        className={accent ? BP.accentBox : BP.box}
      />
      {icon && <BpIcon name={icon} x={gx} y={y + h / 2 - 7} size={14} className={accent ? BP.accent : BP.dot} />}
      {marker && <rect x={gx} y={y + h / 2 - 3.5} width={7} height={7} className={marker} />}
      {lines.map((l, i) => (
        <Label key={l} x={gx + lead} y={top + 10.5 + i * lh} className={accent ? BP.accentLabel : BP.label}>
          {l}
        </Label>
      ))}
    </g>
  );
}

/** 9px mono çip etiketinin genişliği (MONO × 9/10.5 karakter + iç boşluk) */
export const chipW = (label: string) => Math.round(label.length * MONO * (9 / 10.5) + 14);

/** Küçük çerçeveli etiket (bileşen adı: OMS, REST API…) */
export function Chip({ x, y, label, accent }: { x: number; y: number; label: string; accent?: boolean }) {
  const w = chipW(label);
  return (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={w - 1}
        height={17}
        rx={2}
        strokeWidth={1}
        className={accent ? "fill-blue-500/10 stroke-blue-500/60" : `fill-none ${BP.faint}`}
      />
      <Label x={x + w / 2} y={y + 12.5} anchor="middle" size={9} className={accent ? BP.accentLabel : BP.muted}>
        {label}
      </Label>
    </g>
  );
}

/** Çipleri yan yana dizer; center verilirse satırı o x'e ortalar */
export function Chips({ x, y, labels, accent, center }: { x: number; y: number; labels: string[]; accent?: boolean; center?: boolean }) {
  const gap = 6;
  const total = labels.reduce((s, l) => s + chipW(l), 0) + gap * (labels.length - 1);
  let cx = center ? x - total / 2 : x;
  return (
    <g>
      {labels.map((l) => {
        const at = cx;
        cx += chipW(l) + gap;
        return <Chip key={l} x={at} y={y} label={l} accent={accent} />;
      })}
    </g>
  );
}

/**
 * Başlıklı kart: üstte ikon + başlık; altında (varsa) not satırları ya da çipler. Katman / modül kutuları için.
 * center: başlık ve çipler ortalı.
 */
export function Card({
  x,
  y,
  w,
  h,
  title,
  icon,
  notes,
  chips,
  accent,
  dashed,
  center,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  icon: IconName;
  notes?: string[];
  /** Tek satır ya da satır satır çipler */
  chips?: string[] | string[][];
  accent?: boolean;
  dashed?: boolean;
  center?: boolean;
}) {
  const headW = 22 + title.length * MONO;
  const hx = center ? x + (w - headW) / 2 : x + 12;
  const chipRows = chips ? (Array.isArray(chips[0]) ? (chips as string[][]) : [chips as string[]]) : [];
  return (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={w - 1}
        height={h - 1}
        rx={2}
        strokeWidth={1}
        strokeDasharray={dashed ? "3 3" : undefined}
        className={accent ? BP.accentBox : BP.box}
      />
      <BpIcon name={icon} x={hx} y={y + 11} size={14} className={accent ? BP.accent : BP.dot} />
      <Label x={hx + 22} y={y + 22} className={accent ? BP.accentLabel : BP.label}>
        {title}
      </Label>
      {notes?.map((n, i) => (
        <Label key={n} x={hx} y={y + 42 + i * 13} size={10} className={BP.muted}>
          {n}
        </Label>
      ))}
      {chipRows.map((row, i) => (
        <Chips key={i} x={center ? x + w / 2 : hx} y={y + 34 + i * 24} labels={row} accent={accent} center={center} />
      ))}
    </g>
  );
}

/** Hat üzerindeki ya da yanındaki küçük not (9px mono) */
export function Note({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <Label x={x} y={y} anchor={anchor} size={9} className={BP.label}>
      {children}
    </Label>
  );
}

/** Grup çerçevesi (Server, FPGA, HOST…): ince çerçeve, sol üst kenarda çerçeveyi kesen küçük etiket */
export function Group({ x, y, w, h, label, accent }: { x: number; y: number; w: number; h: number; label: string; accent?: boolean }) {
  const stroke = accent ? "stroke-blue-500/50" : BP.faint;
  const tw = chipW(label) - 2;
  return (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={w - 1}
        height={h - 1}
        rx={4}
        strokeWidth={1}
        className={`${accent ? "fill-blue-600-a5" : "fill-none"} ${stroke}`}
      />
      <rect x={x + 10.5} y={y - 8} width={tw} height={17} rx={2} strokeWidth={1} className={`fill-background-secondary ${stroke}`} />
      <Label x={x + 10.5 + tw / 2} y={y + 4} anchor="middle" size={9} className={accent ? BP.accentLabel : BP.muted}>
        {label}
      </Label>
    </g>
  );
}

export const WINDOW_HEAD = 20;

/** Pencere başlıklı kart: ○○○ ve sağda (varsa) teknoloji adı; gövdede çizim (children), altta başlık */
export function Window({
  x,
  y,
  w,
  h,
  title,
  tech,
  accent,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  tech?: string;
  accent?: boolean;
  children: ReactNode;
}) {
  return (
    <g>
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={2} strokeWidth={1} className={accent ? BP.accentBox : BP.box} />
      <path d={`M${x} ${y + WINDOW_HEAD + 0.5}H${x + w}`} strokeWidth={1} className={accent ? BP.accent : BP.line} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 11 + i * 9} cy={y + WINDOW_HEAD / 2} r={2.6} fill="none" strokeWidth={1} className={accent ? BP.accent : BP.dot} />
      ))}
      {tech && (
        <Label x={x + w - 10} y={y + 13.5} anchor="end" size={9} className={accent ? BP.accentLabel : BP.muted}>
          {tech}
        </Label>
      )}
      {children}
      <Label x={x + 12} y={y + h - 12} className={accent ? BP.accentLabel : BP.label}>
        {title}
      </Label>
    </g>
  );
}

/** Mavi kare işaretli satırlar (log / mesaj listesi gibi; metinsiz) */
export function LogArt({ x, y, widths }: { x: number; y: number; widths: number[] }) {
  return (
    <g>
      {widths.map((w, i) => (
        <g key={i}>
          <rect x={x} y={y + i * 14 + 1} width={6} height={6} className={BP.accentFill} />
          <rect x={x + 12} y={y + i * 14 + 2} width={w} height={4} rx={1} className={i === 1 ? "fill-blue-500/70" : "fill-blue-500/30"} />
        </g>
      ))}
    </g>
  );
}

/** Son kullanıcı: çizgisel kişi simgesi */
export function User({ cx, cy, r = 14 }: { cx: number; cy: number; r?: number }) {
  return (
    <g fill="none" strokeWidth={1}>
      <circle cx={cx} cy={cy} r={r - 0.5} className={BP.box} />
      <circle cx={cx} cy={cy - 3} r={3.6} className={BP.dot} />
      <path d={`M${cx - 6.5} ${cy + 7.5}C${cx - 5.5} ${cy + 2.5} ${cx + 5.5} ${cy + 2.5} ${cx + 6.5} ${cy + 7.5}`} strokeLinecap="round" className={BP.dot} />
    </g>
  );
}

export type LineProps = {
  points: Pt[];
  /** accent: Matriks'in veri hattı (mavi); faint: ikincil bağlantılar */
  tone?: "line" | "accent" | "faint";
  dashed?: boolean;
  /** Kesişimde alttaki çizgiyi açan şerit */
  halo?: boolean;
  /** Hat üzerinde ilerleyen kare; "both": iki yönde */
  flow?: boolean | "both";
  delay?: number;
};

const linePath = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join("");

export function Line({ points, tone = "line", dashed, halo, flow, delay = 0 }: LineProps) {
  const d = linePath(points);
  const accent = tone === "accent";
  const len = points.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);
  const dur = `${Math.max(1.6, len / 60).toFixed(2)}s`;
  const square = (begin: number, reverse?: boolean) => (
    <rect x={-1.75} y={-1.75} width={3.5} height={3.5} className={`${accent ? BP.accentFill : "fill-sky-4"} motion-reduce:hidden`} opacity={0}>
      <animateMotion
        dur={dur}
        begin={`${begin}s`}
        repeatCount="indefinite"
        path={d}
        {...(reverse ? { keyPoints: "1;0", keyTimes: "0;1", calcMode: "linear" } : {})}
      />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur={dur} begin={`${begin}s`} repeatCount="indefinite" />
    </rect>
  );
  return (
    <g>
      {halo && <path d={d} fill="none" strokeWidth={6} className={BP.halo} />}
      <path d={d} fill="none" strokeWidth={1} strokeDasharray={dashed ? "3 3" : undefined} className={BP[tone]} />
      {flow && square(delay)}
      {flow === "both" && square(delay + 0.8, true)}
    </g>
  );
}
