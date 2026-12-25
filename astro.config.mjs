// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { alias } from "./scripts/alias.mjs";
import stand from "./scripts/stand.mjs";

export default defineConfig({
  site: "https://klarwert.github.io",
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  redirects: { "/macos": "/download/#macos", "/windows": "/download/#windows", "/linux": "/download/#linux" },
  integrations: [sitemap({ filter: (page) => !/\/(macos|windows|linux|impressum)\//.test(page) }), stand()],
  vite: { resolve: { alias } },
});
