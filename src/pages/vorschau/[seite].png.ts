/** Vorschaubild je Seite für Suchmaschinen und Messenger, 1200 × 630. Die Überschrift kommt aus den Inhalten der Seite. */
import type { APIRoute } from "astro";
import sharp from "sharp";
import { pageTexts } from "../../content/banken";
import { DEPOT } from "../../content/depot";
import { HERO } from "../../content/hero";
import { CALCULATORS } from "../../content/rechner";
import { withPage } from "../../lib/anbieter";
import { colors, logo } from "../../lib/app";
import { outline, wrap, type Style } from "../../lib/schrift";
import { ribbon } from "../../lib/szenen";

const PAGES: Record<string, string> = {
  start: HERO.title,
  download: "Thesarium installieren, Schritt für Schritt",
  depot: DEPOT.heading,
  rechner: "Fünf Finanzrechner, die Steuern nicht weglassen",
  banken: "Umsätze exportieren: Anleitungen für alle Banken",
  ausprobieren: "Thesarium im Browser ausprobieren",
  vergleich: "Thesarium und sechs andere im Vergleich",
  faq: "Fragen zu Thesarium, kurz beantwortet",
  sicherheit: "Wie Thesarium deine Finanzdaten schützt",
  datenschutz: "Was Thesarium überträgt und was nicht",
  impressum: "Impressum",
  "404": "Hier ist nichts",
  ...Object.fromEntries(CALCULATORS.map((c) => [`rechner-${c.id}`, c.heading])),
  ...Object.fromEntries(withPage.map((p) => [`banken-${p.id}`, pageTexts(p).heading])),
};
export const getStaticPaths = () => Object.entries(PAGES).map(([seite, heading]) => ({ params: { seite }, props: { heading } }));

export const GET: APIRoute = async ({ props }) => {
  const c = colors.dark;
  let title: Style = { size: 96, weight: 700, tracking: -0.045 };
  while (wrap(props.heading, 1040, title).length > 3) title = { ...title, size: title.size - 4 };
  const lines = wrap(props.heading, 1040, title);
  const small: Style = { size: 27, weight: 600, tracking: -0.015 };
  // Unten läuft das Band aus dem Kopf der Startseite und teilt sich auf.
  const bands = [[470, 34], [522, 22], [562, 14], [594, 60]].map(([y, h], i) => `<path d="${ribbon(0, 540 + i * 12, 12, 1200, y, h)}" fill="${c.violet}" opacity="${[0.95, 0.5, 0.32, 0.2][i]}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${c.bg}"/>${bands}
    <svg x="72" y="58" width="60" height="60" viewBox="0 0 256 256">${logo("v")}</svg>${outline("Thesarium", 152, 101, c.text, { size: 36, weight: 600, tracking: -0.03 })}
    ${lines.map((line, i) => outline(line, 70, 236 + i * title.size * 1.04, c.text, title)).join("")}
    ${lines.length < 3 ? outline("Kostenlos und quelloffen für macOS, Windows und Linux", 74, 236 + (lines.length - 1) * title.size * 1.04 + 66, c.soft, small) : ""}</svg>`;
  return new Response(new Uint8Array(await sharp(Buffer.from(svg)).png({ palette: true, quality: 90 }).toBuffer()));
};
