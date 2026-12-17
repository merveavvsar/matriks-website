// Belirli (sunucu ve istemcide aynı) sözde rastgele sayı; piksel zamanlamaları için
const rand = (i: number, salt: number) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Piksel ızgarasının adımı ve kare boyu (sahne pikselinde); iletişim bölümündeki piksel manzaradaki gibi kare */
const GRID = 8;
const SIZE = 6;

// Gökyüzü pikselleri (hero ve Matriks AI sahneleri; kullanıcı isteği, 2026-12-09): önceki düşen yıldızların yerinde,
// ızgaraya oturan küçük kareler yerinde yavaşça belirip söner. Göze batmasın diye düşme, büyüme yok; yalnızca
// saydamlık. Her pikselin süresi, gecikmesi ve en yüksek parlaklığı farklı, böylece gökyüzü sürekli ama sakin yanıp
// söner. Konumlar sahne koordinatlarında yüzdeyle
export function TwinklingPixels({
  stars,
  sceneWidth,
  sceneHeight,
}: {
  /** [merkez x, merkez y, çap, saydamlık] sahne pikselinde (önceki yıldız konumları) */
  stars: [number, number, number, number][];
  sceneWidth: number;
  sceneHeight: number;
}) {
  return (
    <>
      {stars.map(([x, y, d, o], i) => {
        const gx = Math.round(x / GRID) * GRID;
        const gy = Math.round(y / GRID) * GRID;
        // Büyük yıldızlar biraz daha parlak; hepsi yumuşak
        const peak = Math.min(1, o) * (d > 3 ? 0.9 : 0.55 + rand(i, 5) * 0.3);
        const tone = rand(i, 6) < 0.3 ? "bg-(--color-sky-200)" : "bg-(--color-blue-300)";
        return (
          <span
            key={i}
            className={`absolute block animate-sky-pixel motion-reduce:animate-none ${tone}`}
            style={
              {
                left: `${(((gx - SIZE / 2) / sceneWidth) * 100).toFixed(4)}%`,
                top: `${(((gy - SIZE / 2) / sceneHeight) * 100).toFixed(4)}%`,
                width: `${((SIZE / sceneWidth) * 100).toFixed(4)}%`,
                aspectRatio: "1",
                "--pixel-peak": peak.toFixed(2),
                opacity: (peak * 0.4).toFixed(2),
                // 4–9 sn'lik döngü; eksi gecikme ile ilk anda hepsi farklı evrede
                animationDuration: `${(4 + rand(i, 1) * 5).toFixed(2)}s`,
                animationDelay: `-${(rand(i, 2) * 9).toFixed(2)}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </>
  );
}
