/** Zugriff auf den Stand der App in .app/: Farben, Logo und die Version, zu der die Bilder gehören. */
import { existsSync } from "node:fs";
import css from "@app/index.css?raw";
import icon from "@app/assets/thesarium-icon.svg?raw";

/** Namen auf der Website → Namen in der App */
const COLORS = {
  bg: "canvas", surface: "surface", raised: "raised", fill: "fill", line: "line", text: "ink", soft: "subtle", violet: "brand",
  c1: "chart-1", c2: "chart-2", c3: "chart-3", c4: "chart-4", c5: "chart-5", c6: "chart-6", c7: "chart-7", other: "chart-other",
} as const;

function block(selector: string): string {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`In der App fehlt der Farbblock ${selector}`);
  return css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
}

function read(body: string): Record<string, string> {
  return Object.fromEntries(
    Object.entries(COLORS).map(([name, source]) => {
      const rgb = new RegExp(`--${source}:\\s*(\\d+) (\\d+) (\\d+)`).exec(body);
      if (!rgb) throw new Error(`In der App fehlt die Farbe --${source}`);
      return [name, `#${rgb.slice(1).map((n) => Number(n).toString(16).padStart(2, "0")).join("")}`];
    }),
  );
}

export const colors = { light: read(block('[data-palette="amethyst"]')), dark: read(block('[data-theme="dark"][data-palette="amethyst"]')) };

const variables = (set: Record<string, string>) => Object.entries(set).map(([name, value]) => `--${name}:${value}`).join(";");
export const colorCss = `:root{color-scheme:light;${variables(colors.light)}}@media(prefers-color-scheme:dark){:root{color-scheme:dark;${variables(colors.dark)}}}`;

/** Gibt es die Vorschau zum Ausprobieren? Gebaut von scripts/ausprobieren.mjs. */
export const DEMO = existsSync("public/ausprobieren/app/index.html");

/** Das Logo ohne Kommentar. Jede Stelle braucht eine eigene Kennung für den Farbverlauf. */
export const logo = (id: string) => icon.replace(/<!--[\s\S]*?-->/g, "").replace(/\btile\b/g, `kw-${id}`).replace(/\s*\n\s*/g, "");
