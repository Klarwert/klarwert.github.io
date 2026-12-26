/** Was die App und was diese Website überträgt. Maßgeblich ist „Netzwerkzugriffe“ in ARCHITECTURE.md der App. */
import { LINKS } from "./site";

export const PRIVACY = {
  title: "Was Klarwert überträgt.",
  lead: "Ab Werk: nichts. Deine Daten liegen verschlüsselt auf deinem Rechner, einen Klarwert-Server gibt es nicht. Jede Verbindung ins Internet schaltest du selbst ein, einzeln.",
  table: {
    title: "Was du einschalten kannst",
    head: ["Funktion", "Geht an", "Was übertragen wird"],
    rows: [
      ["Bankkonten abrufen", "Enable Banking und darüber deine Bank", "Kontonummern und Zeitraum hin, Buchungen und Kontostand zurück"],
      ["comdirect abrufen", "comdirect", "Deine Anmeldung hin, Buchungen, Kontostand und Depotbestand zurück"],
      ["Scalable Capital abrufen", "Scalable, über dessen eigenes Programm auf deinem Rechner", "Bestand, Buchungen und Guthaben zurück"],
      ["Kurse laden", "Yahoo Finance oder Alpaca", "Kennungen und Namen deiner Wertpapiere, keine Stückzahlen und keine Beträge"],
      ["Kurssymbol suchen, wenn Yahoo keins kennt", "OpenFIGI, ein offenes Verzeichnis von Bloomberg", "Nur die ISIN des Wertpapiers"],
      ["Hinweis auf neue Versionen", "GitHub", "Nichts über dich"],
      ["Neue Händler und Bankformate", "GitHub", "Nichts über dich"],
    ],
    note: `Wie bei jeder Verbindung im Internet sieht die Gegenseite deine IP-Adresse. Die technischen Einzelheiten stehen in der <a href="${LINKS.network}">Dokumentation der App</a>.`,
  },
  shield: {
    title: "Wie deine Daten geschützt sind",
    items: [
      ["Datenbank und Sicherungen", "Verschlüsselt mit AES-256. Den Schlüssel verwahrt der Schlüsselbund deines Systems."],
      ["App-Passwort", "Freiwillig. Damit öffnet auch an deinem angemeldeten Rechner niemand sonst deine Daten."],
      ["Zugangsdaten der Banken", "Liegen in einer eigenen verschlüsselten Datei und stehen in keiner Sicherung. Einmal hinterlegt, zeigt Klarwert sie nicht mehr an. Banking-PIN und TAN speichert es nie."],
      ["Nur lesen", "Klarwert kann kein Geld bewegen und keine Orders aufgeben."],
    ],
  },
  limits: {
    title: "Wovor Klarwert nicht schützt",
    items: [
      "Schadsoftware, die mit deinen Rechten läuft, kann lesen, was du lesen kannst. Mit App-Passwort gelingt ihr das nur, während Klarwert offen ist.",
      "Tabellen, die du für Excel ausgibst, sind lesbar. Dafür sind sie da.",
      "Hat dein Linux keinen Schlüsselbund, liegt der Schlüssel in einer Datei neben der Datenbank. Klarwert weist dich darauf hin und empfiehlt ein App-Passwort.",
    ],
    link: `Mehr dazu, auch der Weg zum Melden von Lücken: <a href="${LINKS.security}">Sicherheit bei Klarwert</a>`,
  },
  site: {
    title: "Und diese Website?",
    text: [
      "Sie setzt keine Cookies, zählt keine Besuche und lädt keine Schriften oder Skripte von anderen. Was du in die Rechner oder das Suchfeld eintippst, bleibt in deinem Browser.",
      `Die Seite liegt bei GitHub Pages. GitHub, ein Unternehmen in den USA, sieht beim Aufruf deine IP-Adresse und protokolliert sie aus Sicherheitsgründen. Mehr steht in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.`,
      "Auf der Download-Seite fragt dein Browser bei GitHub nach, ob es eine neuere Version gibt. Auch dabei sieht GitHub nur deine IP-Adresse. Andere Seiten fragen nirgends nach.",
      "Teilst du ein Rechenergebnis als Link, stehen deine Zahlen im Teil der Adresse hinter dem #. Dein Browser schickt diesen Teil an niemanden. Wer den Link bekommt, sieht sie.",
    ],
  },
};
