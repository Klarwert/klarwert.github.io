/** Prüft, dass die Inhalte der Website noch zum Quelltext der App passen. */
import { expect, test } from "@playwright/test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { load, unload } from "./laden";
import type { Calculator, Values } from "../src/lib/rechner/gemeinsam";

test.afterAll(unload);

const read = (path: string) => readFileSync(path, "utf8");

test("Der gezeigte Aufbau der Dateien stammt aus den Testdateien der App", async () => {
  const { HEADERS } = await load<{ HEADERS: Record<string, string> }>("/src/content/banken.ts");
  const dir = ".app/src/lib/import/";
  const sources = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".ts")).map((f) => read(dir + f));
  const plain = (text: string) => text.replace(/\\?"/g, "").replace(/ ;/g, ";");
  // DKB und C24 stehen in der App als Liste von Spalten.
  const lists = sources.flatMap((s) => [...s.matchAll(/headers: \[([^\]]+)\]/g)].map((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((c) => c[1])));
  const all = [...sources.map(plain), ...lists.flatMap((l) => [l.join(";"), l.join(",")])].join("\n");
  const missing = Object.entries(HEADERS).filter(([, header]) => !all.includes(plain(header))).map(([id]) => id);
  expect(missing).toEqual([]);
});

const CALCULATORS = [
  ["mieten-oder-kaufen", "HomeTab.tsx", "homeDefaults"],
  ["immobilie-oder-etf", "RentalTab.tsx", "rentalDefaults"],
  ["finanziell-frei", "FireTab.tsx", "fireDefaults"],
  ["zinseszins", "ZinseszinsTab.tsx", "zinsDefaults"],
  ["entnahmeplan", "EntnahmeTab.tsx", "entnahmeDefaults"],
] as const;

test("Die Rechner starten mit denselben Werten wie in der App", async () => {
  const helpers = await load<Record<string, unknown>>("/.app/src/features/rechner/useInputs.ts");
  const values = await load<Record<string, unknown>>("/.app/src/lib/rechner/immobilieWerte.ts");
  const { taxText } = await load<{ taxText: string }>("/src/lib/rechner/immobilie.ts");
  const scope = { ...helpers, ...values };
  /** Holt „name = (…) => (…);“ aus dem Quelltext und führt es aus, ohne die Oberfläche zu laden. */
  const run = (source: string, name: string, more: Record<string, unknown> = {}) => {
    const body = new RegExp(`const ${name} = \\(([^)]*)\\)[^=]*=> \\((\\{[\\s\\S]*?\\n?\\})\\);`).exec(source);
    expect(body, `${name} nicht gefunden`).not.toBeNull();
    const all = { ...scope, ...more };
    const js = `return (${body![1].replace(/:\s*\w+/g, "")}) => (${body![2].replace(/ as \w+/g, "")})`;
    return new Function(...Object.keys(all), js)(...Object.values(all)) as (...args: string[]) => Values;
  };
  const dir = ".app/src/features/rechner/components/";
  const shared = run(read(`${dir}propertyInputs.tsx`), "sharedDefaults");
  for (const [id, file, name] of CALCULATORS) {
    const source = read(dir + file);
    const costTexts = source.includes("costTexts") ? run(source, "costTexts") : undefined;
    const app = run(source, name, { sharedDefaults: shared, costTexts })(taxText);
    const { default: website } = await load<{ default: Calculator }>(`/src/lib/rechner/${id}.ts`);
    const own = Object.fromEntries(Object.entries(app).filter(([key]) => key in website.defaults));
    expect(website.defaults, id).toMatchObject(own);
    // Nur die Auswahl einer Person gibt es auf der Website nicht.
    expect(Object.keys(app).filter((key) => !(key in website.defaults)), id).toEqual(id === "finanziell-frei" ? ["firePersonId"] : []);
  }
});

test("Jede Bank mit Anleitung hat eine Seite, jede andere steht in der Übersicht", async () => {
  const { providers, withPage, bankPath } = await load<{ providers: { id: string; name: string }[]; withPage: { id: string; name: string }[]; bankPath: (p: unknown) => string }>("/src/lib/anbieter.ts");
  const overview = read("dist/banken/index.html");
  for (const p of providers) expect(overview, p.name).toContain(p.name.replace("&", "&amp;"));
  for (const p of withPage) expect(read(`dist${bankPath(p)}index.html`)).toContain(p.name.split(" (")[0]);
});

test("Der Datenschutz erklärt jeden Dienst, mit dem die App sprechen darf", () => {
  const NAMES: Record<string, string> = {
    "api.enablebanking.com": "Enable Banking",
    "api.comdirect.de": "comdirect",
    "query2.finance.yahoo.com": "Yahoo Finance",
    "data.alpaca.markets": "Alpaca",
    "api.openfigi.com": "OpenFIGI",
    "raw.githubusercontent.com": "GitHub",
    "github.com": "GitHub",
  };
  const rules = JSON.parse(read(".app/src-tauri/src/http_rules.json")) as { host: string }[];
  const { app, plugins } = JSON.parse(read(".app/src-tauri/tauri.conf.json"));
  const urls: string[] = [...app.security.csp["connect-src"].match(/https:\/\/\S+/g), ...plugins.updater.endpoints];
  const hosts = new Set([...rules.map((r) => r.host), ...urls.map((url) => new URL(url).hostname)]);
  const page = read("dist/datenschutz/index.html");
  const services = page.slice(page.indexOf('id="dienste"'));
  for (const host of hosts) {
    expect(NAMES[host], `${host} fehlt auf der Seite Datenschutz`).toBeDefined();
    expect(services).toContain(`>${NAMES[host]}</span>`);
  }
});

test("Neue Funktionen der App stehen erst mit ihrem Release auf der Seite Sicherheit", () => {
  const released = existsSync(".app/docs/sicherheit.md");
  const page = read("dist/sicherheit/index.html");
  for (const text of ["Alle trennen", "Herkunftsnachweis", "docs/sicherheit.md"]) expect(page.includes(text), text).toBe(released);
});

test("security.txt nennt den Meldeweg und ist nicht abgelaufen", () => {
  const text = read("dist/.well-known/security.txt");
  expect(text).toMatch(/^Contact: https:\/\/github\.com\/Thesarium\/Thesarium\/security\/advisories\/new$/m);
  expect(new Date(/^Expires: (.+)$/m.exec(text)![1]).getTime()).toBeGreaterThan(Date.now());
});
