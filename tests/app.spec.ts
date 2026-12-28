/** Öffnet die Rechner in der App und auf der Website mit denselben Angaben und vergleicht die Zahlen, die zu lesen sind. */
import { chromium, expect, test, type Page } from "@playwright/test";
import { startApp } from "../scripts/app-starten.mjs";

type Inputs = Record<string, string | boolean>;
const CASES: { id: string; tab: string; name: string; changes: Inputs[] }[] = [
  { id: "mieten-oder-kaufen", tab: "wohnen", name: "Mieten oder kaufen", changes: [{}, { homePrice: "612.500", homeRent: "1.750", propState: "BY", homeYears: "12", homeRate: "3,4", propSpecial: "5.000" }] },
  { id: "immobilie-oder-etf", tab: "vermietung", name: "Immobilie oder ETF", changes: [{}, { rentalPrice: "180.000", rentalRent: "760", rentalYears: "9", rentalTax: "30", rentalBuilt: "2024", propReturn: "4,5" }] },
  { id: "finanziell-frei", tab: "fire", name: "Finanziell frei", changes: [{}, { fireMonthlyNet: "1.900", fireCapital: "120.000", fireReturn: "5", fireCapitalDepletion: true }, { fireMode: "how_much", fireTargetAge: "55" }] },
  { id: "zinseszins", tab: "zinseszins", name: "Zinseszins", changes: [{}, { zinInitial: "2.500", zinSavings: "150", zinYears: "31", zinPayout: "ausschüttend", zinTeilfreistellung: false }] },
  { id: "entnahmeplan", tab: "entnahme", name: "Entnahmeplan", changes: [{}, { entInitial: "450.000", entMonthly: "2.100", entReturn: "4", entAdjustInf: false }] },
];

/** Beträge, Prozente und Jahreszahlen aus dem sichtbaren Text */
const numbers = (text: string) => new Set(text.replace(/[\u00a0\u202f]/g, " ").replace(/−/g, "-").match(/-?\d[\d.]*(,\d+)? [€%]|\b20\d\d\b/g) ?? []);

let app: Awaited<ReturnType<typeof startApp>>;
let page: Page;
test.describe.configure({ mode: "default" });
test.beforeAll(async () => {
  test.setTimeout(90_000);
  app = await startApp(1438);
  page = await app.open(await chromium.launch());
});
test.afterAll(() => app?.stop());

for (const { id, tab, name, changes } of CASES)
  for (const [i, change] of changes.entries())
    test(`${name}, ${i ? `Änderung ${i}` : "Vorgaben"}`, async ({ page: website }) => {
      // Die App merkt sich Eingaben in ihrer Datenbank.
      await page.evaluate((value) => {
        const { invoke } = (window as unknown as { __TAURI_INTERNALS__: { invoke: (command: string, args: unknown) => Promise<unknown> } }).__TAURI_INTERNALS__;
        return invoke("plugin:sql|execute", { db: "sqlite:thesarium.db", query: "insert or replace into settings (key, value) values ('calculator_inputs', $1)", values: [value] });
      }, JSON.stringify({ activeTab: tab, ...change }));
      await page.reload();
      await page.getByRole("button", { name: "Rechner", exact: true }).first().click();
      const results = page.getByRole("radio", { name, exact: true }).or(page.getByRole("tab", { name, exact: true })).or(page.getByRole("button", { name, exact: true })).first();
      await results.waitFor();
      // Die Achse der Zeichnung zählt nicht, ihre Schritte dürfen sich unterscheiden.
      await page.locator("main svg").evaluateAll((all) => all.forEach((svg) => svg.remove()));
      const [, text] = (await page.locator("main").innerText()).split("Weitere Annahmen");
      const inApp = numbers(text);

      await website.goto(`/rechner/${id}/#${new URLSearchParams(Object.entries(change).map(([key, value]) => [key, typeof value === "boolean" ? (value ? "1" : "0") : value]))}`);
      await expect(website.locator("[data-share]")).toBeVisible();
      const onSite = numbers(await website.locator("[data-output]").innerText());
      expect(inApp.size, "In der App stehen keine Ergebnisse").toBeGreaterThan(2);
      expect([...inApp].filter((n) => !onSite.has(n)), `Zahlen, die nur in der App stehen, dort steht:\n${text}`).toEqual([]);
    });
