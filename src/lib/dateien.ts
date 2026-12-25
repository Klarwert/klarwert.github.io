/** Welche Datei eines Releases zu welchem System gehört. Gilt beim Bauen und im Browser. */
export const FILE_KINDS = {
  macos: /\.dmg$/i,
  windows: /-setup\.exe$/i,
  deb: /\.deb$/i,
  rpm: /\.rpm$/i,
  appimage: /\.AppImage$/i,
} as const;
export type FileKind = keyof typeof FILE_KINDS;
export type Os = "macos" | "windows" | "linux";

/** Was der große Knopf lädt. Unter Linux passt das AppImage überall. */
export const MAIN_FILE: Record<Os, FileKind> = { macos: "macos", windows: "windows", linux: "appimage" };
export const OS_NAMES: Record<Os, string> = { macos: "macOS", windows: "Windows", linux: "Linux" };

export const megabytes = (bytes: number): string => `${(bytes / 1_000_000).toLocaleString("de-DE", { maximumFractionDigits: 1, minimumFractionDigits: 1 })} MB`;

/** Erkennt das System. iPads geben sich als Mac aus, haben aber einen Touchscreen. */
export function detectOs(agent: string, touchPoints = 0): Os | "phone" {
  if (/Android|iPhone|iPod|iPad|Mobile/i.test(agent)) return "phone";
  if (/Mac/i.test(agent)) return touchPoints > 1 ? "phone" : "macos";
  if (/Windows/i.test(agent)) return "windows";
  return "linux";
}
