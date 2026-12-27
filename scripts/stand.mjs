/**
 * Merkt sich je Seite, wann sich ihr Inhalt zuletzt geändert hat: /stand.json auf der Website enthält Prüfwert
 * und Datum. Beim nächsten Bau wird damit verglichen. Daraus entstehen das Datum in der Sitemap und die Liste
 * für IndexNow (.astro/geaendert.json), ohne dass jemand etwas pflegen muss.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SITE = "https://thesarium.github.io";

async function published() {
  try {
    const response = await fetch(`${SITE}/stand.json`, { signal: AbortSignal.timeout(10_000) });
    return response.ok ? await response.json() : {};
  } catch {
    return {};
  }
}

/** Nur der sichtbare Text zählt. Neue Bildnamen oder ein anderer Aufbau sind keine Änderung am Inhalt. */
const textOf = (html) =>
  (/<main[\s\S]*<\/main>/.exec(html)?.[0] ?? html)
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");

export default function stand() {
  return {
    name: "stand",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const before = await published();
        const today = new Date().toISOString().slice(0, 10);
        const now = {};
        const maps = readdirSync(dist).filter((name) => /^sitemap-\d+\.xml$/.test(name));
        for (const map of maps) {
          const xml = readFileSync(dist + map, "utf8").replace(/<url><loc>([^<]+)<\/loc><\/url>/g, (_, loc) => {
            const path = new URL(loc).pathname;
            const hash = createHash("sha256").update(textOf(readFileSync(`${dist}${path.slice(1)}index.html`, "utf8"))).digest("hex").slice(0, 16);
            now[path] = before[path]?.hash === hash ? before[path] : { hash, date: today };
            return `<url><loc>${loc}</loc><lastmod>${now[path].date}</lastmod></url>`;
          });
          writeFileSync(dist + map, xml);
        }
        const changed = Object.keys(now).filter((path) => before[path]?.hash !== now[path].hash);
        writeFileSync(`${dist}stand.json`, JSON.stringify(now));
        writeFileSync(".astro/geaendert.json", JSON.stringify(changed));
        logger.info(`${Object.keys(now).length} Seiten, ${changed.length} seit der Veröffentlichung geändert`);
      },
    },
  };
}
