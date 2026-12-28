/** Kurzfassung der Website für KI-Dienste, erzeugt aus denselben Inhalten wie die Seiten. */
import { FAQ } from "../content/faq";
import { CALCULATORS, calculatorPath } from "../content/rechner";
import { SECURITY } from "../content/sicherheit";
import { SITE } from "../content/site";
import { START } from "../content/start";
import { DEMO } from "../lib/app";
import { bankPath, withPage } from "../lib/anbieter";

const link = (name: string, path: string, text = "") => `- [${name}](${SITE.url}${path})${text && `: ${text}`}`;
const plain = (html: string) => html.replace(/<[^>]+>/g, "");
export const GET = () =>
  new Response(
    [
      `# ${SITE.name}`, "", `> ${SITE.description}`, "",
      ...START.about.facts.map(([name, value]) => `- ${name}: ${value}`), "",
      "## Seiten", "",
      link("Herunterladen", "/download/", "Dateien und Anleitung für macOS, Windows und Linux"),
      ...(DEMO ? [link("Ausprobieren", "/ausprobieren/", "Thesarium mit Beispieldaten im Browser")] : []),
      link("Depot", "/depot/", START.depot.text),
      link("Vergleich", "/vergleich/", "Thesarium und andere Programme, mit Quellen"),
      link("Sicherheit", "/sicherheit/", SECURITY.lead),
      link("Datenschutz", "/datenschutz/", START.privacy.title), "",
      "## Rechner", "", ...CALCULATORS.map((c) => link(c.name, calculatorPath(c.id), c.short)), "",
      "## Umsätze exportieren", "", ...withPage.map((p) => link(p.name, bankPath(p))), "",
      "## Fragen", "", ...FAQ.flatMap((g) => g.items).map((f) => link(f.q, `/faq/#${f.id}`, plain(f.a[0]))), "",
    ].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
