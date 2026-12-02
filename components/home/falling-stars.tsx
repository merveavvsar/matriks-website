import { cn } from "@/lib/utils";

// Belirli (sunucu ve istemcide aynı) sözde rastgele sayı; yıldız zamanlamaları için
const rand = (i: number, salt: number) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// Yıldızlar (hero ve Matriks AI sahneleri): her yıldız yukarıdan uzun bir çizgi gibi düşer, nokta olarak bir süre
// parlar ve söner; bu döngü sürekli tekrar eder (kullanıcı isteği: ilk düşme animasyonu durmasın). Her yıldızın
// süresi ve gecikmesi farklı, böylece yağmur kesintisiz görünür. Konumlar sahne koordinatlarında yüzdeyle
export function FallingStars({
  stars,
  sceneWidth,
  sceneHeight,
  className,
}: {
  /** [merkez x, merkez y, çap, saydamlık] sahne pikselinde */
  stars: [number, number, number, number][];
  sceneWidth: number;
  sceneHeight: number;
  className?: string;
}) {
  return (
    <>
      {stars.map(([x, y, d, o], i) => (
        <span
          key={i}
          className={cn("absolute block animate-star-rain motion-reduce:animate-none", className)}
          style={{
            left: `${(((x - d / 2) / sceneWidth) * 100).toFixed(4)}%`,
            top: `${(((y - d / 2) / sceneHeight) * 100).toFixed(4)}%`,
            width: `${((d / sceneWidth) * 100).toFixed(4)}%`,
            aspectRatio: "1",
            opacity: o,
            // 4,5–9 sn'lik döngü; ilk turda hepsi ilk saniye içinde düşmeye başlar
            animationDuration: `${(4.5 + rand(i, 1) * 4.5).toFixed(2)}s`,
            animationDelay: `${Math.round(rand(i, 2) * 900)}ms`,
          }}
        >
          <span
            className="block size-full animate-hero-star-twinkle rounded-full bg-(--color-blue-300) motion-reduce:animate-none"
            style={{
              animationDuration: `${(2.4 + rand(i, 3) * 3.2).toFixed(2)}s`,
              animationDelay: `${(rand(i, 4) * 3).toFixed(2)}s`,
            }}
          />
        </span>
      ))}
    </>
  );
}
