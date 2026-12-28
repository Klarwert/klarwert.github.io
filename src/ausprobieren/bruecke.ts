/**
 * Lässt Thesarium ohne Tauri im Browser laufen, für /ausprobieren/. Läuft vor der App und beantwortet ihre nativen
 * Aufrufe: Die Datenbank liegt nur im Arbeitsspeicher, Abrufe im Internet gibt es nicht. Vorbild: scripts/dev-web.mjs der App.
 */
import sqlite3InitModule, { type BindableValue } from "@sqlite.org/sqlite-wasm";
import { exploreDemo as german } from "@/locales/de/onboarding.json";
import { exploreDemo as english } from "@/locales/en/onboarding.json";

declare const __APP_VERSION__: string;
type Args = Record<string, unknown>;

/** Auch Einstellungen, die die App sonst im Browser ablegt, verschwinden beim Schließen. */
function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() { return values.size; },
    key: (i) => [...values.keys()][i] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, String(value)),
    removeItem: (key) => void values.delete(key),
    clear: () => values.clear(),
  };
}
for (const name of ["localStorage", "sessionStorage"]) Object.defineProperty(window, name, { value: memoryStorage() });

const opened = sqlite3InitModule().then((sqlite) => ({ sqlite, db: new sqlite.oo1.DB(":memory:") }));
const placeholders = (sql: string) => sql.replace(/\$(\d+)/g, "?$1");
const bindable = (values: unknown) => ((values as unknown[] | undefined) ?? []).map((v) => (typeof v === "boolean" ? Number(v) : v === undefined ? null : v)) as BindableValue[];

let alpaca = false;
const only = (what: string) => () => { throw new Error(`${what} gibt es nur in der installierten App.`); };

const commands: Record<string, (args: Args) => unknown> = {
  "plugin:sql|load": () => "sqlite:thesarium.db",
  "plugin:sql|execute": async ({ query, values }) => {
    const { sqlite, db } = await opened;
    const bind = bindable(values);
    // Ohne Werte dürfen es mehrere Anweisungen sein, etwa beim Anlegen der Tabellen.
    if (bind.length) db.exec({ sql: placeholders(String(query)), bind });
    else db.exec(String(query));
    return [db.changes(), Number(sqlite.capi.sqlite3_last_insert_rowid(db.pointer!))];
  },
  "plugin:sql|select": async ({ query, values }) => {
    const { db } = await opened;
    const bind = bindable(values);
    return db.exec({ sql: placeholders(String(query)), ...(bind.length && { bind }), rowMode: "object", returnValue: "resultRows" });
  },
  "plugin:sql|close": () => true,
  "plugin:app|version": () => __APP_VERSION__,
  "plugin:path|resolve_directory": () => "/beispiel",
  "plugin:path|join": ({ paths }) => (paths as string[]).join("/"),
  "plugin:fs|exists": () => false,
  "plugin:fs|read_dir": () => [],
  "plugin:opener|open_url": ({ url }) => void window.open(String(url), "_blank", "noopener"),
  protection_status: () => ({ state: "ready", place: "keychain", detail: null, key_id: "00beispiel" }),
  protection_unlock: () => "ready",
  protection_lock: only("Die Sperre"),
  protection_set_password: only("Ein Passwort"),
  protection_code: only("Den Wiederherstellungscode"),
  protection_start_over: only("Das"),
  // Die nächsten sieben und „unreadable“ gibt es ab 0.2.4.
  security_check: only("Die Prüfung"),
  protection_renew_code: only("Den Wiederherstellungscode"),
  open_bank_page: only("Den Abruf bei der Bank"),
  pick_key_file: only("Den Abruf bei der Bank"),
  trash_key_file: only("Den Abruf bei der Bank"),
  scalable_program: () => null,
  scalable_approve: only("Den Abruf bei Scalable"),
  create_backup: only("Sicherungen"),
  restore_backup: only("Sicherungen"),
  choose_backup_folder: only("Sicherungen"),
  list_backups: () => [],
  backup_folders: () => ({ standard: "/beispiel", chosen: null, available: true }),
  removal_preview: () => [],
  remove_thesarium: only("Das"),
  show_thesarium_program: only("Das"),
  open_bank_login: only("Den Abruf bei der Bank"),
  scalable_cli: only("Den Abruf bei Scalable"),
  http_request: only("Abrufe im Internet"),
  vault_overview: () => ({ enableBanking: null, comdirect: null, sessions: {}, alpaca, unreadable: false }),
  vault_set_enable_banking: only("Den Abruf bei der Bank"),
  vault_set_comdirect: only("Den Abruf bei der Bank"),
  vault_set_session: () => null,
  vault_delete: () => null,
  set_api_credential: ({ key, secret }) => void (alpaca = Boolean(key && secret)),
  fints_banks: () => [],
};

let callbacks = 0;
Object.assign(window, {
  __TAURI_EVENT_PLUGIN_INTERNALS__: { unregisterListener: () => undefined },
  __TAURI_INTERNALS__: {
    metadata: { currentWindow: { label: "main" }, currentWebview: { label: "main", windowLabel: "main" } },
    plugins: { path: { sep: "/", delimiter: ":" } },
    convertFileSrc: (path: string) => path,
    transformCallback: () => (callbacks += 1),
    invoke: async (command: string, args: Args = {}) => {
      try {
        return (await commands[command]?.(args)) ?? null;
      } catch (error) {
        // Tauri liefert Fehler als Text.
        throw error instanceof Error ? error.message : String(error);
      }
    },
  },
});

/** Überspringt die Begrüßung und öffnet gleich die Beispieldaten. */
const start = new MutationObserver(() => {
  const button = [...document.querySelectorAll("button")].find((b) => [german, english].includes(b.textContent?.trim() ?? ""));
  if (!button) return;
  start.disconnect();
  button.click();
});
start.observe(document, { childList: true, subtree: true });
