/**
 * Zeichnet die Bilder im Kopf der Startseite als SVG. Sie beginnen alle links an derselben Stelle mit demselben
 * Band: Der laufende Text fließt hinein und wird zu Geldfluss, Depotkurve, Dividenden oder Vergleich.
 */
import { smoothPath, type Point } from "@app/components/charts/scale";
import { formatEur, formatEurCompact } from "@app/lib/money";
import { compareHome } from "@app/lib/rechner/immobilie";
import { BRANCHES, type SceneName } from "../content/hero";
import { homeExample } from "./beispiele";

export interface Size {
  width: number;
  height: number;
  /** Mitte und Dicke des Bandes am linken Rand */
  entry: number;
  band: number;
  /** Am Handy kommt das Band von oben und biegt nach rechts ab. So weit rechts beginnt dann das Bild. */
  turn?: number;
  /** Platz für Beschriftungen rechts */
  labels: number;
  font: number;
  big: number;
}

const r = (n: number) => Math.round(n * 10) / 10;

/** Band zwischen zwei Stellen, an beiden Enden verschieden dick */
export function ribbon(x0: number, y0: number, h0: number, x1: number, y1: number, h1: number): string {
  const m = r(x0 + (x1 - x0) * 0.5);
  return `M${r(x0)},${r(y0)}C${m},${r(y0)} ${m},${r(y1)} ${r(x1)},${r(y1)}V${r(y1 + h1)}C${m},${r(y1 + h1)} ${m},${r(y0 + h0)} ${r(x0)},${r(y0 + h0)}Z`;
}

/** Dasselbe Band, das von oben kommt und nach rechts abbiegt: a und b sind linker und rechter Rand oben. */
function bend(a: number, b: number, x: number, y: number, h: number): string {
  const edge = (from: number, to: number) => [`${r(from)},${r(to * 0.62)}`, `${r(from + (x - from) * 0.32)},${r(to)}`];
  const [o1, o2] = edge(b, y);
  const [i1, i2] = edge(a, y + h);
  return `M${r(b)},0C${o1} ${o2} ${r(x)},${r(y)}V${r(y + h)}C${i2} ${i1} ${r(a)},0Z`;
}

/** Vom Band bis zu der Stelle, an der das Bild beginnt */
const lead = (s: Size) => (s.turn ? `<path d="${bend(0, s.band, s.turn, s.entry - s.band / 2, s.band)}" class="base"/>` : "");

const text = (x: number, y: number, content: string, cls = "", extra = "") => `<text x="${r(x)}" y="${r(y)}" class="${cls}" ${extra}>${content}</text>`;

function flow(s: Size): string {
  const total = BRANCHES.reduce((sum, b) => sum + b.cents, 0);
  const gap = s.height * 0.026;
  const least = s.font * 1.15;
  // Kleine Beträge brauchen mehr Platz, als ihnen zusteht, sonst überlappen die Beschriftungen.
  const free = s.height - air(s) - gap * (BRANCHES.length - 1) - least * BRANCHES.length;
  const end = s.width - s.labels;
  let [from, to] = [s.turn ? s.width * 0.3 : s.entry - s.band / 2, air(s)];
  return BRANCHES.map((b) => {
    const h0 = ((s.turn ? s.width * 0.3 : s.band) * b.cents) / total;
    const h1 = least + (free * b.cents) / total;
    const path = s.turn ? bend(from - h0, from, end, to, h1) : ribbon(0, from, h0, end, to, h1);
    const middle = to + h1 / 2 + s.font * 0.35;
    const markup = `<g class="branch" data-branch="${b.key}"><path d="${path}" class="base${b.key === "uebrig" ? " rest" : ""}"/><path d="${path}" class="hot"/><rect x="${end}" y="${r(to)}" width="6" height="${r(h1)}" rx="3" class="end"/>${text(end + 20, middle, b.label, "name")}${text(s.width, middle, formatEur(b.cents), "value", `text-anchor="end" data-cents="${b.cents}"`)}</g>`;
    from += s.turn ? -h0 : h0;
    to += h1 + gap;
    return markup;
  }).join("");
}

/** Erfundener Depotverlauf in Prozent des Endwerts, mit Rückschlägen wie an der Börse */
const VALUES = [0, 3, 2, 6, 9, 7, 12, 10, 15, 19, 17, 14, 11, 13, 18, 22, 21, 27, 31, 29, 34, 33, 38, 43, 41, 37, 40, 46, 51, 49, 55, 60, 58, 54, 57, 63, 68, 66, 72, 77, 75, 80, 78, 84, 90, 87, 93, 91, 97, 100];

/** Abstand zum Band, wenn es darüber liegt */
const air = (s: Size) => (s.turn ? s.font * 1.4 : 0);

function heading(s: Size, label: string, amount: string, note: string, good = false): string {
  const top = air(s);
  const y = top + s.big * 0.95 + s.font * 1.6;
  return `${text(s.width, top + s.font, label, "name soft", 'text-anchor="end"')}${text(s.width, y, amount, "big", `text-anchor="end" font-size="${s.big}"`)}${text(s.width, y + s.font * 1.9, note, good ? "name good" : "name soft", 'text-anchor="end"')}`;
}
const below = (s: Size) => air(s) + s.big + s.font * 5.6;

/** Fläche unter einer Linie. Links ist sie so dick wie das Band, nach unten läuft sie aus. */
function area(s: Size, line: string, top: number, cls: string): string {
  const left = s.turn ?? 0;
  const [low, turn] = [s.entry + s.band / 2, left + (s.width - left) * 0.34];
  const middle = r((left + turn) / 2);
  const id = `${cls}${s.width}`;
  const stops = [[0, 0.34], [r((s.entry - top) / (s.height - top)), 0.2], [1, 0]].map(([at, opacity]) => `<stop offset="${at}" stop-opacity="${opacity}"/>`).join("");
  return `<linearGradient id="${id}" class="${cls}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${r(top)}" y2="${s.height}">${stops}</linearGradient><path d="${line}V${s.height}H${r(turn)}C${middle},${s.height} ${middle},${r(low)} ${r(left)},${r(low)}Z" fill="url(#${id})"/>`;
}

function depot(s: Size): string {
  const left = s.turn ?? 0;
  const [top, start] = [below(s), s.entry - s.band / 2];
  const right = s.width - 8;
  const x = (i: number, count: number) => left + (i / count) * (right - left);
  const points: Point[] = VALUES.map((v, i) => ({ x: x(i, VALUES.length - 1), y: start - (v / 100) * (start - top) }));
  const last = points[points.length - 1];
  const line = smoothPath(points);
  // Eingezahltes Geld wächst in Stufen, jeden Monat um denselben Betrag.
  const rise = (start - top) * 0.62;
  let paid = `M${r(left)},${r(start + 14)}`;
  for (let i = 1; i <= 12; i += 1) paid += `H${r(x(i, 12))}${i < 12 ? `v${r(-rise / 11)}` : ""}`;
  return `${lead(s)}${area(s, line, top, "violett")}<path d="${paid}" class="paid"/><path d="${line}" class="line"/><circle cx="${r(last.x)}" cy="${r(last.y)}" r="7" class="dot"/>${heading(s, "Dein Depot", "19.078 €", "+1.890 € in einem Jahr", true)}`;
}

function dividends(s: Size): string {
  const months = [6.2, 9.8, 21.4, 8.1, 12.6, 30.2, 9.4, 13.9, 26.8, 11.2, 16.5, 36.4];
  const left = s.turn ? s.turn * 0.75 : s.width * 0.26;
  const step = (s.width - left) / months.length;
  const width = step * 0.64;
  const base = s.height - s.font * 2;
  const room = base - below(s);
  const peak = Math.max(...months);
  const now = months.length - 1;
  const at = (i: number) => left + i * step + (step - width);
  const bar = (i: number, amount: number, from = 0, cls = "bar") => `<rect x="${r(at(i))}" y="${r(base - ((from + amount) / peak) * room)}" width="${r(width)}" height="${r((amount / peak) * room)}" rx="${r(Math.min(width / 2, 8))}" class="${cls}"/>`;
  const bars = months.map((m, i) => (i === now ? bar(i, m - 18.4 - 0.8) + bar(i, 18.4, m - 18.4, "bar now") : bar(i, m))).join("");
  const names = [..."JFMAMJJASOND"].map((m, i) => text(at(i) + width / 2, s.height, m, "name soft", 'text-anchor="middle"')).join("");
  const stream = s.turn ? bend(0, s.band, at(0), base - 6, 6) : ribbon(0, s.entry - s.band / 2, s.band, at(0), base - 6, 6);
  return `<path d="${stream}" class="base"/>${bars}${names}${heading(s, "Dividenden in diesem Jahr", formatEurCompact(months.reduce((sum, m) => sum + m * 100, 0)), "18,40 € sind heute dazugekommen")}`;
}

function home(s: Size): string {
  const result = compareHome(homeExample(120_000));
  const rows = [result.start, ...result.rows];
  const last = rows[rows.length - 1];
  const left = s.turn ?? 0;
  const right = s.width - s.font * 6.6;
  const top = below(s) + s.font * 0.6;
  // Die obere Linie beginnt an der Oberkante des Bandes, die untere in seiner Mitte.
  const line = (key: "property" | "investment", start: number, end: number): Point[] =>
    rows.map((row, i) => ({ x: left + (i / (rows.length - 1)) * (right - left), y: start - ((row[key] - rows[0][key]) / (last[key] - rows[0][key])) * (start - end) }));
  const floor = s.height * 1.02;
  const height = (cents: number) => floor - (cents / last.investment) * (floor - top);
  const rent = line("investment", s.entry - s.band / 2, top);
  const buy = line("property", s.entry + s.band * 0.1, height(last.property));
  const end = (points: Point[], name: string, cents: number, cls = "") => {
    const p = points[points.length - 1];
    return `<circle cx="${r(p.x)}" cy="${r(p.y)}" r="7" class="dot ${cls}"/>${text(p.x + 18, p.y - 1, name, "name")}${text(p.x + 18, p.y + s.font * 1.25, formatEurCompact(cents), "value")}`;
  };
  const more = Math.round(Math.abs(result.advantage) / 100_000) * 100_000;
  return `${lead(s)}${area(s, smoothPath(rent), top, "violett")}${area(s, smoothPath(buy), top, "golden")}<path d="${smoothPath(rent)}" class="line"/><path d="${smoothPath(buy)}" class="line second"/>${end(rent, "Mieten", last.investment)}${end(buy, "Kaufen", last.property, "second")}${heading(s, "Mieten oder kaufen, nach 20 Jahren", `+${formatEurCompact(more)}`, result.advantage > 0 ? "mehr mit Kaufen" : "mehr mit Mieten und ETF")}`;
}

const DRAW: Record<SceneName, (s: Size) => string> = { fluss: flow, depot, dividenden: dividends, wohnen: home };
export const SCENES = Object.keys(DRAW) as SceneName[];
export const drawScene = (name: SceneName, size: Size): string => DRAW[name](size);
