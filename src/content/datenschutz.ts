/** Was die App und was diese Website überträgt. Maßgeblich ist „Netzwerkzugriffe“ in ARCHITECTURE.md der App. */
import { LINKS } from "./site";

export const PRIVACY = {
  title: "Was Thesarium überträgt.",
  lead: "Ab Werk: nichts. Deine Finanzdaten werden lokal auf deinem Rechner gespeichert, einen Thesarium-Server gibt es nicht. Jede Art von Verbindung ins Internet schaltest du selbst ein.",
  table: {
    title: "Was du einschalten kannst",
    head: ["Funktion", "Geht an", "Was übertragen wird"],
    rows: [
      ["Bankkonten abrufen", "Enable Banking und darüber deine Bank", "Kontonummern und Zeitraum hin, Buchungen und Kontostand zurück. Enable Banking leitet beides weiter und sieht es dabei. Zum Anmelden gibst du deine Zugangsdaten auf der Seite von Enable Banking ein, bei manchen Banken auf deren eigener Seite. Thesarium bekommt sie nicht zu sehen."],
      ["comdirect abrufen", "comdirect", "Zugangsnummer, PIN, TAN und deine API-Daten hin, Buchungen, Kontostand und Depotbestand zurück. Die PIN tippst du in Thesarium ein. Sie geht nur an comdirect und wird nicht gespeichert."],
      ["Direkt über FinTS abrufen", "Der Server deiner Bank, ohne Dienst dazwischen", "Anmeldename, PIN und Zeitraum hin, Buchungen, Kontostand oder Depotbestand zurück. Die PIN tippst du in Thesarium ein. Sie geht nur an deine Bank und wird nicht gespeichert."],
      ["Scalable Capital abrufen", "Scalable, über dessen eigenes Programm auf deinem Rechner", "Bestand, Buchungen und Guthaben zurück"],
      ["Kurse laden", "Yahoo Finance oder Alpaca", "Kennungen und Namen deiner Wertpapiere, keine Stückzahlen und keine Beträge"],
      ["Kurssymbol suchen, wenn Yahoo keins kennt", "OpenFIGI, ein offenes Verzeichnis von Bloomberg", "Nur die ISIN oder WKN des Wertpapiers. Gehört zum Schalter für Kurse."],
      ["Hinweis auf neue Versionen", "GitHub", "Nichts über dich"],
      ["Neue Händler und Bankformate", "GitHub", "Nichts über dich. Gehört zum Schalter für neue Versionen."],
    ],
    note: `Wie bei jeder Verbindung im Internet sieht die Gegenseite deine IP-Adresse. Wie deine Daten auf dem Rechner geschützt sind, steht unter <a href="/sicherheit/">Sicherheit</a>, die technischen Einzelheiten in der <a href="${LINKS.network}">Dokumentation der App</a>.`,
  },
  services: {
    title: "Wer hinter den Diensten steht",
    text: "Thesarium als Projekt bekommt keine deiner Daten. Den Vertrag mit einem Dienst schließt du selbst, und es gelten seine Bedingungen. Die Angaben stammen aus den Datenschutzerklärungen der Anbieter, Stand 27. Dezember 2026.",
    items: [
      {
        name: "Enable Banking",
        who: "Enable Banking Oy, Finnland. Als Kontoinformationsdienst bei der finnischen Finanzaufsicht registriert.",
        text: [
          "Kontostände und Buchungen behält es höchstens 60 Sekunden, um sie in sein Format zu bringen. Zugangsdaten, die du dort eingibst, höchstens 15 Minuten. Die Daten zur Freigabe bis zu 180 Tage, IP-Adresse und Browserkennung 30 Tage. Rechtsgrundlage sind laut Enable Banking die Nutzungsbedingungen, denen du vor der Freigabe zustimmst. Verarbeitet wird bei Google Cloud und Amazon Web Services im Europäischen Wirtschaftsraum. Außerdem erhebt es Statistiken, um seine Anbindungen zu pflegen, und prüft, was das Gesetz verlangt, etwa gegen Geldwäsche.",
          "Für deinen eigenen Zugang legst du dort ein Konto an. Diese Angaben, etwa deine E-Mail-Adresse, speichert Enable Banking ohne Frist. Unter „Profile“ kannst du das Konto löschen. Ob sich Enable Banking als Verantwortlicher oder als Auftragsverarbeiter sieht, sagt es nicht ausdrücklich.",
        ],
        end: `In Thesarium mit „Trennen“ oder <a href="${LINKS.consents}">auf der Seite von Enable Banking</a>`,
        links: [["Kontodaten", "https://tilisy.enablebanking.com/privacy"], ["Dein Konto dort", "https://enablebanking.com/privacy/"]],
      },
      {
        name: "comdirect",
        who: "Eine Marke der Commerzbank AG, Frankfurt am Main.",
        text: ["Thesarium spricht direkt mit der Bank, ohne Dienst dazwischen. Sie hat deine Kontodaten ohnehin und bewahrt sie nach den gesetzlichen Fristen auf."],
        end: "In Thesarium mit „Trennen“. Den API-Zugang selbst verwaltest du bei comdirect",
        links: [["Datenschutzhinweise", "https://www.comdirect.de/datenschutzhinweise"]],
      },
      {
        name: "Deine Bank über FinTS",
        who: "Die Bank, die du beim Einrichten auswählst, etwa DKB, Sparkasse oder Volksbank.",
        text: ["Thesarium spricht direkt mit ihr, ohne Dienst dazwischen, genau wie bei comdirect. Sie hat deine Kontodaten ohnehin und bewahrt sie nach den gesetzlichen Fristen auf."],
        end: "In Thesarium mit „Trennen“",
        links: [],
      },
      {
        name: "Scalable Capital",
        who: "Scalable Capital Bank GmbH, München.",
        text: ["Thesarium ruft das Programm „sc“ von Scalable auf deinem Rechner auf und liest mit, was es ausgibt. Angemeldet ist dieses Programm, nicht Thesarium. Laut seinem Quelltext verbindet es sich mit Scalable und fragt bei GitHub nach neuen Versionen."],
        end: "Im Terminal mit <code>sc logout</code> oder im Webprofil von Scalable",
        links: [["Datenschutz", "https://de.scalable.capital/datenschutz"], ["Quelltext des Programms", "https://github.com/ScalableCapital/scalable-cli"]],
      },
      {
        name: "Yahoo Finance",
        who: "Yahoo International Limited, Irland.",
        text: ["Erfährt Kürzel oder ISIN deiner Wertpapiere. Daraus lässt sich ablesen, was du hältst, aber nicht wie viel. Angaben speziell zu Kursabrufen haben wir in der Erklärung nicht gefunden."],
        end: "In Thesarium die Kurse abschalten",
        links: [["Datenschutz", "https://legal.yahoo.com/ie/de/yahoo/privacy/index.html"]],
      },
      {
        name: "Alpaca",
        who: "AlpacaDB, Inc., Kalifornien, USA.",
        text: ["Nur, wenn du es statt Yahoo wählst und dort einen eigenen Schlüssel anlegst. Alpaca erfasst den Schlüssel und deine IP-Adresse und verarbeitet Daten in den USA. Eine Frist für Kursabrufe nennt es nicht."],
        end: "In Thesarium die Kurse abschalten und den Schlüssel bei Alpaca löschen",
        links: [["Datenschutz (PDF, Englisch)", "https://files.alpaca.markets/disclosures/PrivacyPolicy.pdf"]],
      },
      {
        name: "OpenFIGI",
        who: "Bloomberg Finance L.P., New York, USA.",
        text: ["Bekommt nur die ISIN oder WKN eines Wertpapiers, das Yahoo nicht kennt. Die Datenschutzerklärung beschreibt die Website, zur Schnittstelle steht dort nichts."],
        end: "In Thesarium die Kurse abschalten",
        links: [["Datenschutz (Englisch)", "https://www.openfigi.com/docs/privacy-policy"]],
      },
      {
        name: "GitHub",
        who: "GitHub, Inc., USA, oder GitHub B.V., Niederlande.",
        text: ["Liefert neue Versionen und die Händlerliste. Sieht dabei deine IP-Adresse und den Zeitpunkt, aber nichts aus Thesarium. Daten speichert GitHub unter anderem in den USA."],
        end: "In Thesarium die Suche nach Updates abschalten",
        links: [["Datenschutz", "https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement"]],
      },
    ],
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
