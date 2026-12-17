"use client";

import { useEffect, useState } from "react";
import HalftoneWordmarkFooter, { type HalftonePalette } from "@/components/ui/halftone-wordmark-footer";

// Yazı içerik alanının (1232px) genişliğine yayılır; yükseklik genişliğin %19'u, harflerin ~%20'si alt kenarın
// altında kalır
const ASPECT = "aspect-[100/19]";

// Canvas CSS değişkeni okuyamaz: renkler token’lardan çalışma anında çözülür. Zemin footer’la aynı (Background
// Secondary)
// Kare piksel modu (kullanıcı isteği, 2026-12-08): tek renk gri, lekesiz. Harfin içi sönük yazı rengi (Text Dimmed),
// aralarında seyrek ve kenarlarda dağınık bir ton açık pikseller (Text Muted); itilen pikseller ana yazı rengine
// (Text Primary) döner. Tokenlar temaya göre: koyu temada koyu, açık temada açık griler
function readTokens(): { palette: HalftonePalette; font: string; tones: string[] } {
  const root = getComputedStyle(document.documentElement);
  const get = (name: string) => root.getPropertyValue(name).trim();
  const base = get("--text-dimmed");
  const light = get("--text-muted");
  return {
    palette: {
      background: get("--background-secondary"),
      ink: base,
      warm: get("--text-primary"),
    },
    font: getComputedStyle(document.body).fontFamily,
    tones: [base, base, base, light, light, light],
  };
}

// Footer'ın altındaki kare pikselli "matriks" yazısı; alt kenarda kırpılır. İmleç pikselleri iter, tıklama
// dalga yayar
export function FooterWordmark() {
  const [tokens, setTokens] = useState<ReturnType<typeof readTokens> | null>(null);

  useEffect(() => {
    setTokens(readTokens());
  }, []);

  // Renkler okunana kadar aynı yükseklikte boş alan (sayfa zıplamasın)
  if (!tokens) return <div aria-hidden="true" className={ASPECT} />;

  return (
    <HalftoneWordmarkFooter
      wordmark="matriks"
      label=""
      meta=""
      columns={[]}
      backToTop={false}
      palette={tokens.palette}
      pixel={{ tones: tokens.tones, flat: true }}
      fontFamily={tokens.font}
      fontWeight={800}
      crop={0.2}
      height="auto"
      className={ASPECT}
    />
  );
}
