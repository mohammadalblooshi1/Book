// Turns i18n/ar-ae.txt ("English || Emirati" lines) into public/i18n/ar-ae.js for the website.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const norm = (s) => s.replace(/\s+/g, " ").trim();
const dict = {};
for (const line of readFileSync(new URL("../i18n/ar-ae.txt", import.meta.url), "utf8").split("\n")) {
  if (!line.trim() || line.startsWith("#")) continue;
  const i = line.indexOf(" || ");
  if (i < 0) continue;
  const en = norm(line.slice(0, i)), ar = line.slice(i + 4).trim();
  if (en && ar) dict[en] = ar;
}
mkdirSync(new URL("../public/i18n/", import.meta.url), { recursive: true });
writeFileSync(new URL("../public/i18n/ar-ae.js", import.meta.url), "/* generated from i18n/ar-ae.txt by scripts/build-i18n.mjs */\nwindow.PHX_AR=" + JSON.stringify(dict) + ";\n");
console.log(`i18n: ${Object.keys(dict).length} Emirati phrases`);
