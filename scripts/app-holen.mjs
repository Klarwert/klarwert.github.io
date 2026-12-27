/**
 * Holt das neueste Release von Klarwert: die Angaben nach .release.json und den Quelltext nach .app/.
 * Daraus entstehen Bankanleitungen, Rechner, Versionsnummer und Download-Links.
 *
 * Ohne Netz gilt der letzte Stand. Fehlt auch der, bricht der Bau ab.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const REPO = "Thesarium/Thesarium";
const RELEASE = ".release.json";
const token = process.env.GITHUB_TOKEN;

async function release() {
  try {
    const response = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) },
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`GitHub antwortet mit ${response.status}`);
    const { tag_name, published_at, html_url, assets } = await response.json();
    const data = {
      tag: tag_name,
      date: published_at,
      url: html_url,
      assets: assets.map((a) => ({ name: a.name, size: a.size, url: a.browser_download_url, sha256: a.digest?.replace("sha256:", "") ?? null })),
    };
    writeFileSync(RELEASE, `${JSON.stringify(data, null, 2)}\n`);
    return data;
  } catch (error) {
    if (!existsSync(RELEASE)) throw error;
    console.warn(`Release nicht abrufbar (${error.message}), der letzte Stand gilt weiter.`);
    return JSON.parse(readFileSync(RELEASE, "utf8"));
  }
}

const { tag } = await release();
const present = existsSync(".app/package.json") ? `v${JSON.parse(readFileSync(".app/package.json", "utf8")).version}` : null;

if (present === tag) {
  console.log(`Klarwert ${tag} ist da.`);
} else {
  rmSync(".app", { recursive: true, force: true });
  execFileSync("git", ["-c", "advice.detachedHead=false", "clone", "-q", "--depth", "1", "--branch", tag, `https://github.com/${REPO}.git`, ".app"], { stdio: "inherit" });
  console.log(`Klarwert ${tag} geholt.`);
}
