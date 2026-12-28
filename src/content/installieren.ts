/** Alles zum Installieren. Dateinamen, Größen und Prüfsummen kommen aus dem neuesten Release (lib/release.ts). */
import { release } from "../lib/release";
import type { FileKind, Os } from "../lib/dateien";
import { LINKS } from "./site";

export type Picture = "datei" | "ziehen" | "mac-warnung" | "mac-einstellung" | "mac-rueckfrage" | "win-weitere" | "win-trotzdem";
export interface Step {
  title: string;
  text: string;
  picture?: Picture;
  /** Knopf unter dem Text, nur am passenden System zu sehen */
  action?: { label: string; href: string };
}

const NORMAL = "Das ist normal, weil Thesarium kein kostenpflichtiges Zertifikat hat.";

export const INSTALL: Record<Os, { fits: string; steps: Step[]; held?: string }> = {
  macos: {
    fits: "Für alle Macs ab macOS 10.15, mit Apple-Chip oder Intel",
    steps: [
      { title: "Öffne die geladene Datei", text: "Du findest sie im Ordner „Downloads“ oder oben rechts in deinem Browser.", picture: "datei" },
      { title: "Zieh Thesarium auf „Programme“", text: "Im Fenster steht der Ordner manchmal auf Englisch: „Applications“. Danach kannst du das Fenster schließen.", picture: "ziehen" },
      { title: "Öffne Thesarium einmal", text: `Du findest es im Ordner „Programme“. Dein Mac hält es zurück. Klick auf „Fertig“, nicht auf den Papierkorb. ${NORMAL}`, picture: "mac-warnung" },
      {
        title: "Erlaube Thesarium in den Einstellungen",
        text: "Öffne die Systemeinstellungen und dort „Datenschutz & Sicherheit“. Ganz unten steht Thesarium. Klick auf „Dennoch öffnen“.",
        picture: "mac-einstellung",
        action: { label: "Diese Einstellung öffnen", href: "x-apple.systempreferences:com.apple.settings.PrivacySecurity.extension?Security" },
      },
      { title: "Bestätige ein letztes Mal", text: "Klick noch einmal auf „Dennoch öffnen“ und leg den Finger auf Touch ID. Ohne Touch ID gibst du das Passwort deines Macs ein. Reagiert Thesarium danach nicht, hängt die Freigabe von macOS: Leg dann einfach noch einmal den Finger auf.", picture: "mac-rueckfrage" },
    ],
  },
  windows: {
    fits: "Für Windows, 64 Bit",
    held: "Hält dein Browser die Datei zurück? Öffne seine Liste der Downloads und wähl aus, dass du die Datei behalten möchtest.",
    steps: [
      { title: "Öffne die geladene Datei", text: "Du findest sie im Ordner „Downloads“ oder oben rechts in deinem Browser.", picture: "datei" },
      { title: "Klick auf „Weitere Informationen“", text: `Windows zeigt ein blaues Fenster. ${NORMAL}`, picture: "win-weitere" },
      { title: "Klick auf „Trotzdem ausführen“", text: "Der Knopf erscheint erst nach dem vorigen Klick. Windows fragt nur dieses eine Mal.", picture: "win-trotzdem" },
      { title: "Folge den Schritten", text: "Umstellen musst du nichts. Danach findest du Thesarium im Startmenü." },
    ],
  },
  linux: {
    fits: "Für 64-Bit-Rechner mit Intel oder AMD",
    steps: [],
  },
};

/** Linux: je Paketart ein Knopf und ein Befehl. `{name}` wird zum Dateinamen. */
export const LINUX: { kind: FileKind; title: string; text: string; commands: { label?: string; line: string }[] }[] = [
  { kind: "deb", title: "Debian, Ubuntu, Linux Mint", text: "Doppelklick auf die Datei genügt meist. Sonst im Ordner „Downloads“:", commands: [{ line: "sudo apt install ./{name}" }] },
  {
    kind: "rpm",
    title: "Fedora, openSUSE",
    text: "Im Ordner mit der geladenen Datei:",
    commands: [
      { label: "Fedora", line: "sudo dnf install ./{name}" },
      { label: "openSUSE", line: "sudo zypper install --allow-unsigned-rpm ./{name}" },
    ],
  },
  { kind: "appimage", title: "Alle anderen", text: "Das AppImage läuft ohne Installation. Mach die Datei ausführbar und starte sie:", commands: [{ line: "chmod +x {name} && ./{name}" }] },
];

export const TERMINAL = {
  title: "Lieber mit einer Zeile im Terminal?",
  line: "curl -fsSL https://thesarium.github.io/install.sh | sh",
  text: "Die Zeile lädt ein kleines Skript und startet es. Es holt das neueste Release von GitHub, vergleicht die Prüfsumme und bricht ab, wenn sie nicht stimmt. Deine Daten fasst es nie an.",
  macos: "Thesarium landet im Ordner „Programme“, ohne Administratorrechte. Dein Mac markiert nur Dateien aus dem Browser als geladen, deshalb entfällt hier seine Rückfrage beim ersten Start. Geprüft wird dann nur die Prüfsumme von GitHub.",
  linux: "Auf Debian, Ubuntu, Fedora und openSUSE nimmt das Skript das passende Paket. Dafür fragt Linux nach deinem Passwort, das Skript kündigt es an. Auf allen anderen legt es das AppImage nach ~/.local/bin.",
  read: "Lies das Skript vorher. Das solltest du bei jeder solchen Zeile tun.",
};

export const FIRST_START = {
  title: "Der erste Start",
  steps: [
    { title: "Schau dich um oder leg los", text: "Trag deinen Namen ein und such deine Bank. Oder sieh dir Thesarium erst mit Beispieldaten an." },
    { title: "Leg den Wiederherstellungscode ab", text: "Thesarium zeigt ihn dir einmal. Druck ihn aus, speicher ihn als Datei oder leg ihn in deinen Passwortmanager. Ohne ihn kommst du nach einem Defekt nicht mehr an deine Daten." },
    { title: "Hol deine Umsätze", text: "Thesarium zeigt dir für deine Bank jeden Schritt, automatisch oder über eine Datei." },
  ],
};

export const LATER: { id: string; title: string; text: string[] }[] = [
  {
    id: "umsteigen",
    title: "Von Version 0.1 umsteigen",
    text: ["Installier die neue Version einfach darüber. Deine Daten bleiben. Beim ersten Start verschlüsselt Thesarium, was schon da ist, und zeigt dir deinen Wiederherstellungscode."],
  },
  {
    id: "aktualisieren",
    title: "Aktualisieren",
    text: ["Ab Version 0.2.3 geht das in Thesarium selbst: Einstellungen → Daten & App → Updates → „Jetzt aktualisieren“. Thesarium lädt die neue Version, prüft ihre Unterschrift und startet neu. Von selbst installiert es nie etwas. Schaltest du dort „Updates von selbst suchen“ ein, meldet es sich beim Start.", "Von einer älteren Version lädst du die neue einmal hier und installierst sie darüber, wie beim ersten Mal. Deine Daten bleiben."],
  },
  {
    id: "entfernen",
    title: "Entfernen",
    text: [
      "Öffne in Thesarium Einstellungen → Daten & App → „Thesarium zurücksetzen oder entfernen“. Du kannst von vorn anfangen, nur die App entfernen oder alles restlos löschen. Vorher siehst du jeden Ordner, der gelöscht wird. Eigene Exporte und Kopien in einer Cloud, auf Sticks oder in Time Machine löschst du selbst.",
      "Am Mac löscht der Papierkorb nur das Programm. Deine Daten bleiben dabei auf dem Rechner.",
    ],
  },
  {
    id: "hilfe",
    title: "Etwas klappt nicht?",
    text: [
      `Lies in der <a href="${LINKS.manual}#wenn-etwas-nicht-klappt">Anleitung</a> nach oder <a href="${LINKS.bug}">melde den Fehler</a>, bitte ohne echte Kontodaten. Zum Melden brauchst du ein kostenloses GitHub-Konto.`,
      `Apple beschreibt das Öffnen unbekannter Programme <a href="${LINKS.apple}">auf einer eigenen Seite</a>.`,
    ],
  },
];

export const fileName = (kind: FileKind): string => release.files[kind].name || "Thesarium";
