/**
 * Baut Thesarium zum Ausprobieren im Browser nach public/ausprobieren/app/ und klickt es einmal durch.
 *
 * Geht dabei etwas schief, gibt es keine Vorschau und die Seite /ausprobieren/ sagt das. Die übrige Website erscheint trotzdem.
 */
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { preview } from "vite";

const TARGET = "public/ausprobieren/app";
if (!existsSync(".app/node_modules")) execFileSync("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"], { cwd: ".app", stdio: "inherit" });

async function tryOut() {
  const server = await preview({ configFile: false, root: "public", base: "/", build: { outDir: "." }, preview: { port: 4430, strictPort: true }, logLevel: "error" });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ locale: "de-DE", viewport: { width: 1280, height: 820 } });
    page.setDefaultTimeout(10_000);
    const problems = [];
    page.on("pageerror", (e) => problems.push(e.message));
    page.on("request", (r) => { if (/^http/.test(r.url()) && !r.url().startsWith("http://localhost:4430/")) problems.push(`Anfrage nach außen: ${r.url()}`); });
    await page.goto("http://localhost:4430/ausprobieren/app/");
    await page.getByRole("heading", { name: "Geldfluss" }).waitFor({ timeout: 60_000 });
    const pages = await page.locator("nav button").allInnerTexts();
    if (pages.length < 5) problems.push("Im Menü fehlen Seiten.");
    for (const name of pages.map((n) => n.trim()).filter(Boolean)) {
      await page.locator("nav button").filter({ hasText: name }).first().click();
      await page.waitForTimeout(250);
      if (process.env.FOTO) await page.screenshot({ path: `${process.env.FOTO}/${name}.png` });
      if (await page.getByRole("alert").count()) problems.push(`${name}: ${await page.getByRole("alert").first().innerText()}`);
      // Manche Einträge öffnen einen Dialog.
      await page.keyboard.press("Escape");
    }
    if (problems.length) throw new Error(problems.join("\n"));
    console.log(`Vorschau durchgeklickt: ${pages.join(", ")}`);
  } finally {
    await browser.close();
    await server.close();
  }
}

try {
  execFileSync(process.execPath, ["node_modules/vite/bin/vite.js", "build", "--config", "../scripts/ausprobieren.vite.mjs", "--outDir", `../${TARGET}`, "--emptyOutDir", "--logLevel", "error"], { cwd: ".app", stdio: ["ignore", "ignore", "inherit"] });
  await tryOut();
} catch (error) {
  rmSync(TARGET, { recursive: true, force: true });
  console.log(`${process.env.CI ? "::warning::" : ""}Keine Vorschau zum Ausprobieren: ${error.message}`);
}
