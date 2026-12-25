/**
 * Misst die gebaute Seite mit Lighthouse wie auf einem langsamen Handy. Unter 95 Punkten in einem Bereich schlägt
 * die Prüfung fehl. Aufruf: `npm run lighthouse` oder mit eigenen Pfaden: `npm run lighthouse -- /faq/`
 */
import { chromium } from "@playwright/test";
import { launch } from "chrome-launcher";
import lighthouse from "lighthouse";
import { preview } from "astro";

const PATHS = ["/", "/download/", "/depot/", "/banken/", "/banken/dkb/", "/rechner/mieten-oder-kaufen/", "/vergleich/", "/faq/", "/ausprobieren/"];
const paths = process.argv.slice(2).length ? process.argv.slice(2) : PATHS;
const LIMIT = 95;
const LARGEST_PAINT = 2000;

const server = await preview({ server: { port: 4420 }, logLevel: "error" });
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ["--headless=new", "--no-sandbox"] });
let failed = false;
try {
  for (const path of paths) {
    let best;
    // Eine einzelne Messung schwankt mit der Auslastung des Rechners. Bis zu drei Versuche, der beste zählt.
    for (let i = 0; i < 3 && !(best?.good); i += 1) {
      const { lhr } = await lighthouse(`http://localhost:${server.port}${path}`, { port: chrome.port, output: "json", logLevel: "error" });
      const scores = Object.values(lhr.categories).filter((c) => c.score !== null).map((c) => ({ name: c.title, score: Math.round(c.score * 100) }));
      const paint = Math.round(lhr.audits["largest-contentful-paint"].numericValue);
      const sum = scores.reduce((total, s) => total + s.score, 0);
      const result = { scores, paint, sum, good: scores.every((s) => s.score >= LIMIT) && (path !== "/" || paint < LARGEST_PAINT), lhr };
      if (!best || sum > best.sum || (result.good && !best.good)) best = result;
    }
    console.log(`${best.good ? "✓" : "✗"} ${path}  ${best.scores.map((s) => `${s.name} ${s.score}`).join(", ")}, größtes Element nach ${best.paint} ms`);
    if (best.good) continue;
    failed = true;
    for (const audit of Object.values(best.lhr.audits)) if (audit.score !== null && audit.score < 0.9) console.log(`    ${audit.title} ${audit.displayValue ?? ""}`);
  }
} finally {
  chrome.kill();
  await server.stop();
}
process.exit(failed ? 1 : 0);
