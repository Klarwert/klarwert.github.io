/** Startet Thesarium aus .app/ als Browser-Fassung mit Beispieldaten und einer leeren Datenbank in einem eigenen Ordner. */
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export async function startApp(port) {
  if (!existsSync(".app/node_modules")) execFileSync("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"], { cwd: ".app", stdio: "inherit" });
  const temp = mkdtempSync(join(tmpdir(), "thesarium-website-"));
  const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "--mode", "web", "--port", String(port), "--strictPort"], {
    cwd: ".app",
    env: { ...process.env, THESARIUM_DEV_DB: join(temp, "beispiel.db") },
    stdio: "ignore",
  });
  const url = `http://localhost:${port}/`;
  let browser;
  return {
    temp,
    /** Öffnet die App und lädt die Beispieldaten. */
    async open(launched, options = {}, prepare = async () => {}) {
      browser = launched;
      for (let i = 0; !(await fetch(url).then((r) => r.ok, () => false)); i += 1) {
        if (i === 120) throw new Error("Die App startet nicht.");
        await new Promise((done) => setTimeout(done, 500));
      }
      const context = await browser.newContext({ locale: "de-DE", timezoneId: "Europe/Berlin", reducedMotion: "reduce", ...options });
      await prepare(context);
      const page = await context.newPage();
      page.setDefaultTimeout(10_000);
      await page.goto(url);
      // Der erste Aufruf übersetzt die ganze App. Auf den Rechnern von GitHub dauert das manchmal länger als zehn Sekunden.
      await page.getByRole("button", { name: "Erst mit Beispieldaten ansehen" }).click({ timeout: 60_000 });
      await page.getByRole("heading", { name: "Geldfluss" }).waitFor({ timeout: 60_000 });
      return page;
    },
    async stop() {
      await browser?.close();
      server.kill();
      rmSync(temp, { recursive: true, force: true });
    },
  };
}
