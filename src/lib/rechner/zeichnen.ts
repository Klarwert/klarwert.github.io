/** Zeichnet Ergebnis und Diagramm als HTML. Läuft beim Bauen und nach jeder Änderung im Browser. */
import { niceTicks, smoothPath } from "@app/components/charts/scale";
import { formatAxisAmount, formatEurCompact } from "@app/lib/money";
import type { Section, Series, View } from "./gemeinsam";

const r = (n: number) => Math.round(n * 100) / 100;

/** Linien füllen die Fläche, Beschriftungen sind Text in Prozent. So bleibt die Schrift auf jedem Bildschirm gleich groß. */
export function lineChart(labels: string[], series: Series[], area = false): string {
  const all = series.flatMap((s) => s.values);
  const ticks = niceTicks(Math.min(0, ...all), Math.max(0, ...all));
  const [low, high] = [ticks[0], ticks[ticks.length - 1]];
  const y = (value: number) => ((high - value) / (high - low)) * 100;
  const x = (i: number) => (i / Math.max(1, labels.length - 1)) * 100;
  const lines = series.map((s) => {
    const path = smoothPath(s.values.map((value, i) => ({ x: x(i) * 10, y: y(value) * 10 })));
    return `${area && s === series[0] ? `<path d="${path}V${r(y(Math.max(0, low)) * 10)}H0Z" fill="${s.color}" opacity=".14"/>` : ""}<path d="${path}" fill="none" stroke="${s.color}" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  });
  const step = Math.max(1, Math.ceil(labels.length / 6));
  const every = labels.map((label, i) => ({ label, i })).filter(({ i }) => i % step === 0);
  return `<div class="plot" data-plot>
    <div class="area">${ticks.map((t) => `<div class="tick${t === 0 ? " zero" : ""}" style="top:${r(y(t))}%"><span>${formatAxisAmount(t)}</span></div>`).join("")}
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">${lines.join("")}</svg>
      ${series.map((s) => `<i class="end" style="top:${r(y(s.values[s.values.length - 1]))}%;background:${s.color}"></i>`).join("")}<div class="guide" data-guide hidden></div></div>
    <div class="dates">${every.map(({ label, i }) => `<span style="left:${r(x(i))}%">${label}</span>`).join("")}</div>
  </div>`;
}

const legend = (series: Series[]) => `<p class="legend">${series.map((s) => `<span><i style="background:${s.color}"></i>${s.name} <b class="num">${formatEurCompact(s.values[s.values.length - 1])}</b></span>`).join("")}</p>`;

const sign = (value: string) => (/^[−-]/.test(value) ? "bad" : "good");
function table(name: string, { head, rows, tone }: NonNullable<Section["table"]>): string {
  return `<div class="scroll" tabindex="0" role="region" aria-label="Tabelle: ${name}"><table class="num"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map((value) => `<td${tone ? ` class="${sign(value)}"` : ""}>${value}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

const columns = (parts: NonNullable<Section["columns"]>) => `<div class="columns">${parts.map(({ name, lines }) => `<div><h4>${name}</h4><dl class="num">${lines.map((l) => `<div${l.strong ? ' class="sum"' : ""}><dt>${l.label}</dt><dd>${l.value}</dd></div>`).join("")}</dl></div>`).join("")}</div>`;

function section(s: Section, open: Set<string>): string {
  const body = `${s.text ? `<p class="soft small">${s.text}</p>` : ""}${s.table ? table(s.title, s.table) : ""}${s.columns ? columns(s.columns) : ""}`;
  return s.closed ? `<details class="part" data-title="${s.title}"${open.has(s.title) ? " open" : ""}><summary>${s.title}</summary>${body}</details>` : `<section class="part"><h3>${s.title}</h3>${body}</section>`;
}

export const verdict = (v: Pick<View, "lead" | "verdict" | "detail">): string => `<p class="soft">${v.lead}</p><p class="verdict num">${v.verdict}</p>${v.detail ? `<p class="soft">${v.detail}</p>` : ""}`;

/** `open` nennt aufgeklappte Abschnitte, damit sie nach einer Änderung offen bleiben. */
export function drawView(v: View, open: Set<string> = new Set()): string {
  return `<div class="answer">${verdict(v)}${v.notes?.length ? `<ul class="notes">${v.notes.map((n) => `<li>${n}</li>`).join("")}</ul>` : ""}</div>
  <section class="chart"><h3>${v.chart.title}</h3>${v.chart.text ? `<p class="soft small">${v.chart.text}</p>` : ""}${legend(v.chart.series)}${lineChart(v.chart.labels, v.chart.series, v.chart.series.length === 1)}</section>
  <dl class="tiles num">${v.tiles.map((t) => `<div><dt>${t.label}</dt><dd class="${t.tone ?? ""}">${t.value}</dd>${t.note ? `<dd class="note">${t.note}</dd>` : ""}</div>`).join("")}</dl>
  ${v.sections.map((s) => section(s, open)).join("")}`;
}
