/** Baut die App aus .app/ für den Browser. Wird von scripts/ausprobieren.mjs in .app/ gestartet. */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const app = process.cwd();
const { default: react } = await import(pathToFileURL(createRequire(join(app, "package.json")).resolve("@vitejs/plugin-react")).href);
const bridge = resolve(app, "../src/ausprobieren/bruecke.ts");

export default {
  base: "/ausprobieren/app/",
  plugins: [
    react(),
    {
      name: "bruecke",
      enforce: "pre",
      transform: (code, id) => (id === resolve(app, "src/main.tsx") ? `import ${JSON.stringify(bridge)};\n${code}` : undefined),
      transformIndexHtml: (html) => html.replace("</title>", ' ausprobieren</title>\n    <meta name="robots" content="noindex" />'),
    },
  ],
  define: { __APP_VERSION__: JSON.stringify(JSON.parse(readFileSync("package.json", "utf8")).version) },
  resolve: { alias: { "@": resolve(app, "src") } },
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 5000,
    // Die App lädt jeden Datenbankschritt einzeln. Über das Netz wären das über 40 Anfragen nacheinander, also mehrere Sekunden.
    rolldownOptions: { output: { codeSplitting: { groups: [{ name: "datenbank", test: /src[\\/]db[\\/]migrations[\\/]/ }] } } },
  },
};
