// "güncel tokens/" klasöründeki JSON'lardan styles/tokens.css üretir.
// Çalıştırma: npm run tokens
import { readFileSync, writeFileSync } from "node:fs";

const TOKENS_DIR = "güncel tokens";
const read = (p) => JSON.parse(readFileSync(new URL(`../${TOKENS_DIR}/${p}`, import.meta.url)));

const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([key, val]) => {
    if (val && typeof val === "object" && ("value" in val || "$value" in val)) {
      return [[prefix + key, val.value ?? val.$value]];
    }
    return val && typeof val === "object" ? flatten(val, `${prefix}${key}.`) : [];
  });

const slug = (s) =>
  s.toLowerCase().replace(/[%()]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// "Grey.400- %80 opacity" -> --color-grey-400-a80
const baseName = (key) => `--color-${slug(key.replace("- %", " a").replace(" opacity", ""))}`;

const semantic = (file) =>
  flatten(read(file)).map(([key, val]) => {
    const ref = /^\{(.+)\}$/.exec(val);
    return `  --${slug(key)}: ${ref ? `var(${baseName(ref[1])})` : val};`;
  });

const base = flatten(read("Base Colours/Mode 1.json")).map(([k, v]) => `  ${baseName(k)}: ${v};`);

const css = `/* Otomatik üretildi (scripts/build-tokens.mjs). Elle düzenlemeyin. */

/* Base colours — Tailwind'in varsayılan paleti kapalı; sadece bu renkler kullanılabilir. */
@theme static {
  --color-*: initial;
${base.join("\n")}
}

/* Semantic tokens — Default (koyu) */
:root,
[data-theme="default"] {
${semantic("Tokens/Default.json").join("\n")}
}

/* Semantic tokens — Inverse (açık) */
[data-theme="inverse"] {
${semantic("Tokens/Inverse.json").join("\n")}
}
`;

writeFileSync(new URL("../styles/tokens.css", import.meta.url), css);
console.log("styles/tokens.css güncellendi");
