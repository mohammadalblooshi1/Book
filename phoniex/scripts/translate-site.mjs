// Finds website text that has no Emirati version yet and asks your AI to write it.
// Uses Qwen on Ollama (OLLAMA_URL, OLLAMA_MODEL) or Claude (ANTHROPIC_API_KEY), then appends
// "English || Emirati" lines to i18n/ar-ae.txt. Run: npm run translate   (check the new lines after)
import { readFileSync, readdirSync, appendFileSync } from "node:fs";
const root = new URL("../", import.meta.url);
const norm = (s) => s.replace(/\s+/g, " ").trim();
const done = new Set(readFileSync(new URL("i18n/ar-ae.txt", root), "utf8").split("\n").filter((l) => l.includes(" || ")).map((l) => norm(l.split(" || ")[0])));
const found = new Set();
for (const f of readdirSync(new URL("public/", root)).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(new URL("public/" + f, root), "utf8").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, " ");
  for (const m of html.matchAll(/>([^<>]+)</g)) found.add(norm(m[1].replace(/&amp;/g, "&").replace(/&nbsp;/g, " ")));
  for (const m of html.matchAll(/(?:placeholder|aria-label|title)="([^"]+)"/g)) found.add(norm(m[1]));
}
const todo = [...found].filter((s) => /[A-Za-z]{2}/.test(s) && !done.has(s) && s.length < 400);
console.log(`${todo.length} phrases need Emirati`);
const SYS = "Translate each English UI phrase of the PHONIEX Intelligence website (an AI booking assistant in the UAE) into natural, friendly Emirati Arabic as an Emirati would write it on a website (e.g. شو، وايد، باچر، الحين، يديد، هيه). Keep brand and product names (PHONIEX, WhatsApp, Gmail, n8n, Ollama...), code, file names and numbers as they are. Answer with ONE JSON object mapping each English phrase exactly to its Emirati version.";
async function ask(batch) {
  const user = JSON.stringify(batch);
  if (process.env.OLLAMA_URL) {
    const r = await fetch(process.env.OLLAMA_URL.replace(/\/+$/, "") + "/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: process.env.OLLAMA_MODEL || "qwen2.5:7b", stream: false, format: "json", messages: [{ role: "system", content: SYS }, { role: "user", content: user }] }) });
    if (r.ok) { try { return JSON.parse((await r.json()).message.content); } catch {} }
  }
  if (process.env.ANTHROPIC_API_KEY) {
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" }, body: JSON.stringify({ model: "claude-opus-5-5", max_tokens: 8000, system: SYS, messages: [{ role: "user", content: user }] }) });
    const t = (await r.json()).content?.map((b) => b.text || "").join("") || "";
    return JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
  }
  throw new Error("Set OLLAMA_URL or ANTHROPIC_API_KEY first.");
}
for (let i = 0; i < todo.length; i += 30) {
  const out = await ask(todo.slice(i, i + 30));
  const lines = todo.slice(i, i + 30).filter((en) => typeof out[en] === "string" && out[en].trim()).map((en) => `${en} || ${out[en].trim().replace(/\n/g, " ")}`);
  if (lines.length) appendFileSync(new URL("i18n/ar-ae.txt", root), "\n# added by translate-site.mjs (please check)\n" + lines.join("\n") + "\n");
  console.log(`${Math.min(i + 30, todo.length)}/${todo.length}`);
}
