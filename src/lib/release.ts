/** Das neueste Release, geholt von scripts/app-holen.mjs. Fehlt eine Datei, führt der Knopf zur Release-Seite. */
import { existsSync, readFileSync } from "node:fs";
import { LINKS } from "../content/site";
import { FILE_KINDS, megabytes, type FileKind } from "./dateien";

interface Asset {
  name: string;
  size: number;
  url: string;
  sha256: string | null;
}
const data = existsSync(".release.json")
  ? (JSON.parse(readFileSync(".release.json", "utf8")) as { tag: string; date: string; url: string; assets: Asset[] })
  : { tag: "", date: "", url: LINKS.latest, assets: [] };

export interface ReleaseFile {
  kind: FileKind;
  name: string;
  url: string;
  size: string | null;
  sha256: string | null;
}

export function pickFile(kind: FileKind, assets: Asset[] = data.assets): ReleaseFile {
  const asset = assets.find((a) => FILE_KINDS[kind].test(a.name));
  return { kind, name: asset?.name ?? "", url: asset?.url ?? LINKS.latest, size: asset ? megabytes(asset.size) : null, sha256: asset?.sha256 ?? null };
}

export const release = {
  version: data.tag.replace(/^v/, ""),
  date: data.date,
  dateText: data.date ? new Date(data.date).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Berlin" }) : "",
  url: data.url,
  assets: data.assets,
  files: Object.fromEntries((Object.keys(FILE_KINDS) as FileKind[]).map((kind) => [kind, pickFile(kind)])) as Record<FileKind, ReleaseFile>,
};
