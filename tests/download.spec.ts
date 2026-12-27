/** Prüft den Weg zum Programm: erkanntes System, Links ohne JavaScript und die Bedienung mit der Tastatur. */
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

interface Release { tag: string; assets: { name: string; url: string }[] }
const release = JSON.parse(readFileSync(".release.json", "utf8")) as Release;
const file = (ending: string) => release.assets.find((a) => a.name.endsWith(ending))!.url;
const AGENTS = {
  macos: ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Safari/605.1.15", false],
  windows: ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36", false],
  linux: ["Mozilla/5.0 (X11; Linux x86_64; rv:146.0) Gecko/20100101 Firefox/146.0", false],
  iPhone: ["Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1", true],
  // Ein iPad meldet sich als Mac, hat aber einen Bildschirm zum Tippen.
  iPad: ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Safari/605.1.15", true],
  Android: ["Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36", true],
} as const;
const COMPUTERS = { macos: ["macOS", ".dmg"], windows: ["Windows", "-setup.exe"], linux: ["Linux", ".AppImage"] } as const;

for (const [name, [userAgent, touch]] of Object.entries(AGENTS))
  test(`Der große Knopf passt zu ${name}`, async ({ browser }) => {
    const context = await browser.newContext({ userAgent, hasTouch: touch, isMobile: touch, viewport: touch ? { width: 390, height: 844 } : { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.addInitScript((points) => Object.defineProperty(navigator, "maxTouchPoints", { get: () => points }), touch ? 5 : 0);
    // Die Dateien selbst werden im Test nicht geladen.
    const loaded: string[] = [];
    await context.route(/github\.com/, (route) => {
      if (route.request().url().includes("api.github.com")) return route.abort();
      loaded.push(route.request().url());
      return route.fulfill({ status: 204 });
    });
    await page.goto("/");
    const button = page.locator("[data-main]").first();
    if (touch) {
      await expect(button).toHaveText("Link teilen");
      await button.click();
      await expect(page.locator("#handy")).toBeInViewport();
      expect(loaded).toEqual([]);
    } else {
      const [label, ending] = COMPUTERS[name as keyof typeof COMPUTERS];
      await expect(button).toHaveText(`Für ${label} laden`);
      await button.click();
      await expect(page).toHaveURL(new RegExp(`/download/#${name}$`));
      const panel = page.locator(`[data-panel="${name}"]`);
      await expect(panel).toBeVisible();
      await expect(panel.locator(`a[href="${file(ending)}"]`).first()).toBeVisible();
      for (const other of Object.keys(COMPUTERS)) if (other !== name) await expect(page.locator(`[data-panel="${other}"]`)).toBeHidden();
      if (name !== "linux") {
        await expect.poll(() => loaded).toEqual([file(ending)]);
        await expect(panel.locator("[data-started]")).toContainText("Der Download läuft");
      }
    }
    await context.close();
  });

test("Ohne JavaScript stehen alle Dateien auf der Seite", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await page.locator("[data-main]").first().click();
  await expect(page).toHaveURL(/\/download\/$/);
  for (const ending of [".dmg", "-setup.exe", ".AppImage", ".deb", ".rpm"]) await expect(page.locator(`a[href="${file(ending)}"]`).first(), ending).toBeVisible();
  await context.close();
});

test("Ein neueres Release erscheint ohne neuen Bau", async ({ page }) => {
  await page.route("https://api.github.com/**", (route) => route.fulfill({ json: { tag_name: "v9.9.9", published_at: "2027-02-01T10:00:00Z", assets: release.assets.map((a) => ({ name: a.name.replace(release.tag.slice(1), "9.9.9"), size: 9_900_000, browser_download_url: a.url.replaceAll(release.tag.slice(1), "9.9.9") })) } }));
  await page.goto("/download/#windows");
  const panel = page.locator('[data-panel="windows"]');
  await expect(panel.locator("[data-version-text]")).toHaveText("9.9.9");
  await expect(panel.locator("[data-start]")).toHaveAttribute("href", /9\.9\.9.*-setup\.exe$/);
});

test("Mit der Tastatur kommt man zum Inhalt, durchs Menü und durch die Reiter", async ({ page }) => {
  await page.goto("/download/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Zum Inhalt" })).toBeFocused();
  await page.locator('[data-tab="linux"]').focus();
  await page.keyboard.press("Enter");
  await expect(page.locator('[data-panel="linux"]')).toBeVisible();
  const outline = await page.locator('[data-tab="linux"]').evaluate((e) => getComputedStyle(e).outlineStyle);
  expect(outline).not.toBe("none");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator("header").getByRole("button").or(page.locator("header summary")).first();
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("header").getByRole("link", { name: "Rechner" })).toBeVisible();
});

test("Die Banksuche findet auch Kurznamen und öffnet den einzigen Treffer", async ({ page }) => {
  await page.goto("/banken/");
  await page.getByRole("searchbox").or(page.getByRole("textbox")).first().fill("trade rep");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/banken\/trade-republic\/$/);
});

test("Ein geteilter Link zeigt dieselben Angaben wieder", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/rechner/zinseszins/");
  await page.locator('[name="zinYears"]').fill("30");
  await expect(page.locator("[data-output] .answer")).toContainText("30 Jahren");
  const answer = await page.locator("[data-output] .answer").innerText();
  await page.locator("[data-share]").click();
  await expect(page).toHaveURL(/#zinYears=30$/);
  const copy = await context.newPage();
  await copy.goto(await page.evaluate(() => navigator.clipboard.readText()));
  await expect(copy.locator("[data-output] .answer")).toHaveText(answer.replace(/\s+/g, " "), { useInnerText: true });
});

test("Der Rechner übernimmt, was man vor dem Laden des Skripts eintippt", async ({ page }) => {
  let release!: () => void;
  const loaded = new Promise<void>((done) => (release = done));
  await page.route("**/*.js", async (route) => {
    await loaded;
    await route.continue();
  });
  await page.goto("/rechner/zinseszins/", { waitUntil: "commit" });
  await page.locator('[name="zinYears"]').fill("30");
  await expect(page.locator("[data-output] .answer")).toContainText("20 Jahren");
  release();
  await expect(page.locator("[data-output] .answer")).toContainText("30 Jahren");
});
