import { Line } from "@/components/kurumsal/blueprint-kit";
import { Bars, GlyphSquare, IC, ICON, IconTag, IGX, IGY, IllustrationFrame, Panel } from "@/components/kurumsal/illustration-kit";

// Ürün geliştirme sayfasının "Ürün Geliştirme Nedir?" bölümündeki yatay illüstrasyon (kullanıcı isteği, 2026-12-09;
// önceki: el sıkışma fotoğrafı banner.jpg). İçerik yönetim sistemi ve Mobil SDK görselleriyle aynı dil (illustration-kit),
// koyu temada. Konsept (eski sitedeki metinden: özel ürünler veya white-label çözümler, teknoloji departmanının parçası
// gibi çalışan iş ortağı): solda kurumun ihtiyacına göre tasarım taslağı (Özel ürünler), ortada bileşenlerin bir araya
// getirildiği geliştirme penceresi ve adım adım ilerleyen süreç çizgisi, sağda aynı altyapıdan farklı marka renkleriyle
// çıkan üç uygulama (White-label).

const DES = { x: 80, y: 84, w: 152, h: 124 };
const BLD = { x: 296, y: 68, w: 232, h: 184 };
const HEAD = 22;
const PH = { w: 76, h: 140 };
// Arkadan öne: farklı marka renkleri, aynı yerleşim
const PHONES = [
  { x: 696, y: 64, brand: "fill-blue-300" },
  { x: 648, y: 84, brand: "fill-sky-4" },
  { x: 600, y: 104, brand: "fill-blue-500" },
];
const FRONT = PHONES[2];

const PEN = "M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4";
const STACK = "M12 4l8 4-8 4-8-4 8-4ZM4 12l8 4 8-4M4 16l8 4 8-4";

function WindowHead({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <>
      <rect x={x + 1} y={y + 1} width={w - 2} height={HEAD - 1} className={IC.tint} />
      <path d={`M${x} ${y + HEAD + 0.5}H${x + w}`} strokeWidth={1} className={IC.frame} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 12 + i * 10} cy={y + HEAD / 2} r={3} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
      ))}
    </>
  );
}

function Phone({ x, y, brand }: { x: number; y: number; brand: string }) {
  const { w, h } = PH;
  return (
    <g>
      <Panel x={x} y={y} w={w} h={h} rx={9} />
      <rect x={x + w / 2 - 10} y={y + 6} width={20} height={3} rx={1.5} className={IC.soft} />
      {/* Marka şeridi ve logo yeri */}
      <rect x={x + 6} y={y + 14} width={w - 12} height={20} className={brand} />
      <rect x={x + 11} y={y + 20} width={8} height={8} className="fill-(--color-white)" />
      <rect x={x + 23} y={y + 22} width={22} height={4} className="fill-(--color-white)/70" />
      {/* Aynı yerleşim: grafik ve liste */}
      {[10, 16, 12, 22, 18, 28].map((bh, i) => (
        <rect key={i} x={x + 10 + i * 10} y={y + 72 - bh} width={6} height={bh} className={i === 5 ? brand : IC.mid} />
      ))}
      <path d={`M${x + 8} ${y + 74.5}H${x + w - 8}`} strokeWidth={1} className={IC.frame} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x + 8} y={y + 84 + i * 16} width={8} height={8} className={IC.soft} />
          <rect x={x + 20} y={y + 86 + i * 16} width={[28, 22, 32][i]} height={3} className={IC.mid} />
          <rect x={x + w - 22} y={y + 85 + i * 16} width={14} height={5} className={i === 0 ? brand : IC.soft} />
        </g>
      ))}
      <rect x={x + 8} y={y + h - 18} width={w - 16} height={10} className={brand} />
    </g>
  );
}

export function ProductDevIllustration() {
  const steps = [0, 1, 2, 3];
  const stepX = (i: number) => BLD.x + 28 + i * ((BLD.w - 56) / 3);
  const stepY = BLD.y + BLD.h - 20;
  const tileW = 60;
  const tileH = 40;
  const tile = (i: number) => ({ x: BLD.x + 16 + (i % 3) * (tileW + 12), y: BLD.y + HEAD + 14 + Math.floor(i / 3) * (tileH + 10) });
  return (
    <IllustrationFrame label="Ürün geliştirme: kurumun ihtiyacına göre hazırlanan tasarım, bileşenlerin bir araya getirildiği geliştirme sürecinden geçerek farklı markalarla çıkan özel ve white-label uygulamalara dönüşür">
      {/* Kılavuz çizgilere yaslanan dolgu blokları */}
      <rect x={IGX[0] - 36} y={IGY[0] - 32} width={36} height={32} className={IC.block} />
      <rect x={IGX[1]} y={IGY[1]} width={40} height={36} className={IC.block} />

      {/* Tasarım → geliştirme → uygulamalar */}
      <Line points={[[DES.x + DES.w, 140], [BLD.x, 140]]} tone="accent" dashed flow />
      <Line points={[[BLD.x + BLD.w, FRONT.y + 70], [FRONT.x, FRONT.y + 70]]} tone="accent" dashed flow delay={1} />

      {/* Tasarım taslağı */}
      <g>
        <Panel {...DES} />
        <WindowHead {...DES} />
        <rect x={DES.x + 12.5} y={DES.y + 34.5} width={56} height={44} strokeWidth={1} strokeDasharray="3 3" className={`fill-none ${IC.frame}`} />
        <path
          d={`M${DES.x + 13} ${DES.y + 35}L${DES.x + 68} ${DES.y + 78}M${DES.x + 68} ${DES.y + 35}L${DES.x + 13} ${DES.y + 78}`}
          strokeWidth={1}
          className={IC.frame}
          opacity={0.6}
        />
        <Bars x={DES.x + 80} y={DES.y + 36} widths={[58, 44, 52, 30]} gap={11} h={4} tone={IC.mid} />
        <rect x={DES.x + 12} y={DES.y + 90} width={128} height={4} className={IC.soft} />
        <rect x={DES.x + 12} y={DES.y + 100} width={48} height={12} className={IC.strong} />
        <rect x={DES.x + 66.5} y={DES.y + 100.5} width={40} height={11} strokeWidth={1} strokeDasharray="3 3" className={`fill-none ${IC.frame}`} />
        {/* Çizim imleci */}
        <path
          d="M0 0L0 20L5 15L9 23L12.5 21.5L8.5 13.5L15.5 13.5Z"
          transform={`translate(${DES.x + 112} ${DES.y + 96})`}
          strokeWidth={1}
          strokeLinejoin="round"
          className="fill-blue-300 stroke-background in-data-[theme=inverse]:fill-blue-700 in-data-[theme=inverse]:stroke-(--color-white)"
        />
        <IconTag x={DES.x} y={DES.y + DES.h} label="Özel ürünler" d={PEN} w={DES.w} />
      </g>

      {/* Geliştirme: bileşen ızgarası ve süreç çizgisi */}
      <g>
        <Panel {...BLD} />
        <WindowHead {...BLD} />
        <rect x={BLD.x + 48.5} y={BLD.y + 6.5} width={80} height={9} strokeWidth={1} className={`${IC.white} ${IC.frame}`} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const t = tile(i);
          const done = i !== 5;
          return (
            <g key={i}>
              <rect
                x={t.x + 0.5}
                y={t.y + 0.5}
                width={tileW - 1}
                height={tileH - 1}
                strokeWidth={1}
                strokeDasharray={done ? undefined : "3 3"}
                className={`${done ? IC.white : "fill-none"} ${IC.frame}`}
              />
              {i === 0 && [8, 14, 10, 20].map((bh, k) => <rect key={k} x={t.x + 10 + k * 11} y={t.y + 32 - bh} width={6} height={bh} className={k === 3 ? IC.strong : IC.mid} />)}
              {i === 1 && <Bars x={t.x + 8} y={t.y + 9} widths={[40, 30, 44, 24]} gap={7} h={3} tone={IC.mid} />}
              {i === 2 && (
                <>
                  <rect x={t.x + 10} y={t.y + 14} width={22} height={12} rx={6} className={IC.strong} />
                  <circle cx={t.x + 26} cy={t.y + 20} r={4} className="fill-(--color-white)" />
                  <rect x={t.x + 38} y={t.y + 18} width={12} height={4} className={IC.mid} />
                </>
              )}
              {i === 3 && (
                <path
                  d={`M${t.x + 8} ${t.y + 30}L${t.x + 18} ${t.y + 22}L${t.x + 28} ${t.y + 26}L${t.x + 40} ${t.y + 14}L${t.x + 52} ${t.y + 10}`}
                  fill="none"
                  strokeWidth={1.5}
                  strokeLinejoin="round"
                  className="stroke-blue-500"
                />
              )}
              {i === 4 && <GlyphSquare x={t.x + 18} y={t.y + 8} size={24} d={ICON.code} />}
              {i === 5 && (
                <path d={`M${t.x + tileW / 2} ${t.y + 13}v14M${t.x + tileW / 2 - 7} ${t.y + 20}h14`} strokeWidth={1.5} strokeLinecap="round" className="stroke-blue-500" />
              )}
            </g>
          );
        })}
        {/* Süreç çizgisi: tamamlanan adımlar dolu ve onaylı, son adım yanıp söner */}
        <path d={`M${stepX(0)} ${stepY + 0.5}H${stepX(3)}`} strokeWidth={1} className={IC.frame} />
        <path d={`M${stepX(0)} ${stepY + 0.5}H${stepX(2)}`} strokeWidth={1.5} className="stroke-blue-500" />
        {steps.map((i) =>
          i < 3 ? (
            <GlyphSquare key={i} x={stepX(i) - 7} y={stepY - 7} size={14} d={ICON.check} stroke={1.6} />
          ) : (
            <rect key={i} x={stepX(i) - 6.5} y={stepY - 6.5} width={13} height={13} strokeWidth={1} className={`${IC.white} stroke-blue-500`}>
              <animate attributeName="opacity" values="1;0.35;1" dur="1.8s" repeatCount="indefinite" />
            </rect>
          )
        )}
      </g>

      {/* Aynı altyapıdan farklı markalarla uygulamalar */}
      {PHONES.map((p) => (
        <Phone key={p.x} {...p} />
      ))}
      <IconTag x={FRONT.x} y={FRONT.y + PH.h + 8} label="White-label" d={STACK} />
    </IllustrationFrame>
  );
}
