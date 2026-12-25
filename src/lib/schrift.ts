/** Wandelt Text in Umrisse um, damit Vorschaubilder auf jedem Rechner gleich aussehen, auch ohne installierte Schrift. */
import { create, type Font } from "fontkitten";
import { readFileSync } from "node:fs";

const load = (weight: 600 | 700) => create(readFileSync(`node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`)) as Font;
const fonts = { 600: load(600), 700: load(700) };

export interface Style { size: number; weight: 600 | 700; tracking?: number }
const glyphs = (text: string, { weight }: Style) => [...text].map((c) => fonts[weight].glyphForCodePoint(c.codePointAt(0)!));
const step = (advance: number, s: Style) => (advance / fonts[s.weight].unitsPerEm + (s.tracking ?? 0)) * s.size;

export const width = (text: string, s: Style): number => glyphs(text, s).reduce((sum, g) => sum + step(g.advanceWidth, s), 0);

export function outline(text: string, x: number, y: number, color: string, s: Style): string {
  const scale = s.size / fonts[s.weight].unitsPerEm;
  let at = x;
  return glyphs(text, s).map((g) => {
    const markup = `<path transform="translate(${at.toFixed(1)} ${y}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})" d="${g.path.toSVG()}" fill="${color}"/>`;
    at += step(g.advanceWidth, s);
    return markup;
  }).join("");
}

export function wrap(text: string, max: number, s: Style): string[] {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const last = lines[lines.length - 1];
    if (last !== undefined && width(`${last} ${word}`, s) <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}
