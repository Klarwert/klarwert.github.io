/** Symbole der Website, aus dem Logo der App erzeugt: Browser-Reiter, Startbildschirm und strukturierte Daten. */
import type { APIRoute } from "astro";
import sharp from "sharp";
import { logo } from "../lib/app";

const svg = `<?xml version="1.0"?>${logo("symbol")}`;
const png = (size: number) => sharp(Buffer.from(svg), { density: 300 }).resize(size).png().toBuffer();
/** Eine .ico-Datei ist hier nur ein Rahmen um ein PNG mit 32 Pixeln. */
async function ico() {
  const image = await png(32);
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.set([32, 32, 0, 0, 1, 0, 32, 0], 6);
  head.writeUInt32LE(image.length, 14);
  head.writeUInt32LE(22, 18);
  return Buffer.concat([head, image]);
}
/** iOS rundet selbst ab und mag keine durchsichtigen Ecken. */
const square = async () => sharp(Buffer.from(svg.replace(/rx="57"/, 'rx="0"')), { density: 300 }).resize(180).flatten({ background: "#5a3dbe" }).png().toBuffer();

const FILES: Record<string, () => Promise<string | Buffer>> = { "favicon.svg": async () => svg, "favicon.ico": ico, "apple-touch-icon.png": square, "icon-512.png": () => png(512) };
export const getStaticPaths = () => Object.keys(FILES).map((file) => ({ params: { symbol: file.split(".")[0], typ: file.split(".")[1] } }));
export const GET: APIRoute = async ({ params }) => {
  const file = await FILES[`${params.symbol}.${params.typ}`]();
  return new Response(typeof file === "string" ? file : new Uint8Array(file));
};
