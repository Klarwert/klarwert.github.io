/** Wo die Module der App liegen. Was sie von React brauchen, liefert src/lib/app-ersatz.ts. */
import { fileURLToPath } from "node:url";

const path = (/** @type {string} */ p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
export const alias = [
  { find: /^(react|@\/(i18n|stores\/settingsStore))$/, replacement: path("src/lib/app-ersatz.ts") },
  { find: "@app", replacement: path(".app/src") },
  { find: "@", replacement: path(".app/src") },
];
