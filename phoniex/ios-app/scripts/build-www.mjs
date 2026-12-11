// Builds ios-app/www from the website's /public pages and adds the app layer (app/phx-app.js) to each page.
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync, statSync, copyFileSync } from "node:fs";
import { join } from "node:path";
const root = new URL("..", import.meta.url).pathname, site = join(root, "..");
const www = join(root, "www");
rmSync(www, { recursive: true, force: true });
cpSync(join(site, "public"), www, { recursive: true });
copyFileSync(join(site, "src/app/icon.svg"), join(www, "icon.svg"));
copyFileSync(join(root, "app/phx-app.js"), join(www, "phx-app.js"));
let n = 0;
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) return walk(p);
  if (!f.endsWith(".html")) return;
  const s = readFileSync(p, "utf8");
  if (s.includes("/phx-app.js")) return;
  writeFileSync(p, s.replace(/<head([^>]*)>/i, '<head$1><script src="/phx-app.js"></script>'));
  n++;
});
walk(www);
console.log(`www: ${n} pages with the PHONIEX app layer`);
