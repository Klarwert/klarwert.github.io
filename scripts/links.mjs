/** Prüft alle Links nach außen auf der gebauten Website. Tote landen in tote-links.md, daraus macht der wöchentliche Ablauf ein Issue. */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const REPORT = "tote-links.md";
const found = new Map();
for (const file of readdirSync("dist", { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html")))
  for (const [, url] of readFileSync(`dist/${file}`, "utf8").matchAll(/<a [^>]*?href="(https?:[^"]+)"/g)) {
    const clean = url.replaceAll("&amp;", "&").split("#")[0];
    found.set(clean, [...(found.get(clean) ?? []), `/${file.replace("index.html", "")}`]);
  }

async function check(url) {
  for (let i = 0; i < 3; i += 1) {
    try {
      const { status } = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Linkpruefung)", "Accept-Language": "de" }, signal: AbortSignal.timeout(20_000) });
      // Nur was sicher weg ist, zählt. Viele Seiten weisen Programme ab (403, 429), obwohl es sie gibt.
      if (status === 404 || status === 410) return `Fehler ${status}`;
      if (status < 500) return null;
    } catch (error) {
      if (error.cause?.code === "ENOTFOUND" && i === 2) return "Adresse gibt es nicht";
    }
    await new Promise((done) => setTimeout(done, 2000));
  }
  return null;
}

const dead = [];
const queue = [...found.keys()];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let url = queue.pop(); url; url = queue.pop()) {
    const problem = await check(url);
    if (problem) dead.push(`- ${url}: ${problem}. Steht auf ${[...new Set(found.get(url))].slice(0, 5).map((p) => `\`${p}\``).join(", ")}`);
  }
}));
if (existsSync(REPORT)) rmSync(REPORT);
if (dead.length) writeFileSync(REPORT, `Diese Links auf der Website führen ins Leere:\n\n${dead.sort().join("\n")}\n`);
console.log(dead.length ? dead.join("\n") : `Alle ${found.size} Links nach außen sind erreichbar oder antworten zumindest.`);
