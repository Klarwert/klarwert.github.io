/**
 * Fotografiert Thesarium mit Beispieldaten, hell und dunkel, nach src/assets/app/.
 *
 * Erst wenn alle Bilder da sind, ersetzen sie die alten. Scheitert etwas, gelten die eingecheckten weiter.
 */
import { chromium } from "@playwright/test";
import { copyFileSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";
import { startApp } from "./app-starten.mjs";

const TARGET = "src/assets/app";

const open = (page, name) => page.getByRole("button", { name, exact: true }).first().click();
const tab = async (page, name) => {
  await open(page, "Depot");
  await page.getByRole("tab", { name, exact: true }).or(page.getByRole("radio", { name, exact: true })).or(page.getByRole("button", { name, exact: true })).first().click();
};
/** Der Kasten um eine Überschrift oder einen Text */
const card = (page, text) => page.locator(".card").filter({ has: page.getByText(text, { exact: true }) }).first();
const depotCard = async (page, name, text) => { await tab(page, name); return card(page, text); };

/** Ganze Fenster. Name → Weg dorthin. Liefert die Funktion ein Element, zeigt das Bild nur dieses. */
const WIDE = {
  uebersicht: async () => {},
  geldfluss: async (page) => card(page, "Geldfluss"),
  transaktionen: (page) => open(page, "Transaktionen"),
  depot: (page) => open(page, "Depot"),
};

/** Einzelne Kästen aus einem schmalen Fenster, damit die Schrift auch am Handy lesbar ist */
const NARROW = {
  vermoegen: async (page) => card(page, "Dein Vermögen"),
  "geldfluss-schmal": async (page) => card(page, "Geldfluss"),
  verfuegbar: async (page) => card(page, "Noch verfügbar in diesem Monat"),
  verlauf: (page) => depotCard(page, "Überblick", "Wert heute"),
  rendite: (page) => depotCard(page, "Überblick", "Dein Geld pro Jahr"),
  dividenden: (page) => depotCard(page, "Analyse", "Dividenden"),
  verkaeufe: async (page) => { await page.setViewportSize({ width: 800, height: 1500 }); return depotCard(page, "Analyse", "Abgeschlossene Verkäufe"); },
  vergleich: async (page) => {
    await tab(page, "Vergleich");
    const search = page.getByPlaceholder("Wertpapier hinzufügen");
    for (const name of ["Welt-ETF", "Schwellenländer-ETF"]) {
      if (await page.getByText(`${name} (Beispiel)`).count()) continue;
      await search.fill(name);
      await page.getByRole("option").first().click();
    }
    return card(page, "Rendite im Vergleich");
  },
  ziel: async (page) => {
    const target = await depotCard(page, "Planung", "Zielaufteilung");
    await target.getByPlaceholder("0,00").fill("1.000");
    return target;
  },
  sparplaene: (page) => depotCard(page, "Planung", "Sparpläne"),
  merkliste: (page) => depotCard(page, "Planung", "Merkliste"),
  umzug: async (page) => {
    await page.getByRole("button", { name: "Neue Daten holen" }).first().click();
    await page.getByText("Bank verbinden oder Datei einlesen", { exact: true }).first().click();
    await open(page, "So kommst du an die Datei deiner Bank");
    await page.getByRole("dialog").getByPlaceholder("Bank, Broker oder App suchen").fill("Portfolio Performance");
    await page.getByRole("dialog").getByText("Portfolio Performance").first().click();
    return page.getByRole("dialog");
  },
};
const VIEWS = [
  { shots: WIDE, viewport: { width: 1280, height: 820 } },
  { shots: NARROW, viewport: { width: 640, height: 1500 } },
];

/** Gleicher Zufall in jedem Lauf, damit helle und dunkle Bilder dieselben Zahlen zeigen. */
function steadyRandom() {
  let seed = 20261224;
  Math.random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const app = await startApp(1437);
const { temp } = app;

try {
  const page = await app.open(await chromium.launch(), { viewport: { width: 1280, height: 820 }, deviceScaleFactor: 2, colorScheme: "dark" }, (context) => context.addInitScript(steadyRandom));

  await open(page, "Depot");
  await open(page, "Nicht jetzt");

  for (const { shots, viewport } of VIEWS) {
    for (const [name, go] of Object.entries(shots)) {
      await page.setViewportSize(viewport);
      await open(page, "Übersicht");
      const element = await go(page);
      await page.waitForLoadState("networkidle");
      await page.mouse.move(0, 0);
      for (const [theme, colorScheme] of [["dunkel", "dark"], ["hell", "light"]]) {
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        await page.waitForTimeout(400);
        const png = await (element ?? page).screenshot({ animations: "disabled" });
        await sharp(png).webp({ quality: 90, smartSubsample: true }).toFile(join(temp, `${name}-${theme}.webp`));
      }
      await page.keyboard.press("Escape");
    }
    await page.keyboard.press("ControlOrMeta+b");
  }
  const files = readdirSync(temp).filter((f) => f.endsWith(".webp"));
  for (const old of readdirSync(TARGET).filter((f) => f.endsWith(".webp") && !files.includes(f))) rmSync(join(TARGET, old));
  for (const file of files) copyFileSync(join(temp, file), join(TARGET, file));
  writeFileSync(join(TARGET, "version.txt"), `${JSON.parse(readFileSync(".app/package.json", "utf8")).version}\n`);
  console.log(`${files.length} Bilder in ${resolve(TARGET)}`);
} finally {
  await app.stop();
}
