/**
 * install.sh ohne Netz und ohne echte App: Eine Attrappe von curl liefert ein erfundenes Release aus einem Testordner.
 * Installiert wird immer in einen Testordner, nie nach /Applications.
 */
import { expect, test } from "@playwright/test";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const onMac = process.platform === "darwin";
let dir: string;
let target: string;

function tool(name: string, script: string) {
  writeFileSync(join(dir, "bin", name), `#!/bin/sh\n${script}\n`);
  chmodSync(join(dir, "bin", name), 0o755);
}

/** Baut ein Release mit einer Datei und stellt curl so ein, dass es genau dieses liefert. */
function fakeRelease(name: string, { digest, offline = false }: { digest?: string; offline?: boolean } = {}) {
  const file = join(dir, name);
  const sum = createHash("sha256").update(readFileSync(file)).digest("hex");
  const url = `https://github.com/Thesarium/Thesarium/releases/download/v9.9.9/${name}`;
  const assets = [
    { name: "bom.json", digest: `sha256:${"0".repeat(64)}`, browser_download_url: "https://github.com/Thesarium/Thesarium/releases/download/v9.9.9/bom.json" },
    { name, uploader: { login: "x" }, digest: digest ?? `sha256:${sum}`, browser_download_url: url },
  ];
  writeFileSync(join(dir, "release.json"), JSON.stringify({ tag_name: "v9.9.9", assets }, null, 2));
  tool("curl", offline ? "exit 6" : `for a; do last="$a"; case "$a" in https://api*) from="${dir}/release.json" ;; https://github*) from="${file}" ;; esac; done; cp "$from" "$last"`);
}

/** Der Aufruf wie auf der Seite: Das Skript kommt über die Pipe. */
function install(script = readFileSync("public/install.sh", "utf8")) {
  const run = spawnSync("sh", [], { input: script, encoding: "utf8", env: { PATH: `${dir}/bin:${process.env.PATH}`, HOME: dir, TMPDIR: join(dir, "tmp"), THESARIUM_ZIEL: target } });
  return { code: run.status, text: run.stdout + run.stderr };
}

test.beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "thesarium-test-"));
  target = join(dir, "Ziel Ordner");
  for (const d of ["bin", "tmp"]) mkdirSync(join(dir, d));
});
test.afterEach(() => {
  expect(readdirSync(join(dir, "tmp")), "räumt den Zwischenordner auf").toEqual([]);
  rmSync(dir, { recursive: true, force: true });
});

test.describe("Linux", () => {
  test.beforeEach(() => {
    tool("uname", 'case "$1" in -m) echo x86_64 ;; *) echo Linux ;; esac');
    tool("pgrep", "exit 1");
    writeFileSync(join(dir, "Thesarium_9.9.9_amd64.AppImage"), "neu");
  });

  test("legt das AppImage ab und ersetzt eine ältere Version", () => {
    fakeRelease("Thesarium_9.9.9_amd64.AppImage");
    for (const before of [null, "thesarium"]) {
      if (before) writeFileSync(join(target, before), "alt");
      const { code, text } = install();
      expect(text).toContain("Die Prüfsumme stimmt");
      expect(code).toBe(0);
      expect(readFileSync(join(target, "thesarium"), "utf8")).toBe("neu");
      expect(readdirSync(target)).toEqual(["thesarium"]);
    }
  });

  test("bricht bei falscher Prüfsumme ab, ohne etwas abzulegen", () => {
    fakeRelease("Thesarium_9.9.9_amd64.AppImage", { digest: `sha256:${"a".repeat(64)}` });
    const { code, text } = install();
    expect(code).toBe(1);
    expect(text).toContain("Die Prüfsumme stimmt nicht");
    expect(existsSync(target)).toBe(false);
  });

  test("bricht ohne Prüfsumme, ohne Netz und ohne passende Datei ab", () => {
    fakeRelease("Thesarium_9.9.9_amd64.AppImage", { digest: "" });
    expect(install().text).toContain("GitHub nennt keine Prüfsumme");
    fakeRelease("Thesarium_9.9.9_amd64.AppImage", { offline: true });
    expect(install()).toMatchObject({ code: 1, text: expect.stringContaining("GitHub ist nicht erreichbar") });
    writeFileSync(join(dir, "anders.zip"), "x");
    fakeRelease("anders.zip");
    expect(install()).toMatchObject({ code: 1, text: expect.stringContaining("fehlt die passende Datei") });
    expect(existsSync(target)).toBe(false);
  });

  test("bittet darum, eine laufende App zu schließen", () => {
    tool("pgrep", "exit 0");
    fakeRelease("Thesarium_9.9.9_amd64.AppImage");
    expect(install()).toMatchObject({ code: 1, text: expect.stringContaining("Thesarium ist gerade geöffnet") });
  });

  test("ein abgebrochener Download des Skripts führt nichts aus", () => {
    fakeRelease("Thesarium_9.9.9_amd64.AppImage");
    const script = readFileSync("public/install.sh", "utf8");
    expect(script.trimEnd().split("\n").at(-1)).toBe("main");
    for (const share of [0.3, 0.6, 0.9, 0.98]) install(script.slice(0, script.length * share));
    expect(existsSync(target)).toBe(false);
  });
});

test.describe("macOS", () => {
  test.skip(!onMac, "Abbilder lassen sich nur am Mac öffnen");
  test.beforeEach(() => {
    mkdirSync(join(dir, "quelle/Thesarium.app/Contents"), { recursive: true });
    writeFileSync(join(dir, "quelle/Thesarium.app/Contents/version"), "neu");
    execFileSync("hdiutil", ["create", "-quiet", "-fs", "HFS+", "-volname", "ThesariumTest", "-srcfolder", join(dir, "quelle"), join(dir, "Thesarium_9.9.9_universal.dmg")]);
  });

  test("legt die App ab und ersetzt eine vorhandene", () => {
    fakeRelease("Thesarium_9.9.9_universal.dmg");
    const first = install();
    expect(first.code, first.text).toBe(0);
    writeFileSync(join(target, "Thesarium.app/Contents/version"), "alt");
    writeFileSync(join(target, "Thesarium.app/Contents/veraltet"), "");
    const second = install();
    expect(second.text).toContain("Ersetze die vorhandene Version");
    expect(readdirSync(target)).toEqual(["Thesarium.app"]);
    expect(readFileSync(join(target, "Thesarium.app/Contents/version"), "utf8")).toBe("neu");
    expect(existsSync(join(target, "Thesarium.app/Contents/veraltet"))).toBe(false);
  });

  test("bricht bei falscher Prüfsumme ab und lässt die vorhandene App in Ruhe", () => {
    mkdirSync(join(target, "Thesarium.app"), { recursive: true });
    writeFileSync(join(target, "Thesarium.app/version"), "alt");
    fakeRelease("Thesarium_9.9.9_universal.dmg", { digest: `sha256:${"b".repeat(64)}` });
    expect(install()).toMatchObject({ code: 1, text: expect.stringContaining("Die Prüfsumme stimmt nicht") });
    expect(readFileSync(join(target, "Thesarium.app/version"), "utf8")).toBe("alt");
  });
});
