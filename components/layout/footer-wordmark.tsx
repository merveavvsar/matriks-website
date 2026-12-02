"use client";

import { useEffect, useState } from "react";
import HalftoneWordmarkFooter, { type HalftonePalette } from "@/components/ui/halftone-wordmark-footer";

// Yazı içerik alanının (1232px) genişliğine yayılır; yükseklik genişliğin %19'u, harflerin ~%20'si alt kenarın
// altında kalır
const ASPECT = "aspect-[100/19]";

// Canvas CSS değişkeni okuyamaz: renkler token’lardan çalışma anında çözülür. Zemin footer’la aynı (Background
// Secondary), noktalar sönük yazı rengi (Text Dimmed), imleçle itilen noktalar marka rengine (Primary) döner
function readTokens(): { palette: HalftonePalette; font: string } {
  const root = getComputedStyle(document.documentElement);
  const get = (name: string) => root.getPropertyValue(name).trim();
  return {
    palette: {
      background: get("--background-secondary"),
      ink: get("--text-dimmed"),
      warm: get("--primary"),
    },
    font: getComputedStyle(document.body).fontFamily,
  };
}

// Footer'ın altındaki noktalı (halftone) "matriks" yazısı; alt kenarda kırpılır. İmleç noktaları iter, tıklama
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
      fontFamily={tokens.font}
      fontWeight={800}
      crop={0.2}
      height="auto"
      className={ASPECT}
    />
  );
}
