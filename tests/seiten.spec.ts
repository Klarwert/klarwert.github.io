/** Prüft jede Seite der gebauten Website: Zugänglichkeit, Breite, Links, Angaben für Suchmaschinen und Anfragen nach außen. */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const DIST = "dist/";
const SITE = "https://thesarium.github.io";
const RELEASE = JSON.parse(readFileSync(".release.json", "utf8")) as { tag: string };
const html = readdirSync(DIST, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html") && !f.startsWith("ausprobieren/app/"));
// Kurzadressen wie /macos leiten nur weiter.
const PAGES = html.map((file) => ({ path: `/${file.replace(/index\.html$/, "")}`, source: readFileSync(DIST + file, "utf8") })).filter(({ source }) => !source.includes('http-equiv="refresh"'));
const find = (source: string, pattern: RegExp) => pattern.exec(source)?.[1]?.replaceAll("&amp;", "&") ?? "";
const title = (source: string) => find(source, /<title>([^<]*)</);
const description = (source: string) => find(source, /<meta name="description" content="([^"]*)"/);

/** Die Datei zu einer Adresse der eigenen Website */
function target(url: URL): string | undefined {
  const path = decodeURIComponent(url.pathname);
  return [path.endsWith("/") ? `${path}index.html` : path].map((p) => p.slice(1)).find((p) => existsSync(DIST + p));
}

for (const { path, source } of PAGES) {
  test(`${path} ist für alle bedienbar und passt auf jeden Bildschirm`, async ({ browser }) => {
    const errors: string[] = [];
    const outside = new Set<string>();
    for (const colorScheme of ["light", "dark"] as const) {
      const context = await browser.newContext({ colorScheme, reducedMotion: "reduce" });
      const page = await context.newPage();
      // GitHub weist Testrechner bei zu vielen Anfragen ab. Das sagt nichts über die Seite aus.
      await page.route("https://api.github.com/**", (route) => route.fulfill({ json: { tag_name: RELEASE.tag, assets: [] } }));
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && errors.push(m.text()));
      page.on("request", (r) => { const { host, protocol } = new URL(r.url()); if (/^http/.test(protocol) && !host.startsWith("localhost")) outside.add(host); });
      await page.goto(path);
      // Das mitlaufende Ergebnis am Handy verdeckt je nach Stelle gerade ein Feld. Beim Scrollen gibt es das wieder frei.
      await page.addStyleTag({ content: ".peek { position: static !important; }" });
      for (const width of colorScheme === "light" ? [320, 390, 768, 1440] : [1440]) {
        await page.setViewportSize({ width, height: 900 });
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over, `Bei ${width} Pixeln ragt etwas über den Rand`).toBeLessThanOrEqual(0);
        if (width !== 390 && width !== 1440) continue;
        await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 160)} ${v.nodes[0].failureSummary?.slice(0, 200)}`), `${colorScheme}, ${width}`).toEqual([]);
      }
      await context.close();
    }
    expect(errors).toEqual([]);
    // Einzige Anfrage nach außen: die Download-Seite fragt GitHub nach der neuesten Version.
    expect([...outside]).toEqual(path === "/download/" ? ["api.github.com"] : []);
    expect(source).not.toMatch(/<(script|iframe|img|link)[^>]+(src|href)="https?:\/\/(?!thesarium\.github\.io)[^"]+"/);
  });
}

test("Jede Seite lässt nur ihre eigenen Skripte zu", async ({ page }) => {
  for (const { path, source } of PAGES) {
    const policy = /<meta http-equiv="content-security-policy" content="([^"]*)"/i.exec(source)?.[1] ?? "";
    const scripts = /script-src ([^;]*)/.exec(policy)?.[1] ?? "";
    expect(scripts, path).toContain("sha256-");
    expect(scripts, path).not.toMatch(/unsafe|https?:|\*/);
    // Die Regel gilt erst ab ihrer Stelle im Quelltext.
    expect(source.slice(0, source.indexOf(policy)), path).not.toMatch(/<script(?! type="application\/ld\+json")/);
  }
  // Untergeschobener Code läuft nicht, auch nicht über ein Attribut.
  await page.goto("/");
  await page.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "window.fremd = true";
    document.body.append(script);
    document.body.insertAdjacentHTML("beforeend", '<img src="data:," onerror="window.fremd = true">');
  });
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => "fremd" in window)).toBe(false);
});

test("Titel, Beschreibung und Überschrift stimmen auf jeder Seite", () => {
  const seen = new Map<string, string>();
  for (const { path, source } of PAGES) {
    const [t, d] = [title(source), description(source)];
    expect.soft(t.length, `${path}: Titel „${t}“`).toBeLessThanOrEqual(60);
    expect.soft(t.length, `${path}: Titel „${t}“`).toBeGreaterThan(8);
    expect.soft(d.length, `${path}: Beschreibung „${d}“`).toBeLessThanOrEqual(165);
    expect.soft(d.length, `${path}: Beschreibung „${d}“`).toBeGreaterThan(60);
    for (const text of [t, d]) {
      expect.soft(seen.get(text), `${path}: „${text}“ gibt es schon`).toBeUndefined();
      seen.set(text, path);
    }
    expect.soft(source.match(/<h1[\s>]/g)?.length, `${path}: Überschriften`).toBe(1);
    expect.soft(source, path).toContain('<html lang="de"');
    const preview = new URL(find(source, /property="og:image" content="([^"]*)"/));
    expect.soft(target(preview), `${path}: Vorschaubild`).toBeDefined();
    for (const [, json] of source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) expect.soft(() => JSON.parse(json), path).not.toThrow();
    for (const [img] of source.matchAll(/<img[^>]*>/g)) expect.soft(img, `${path}: Bild ohne Text`).toMatch(/\salt(=|\s|>)/);
  }
});

test("Kein Link führt ins Leere und jede Seite ist verlinkt", () => {
  const linked = new Set<string>();
  const dead: string[] = [];
  for (const { path, source } of PAGES)
    for (const [, raw] of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(raw.replaceAll("&amp;", "&"), SITE + path);
      if (url.origin !== SITE) continue;
      const file = target(url);
      if (!file) dead.push(`${path} → ${raw}`);
      else if (url.hash && file.endsWith(".html") && !readFileSync(DIST + file, "utf8").includes(` id="${decodeURIComponent(url.hash.slice(1))}"`)) dead.push(`${path} → ${raw} (Stelle fehlt)`);
      if (file && url.pathname !== path) linked.add(url.pathname);
    }
  expect([...new Set(dead)]).toEqual([]);
  expect(PAGES.map((p) => p.path).filter((p) => p !== "/404.html" && !linked.has(p))).toEqual([]);
});

test("Sitemap, robots.txt und llms.txt sind vollständig", () => {
  const map = readFileSync(`${DIST}sitemap-0.xml`, "utf8");
  const urls = [...map.matchAll(/<loc>([^<]+)<\/loc><lastmod>\d{4}-\d\d-\d\d<\/lastmod>/g)].map((m) => new URL(m[1]).pathname).sort();
  const findable = PAGES.filter((p) => p.path !== "/404.html" && !p.source.includes('name="robots" content="noindex"'));
  expect(urls).toEqual(findable.map((p) => p.path).sort());
  expect(readFileSync(`${DIST}robots.txt`, "utf8")).toContain(`${SITE}/sitemap-index.xml`);
  const llms = readFileSync(`${DIST}llms.txt`, "utf8");
  for (const [, url] of llms.matchAll(/\]\((https:\/\/thesarium[^)]+)\)/g)) expect.soft(target(new URL(url)), url).toBeDefined();
});

test("Die Startseite kommt mit wenig JavaScript aus", async ({ page }) => {
  let bytes = 0;
  page.on("response", async (r) => { if (r.request().resourceType() === "script") bytes += (await r.body()).length; });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const inline = [...readFileSync(`${DIST}index.html`, "utf8").matchAll(/<script(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].reduce((sum, m) => sum + m[1].length, 0);
  expect(bytes + inline).toBeLessThan(40_000);
});
