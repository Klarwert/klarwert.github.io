/** Lädt Module so, wie die Website sie beim Bauen lädt, samt den Modulen der App. */
import { createServer, type ViteDevServer } from "vite";
import { alias } from "../scripts/alias.mjs";

let server: Promise<ViteDevServer> | undefined;
export async function load<T>(path: string): Promise<T> {
  server ??= createServer({ configFile: false, appType: "custom", logLevel: "error", server: { middlewareMode: true, ws: false, watch: null }, optimizeDeps: { noDiscovery: true }, resolve: { alias } });
  return (await (await server).ssrLoadModule(path)) as T;
}
/** Danach startet `load` bei Bedarf einen neuen. Ein Prüfprozess übernimmt mehrere Tests nacheinander. */
export async function unload(): Promise<void> {
  const running = server;
  server = undefined;
  await (await running)?.close();
}
