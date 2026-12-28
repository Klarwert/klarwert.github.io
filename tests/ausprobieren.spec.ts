/** Thesarium im Browser: öffnet mit Beispieldaten, fragt nichts im Internet ab und vergisst alles beim Schließen. */
import { expect, test } from "@playwright/test";
import { existsSync } from "node:fs";

test.skip(!existsSync("dist/ausprobieren/app/index.html"), "Die Vorschau ist nicht gebaut: npm run ausprobieren");

test("Die Vorschau öffnet sich und hinterlässt nichts", async ({ page, context }) => {
  const outside: string[] = [];
  let loaded = 0;
  page.on("request", (r) => {
    if (/^http/.test(r.url()) && !r.url().startsWith("http://localhost")) outside.push(r.url());
    if (r.url().includes("/ausprobieren/app/")) loaded += 1;
  });
  await page.goto("/ausprobieren/");
  await page.waitForLoadState("networkidle");
  expect(loaded, "Geladen wird erst auf Klick").toBe(0);

  const app = page.frameLocator("[data-demo] iframe");
  await page.locator("[data-open]").click();
  await expect(app.getByRole("heading", { name: "Geldfluss" })).toBeVisible({ timeout: 30_000 });
  await app.getByRole("button", { name: "Rechner", exact: true }).click();
  await expect(app.getByRole("heading", { name: "Rechner", exact: true })).toBeVisible();

  await page.locator("[data-close]").click();
  await expect(page.locator("[data-demo] iframe")).toHaveCount(0);
  expect(outside).toEqual([]);
  expect(await page.evaluate(async () => [localStorage.length, sessionStorage.length, (await indexedDB.databases()).length])).toEqual([0, 0, 0]);
  expect(await context.cookies()).toEqual([]);
});
