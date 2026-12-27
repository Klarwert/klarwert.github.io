// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { alias } from "./scripts/alias.mjs";
import stand from "./scripts/stand.mjs";

export default defineConfig({
  site: "https://thesarium.github.io",
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  // Im Browser läuft nur, was beim Bauen feststand: Astro trägt auf jeder Seite die Prüfwerte ihrer Skripte ein.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        // Nur /download/ fragt nach der neuesten Version.
        "connect-src 'self' https://api.github.com",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
      ],
      // Diagramme und Rechner setzen Breiten und Farben im Element selbst.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  redirects: { "/macos": "/download/#macos", "/windows": "/download/#windows", "/linux": "/download/#linux" },
  integrations: [sitemap({ filter: (page) => !/\/(macos|windows|linux|impressum)\//.test(page) }), stand()],
  vite: { resolve: { alias } },
});
