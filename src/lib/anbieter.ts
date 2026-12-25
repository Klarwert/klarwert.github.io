/** Banken, Broker und Apps aus der App. Was die App dazulernt, steht nach dem nächsten Bauen auch hier. */
import { PROVIDERS, type Provider, type ProviderGroup } from "@app/lib/providers/guides";

export const GROUPS: { key: ProviderGroup; title: string }[] = [
  { key: "bank", title: "Banken" },
  { key: "card", title: "Karten und Bezahldienste" },
  { key: "broker", title: "Broker und Depots" },
  { key: "crypto", title: "Krypto" },
  { key: "app", title: "Andere Finanz-Apps" },
];

export const collective = (p: Provider): boolean => p.id.startsWith("other-");
/** In der App steht bei solchen Banken nur „Suche nach Export“. Das trägt keine eigene Seite. */
const vague = (p: Provider): boolean => /genauen Weg kennen wir/.test(p.note?.[0] ?? "");

/** Eigene Seite nur, wo es wirklich etwas zu sagen gibt. */
export const hasPage = (p: Provider): boolean => p.file !== "none" && !p.unproven && !collective(p) && !vague(p);

export const providers = PROVIDERS.filter((p) => !collective(p));
export const withPage = providers.filter(hasPage);
export const count = providers.length;
export const bankPath = (p: Provider): string => `/banken/${p.id}/`;
