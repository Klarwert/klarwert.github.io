/** Strukturierte Daten nach schema.org. Nur, was auf der Seite auch zu lesen ist. */
import { LINKS, SITE } from "../content/site";
import { release } from "./release";

export interface Crumb {
  name: string;
  path: string;
}
const absolute = (path: string) => new URL(path, SITE.url).href;

export const breadcrumbs = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: SITE.name, path: "/" }, ...crumbs].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absolute(c.path) })),
});

export const organization = { "@type": "Organization", "@id": `${SITE.url}/#projekt`, name: SITE.name, url: `${SITE.url}/`, logo: absolute("/icon-512.png"), sameAs: [LINKS.repo] };

export const website = { "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: `${SITE.url}/`, inLanguage: "de", description: SITE.description, publisher: { "@id": organization["@id"] } };

export const software = {
  "@type": "SoftwareApplication",
  "@id": `${SITE.url}/#app`,
  name: SITE.name,
  description: SITE.description,
  applicationCategory: "FinanceApplication",
  operatingSystem: "macOS, Windows, Linux",
  softwareVersion: release.version,
  dateModified: release.date.slice(0, 10),
  downloadUrl: absolute("/download/"),
  releaseNotes: LINKS.changelog,
  license: LINKS.license,
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  sameAs: [LINKS.repo],
  publisher: { "@id": organization["@id"] },
};

export const jsonLd = (parts: object[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": parts }).replace(/</g, "\\u003c");
