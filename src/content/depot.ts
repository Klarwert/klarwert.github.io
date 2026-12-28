/** Die Depot-Seite: je Punkt ein Bild und zwei Sätze. `wide` bekommt die volle Breite. */
export interface DepotPoint { id: string; title: string; text: string; picture: string; alt: string; link?: { href: string; label: string } }

export const DEPOT = {
  heading: "Was dein Depot wirklich bringt.",
  lead: "ETFs, Aktien, Fonds und Krypto aus allen Depots zusammen. Mit der Rendite, die stimmt, auch wenn du jeden Monat einzahlst.",
  picture: "Die Depotseite: Wert und eingezahltes Geld im Verlauf eines Jahres.",
  points: [
    { id: "rendite", title: "Zwei Renditen, zwei Antworten", text: "Die zeitgewichtete Rendite zeigt, wie gut deine Anlagen liefen, egal wann du eingezahlt hast. Die geldgewichtete zeigt, wie sich dein eigenes Geld verzinst hat, mit allen Käufen zu ihrem Zeitpunkt.", picture: "rendite", alt: "Gewinn, zeitgewichtete Rendite und geldgewichtete Rendite pro Jahr." },
    { id: "vergleich", title: "Vergleichen, was du willst", text: "Stell dein Depot neben beliebige ETFs, Aktien, Fonds oder Indizes, auch solche, die du nicht besitzt. Zeitraum und Auswahl bestimmst du, Ausschüttungen sind eingerechnet.", picture: "vergleich", alt: "Drei Linien im Vergleich: das eigene Depot, ein Welt-ETF und ein Schwellenländer-ETF." },
    { id: "dividenden", title: "Dividenden, Monat für Monat", text: "Du siehst, wann wie viel kam und von wem. Dazu rechnet Thesarium vor, was im nächsten Jahr zusammenkommt, wenn die Ausschüttungen gleich bleiben.", picture: "dividenden", alt: "Dividenden je Monat als Balken, darunter die Zahler." },
    { id: "verkaeufe", title: "Was ein Verkauf gebracht hat", text: "Zu jedem Verkauf stehen Einstand, Erlös, Haltedauer und Gewinn. Zuerst gekaufte Stücke gelten als zuerst verkauft, so rechnet auch das Finanzamt.", picture: "verkaeufe", alt: "Ein abgeschlossener Verkauf mit Einstand, Erlös und Gewinn." },
    { id: "ziel", title: "Deine Zielaufteilung", text: "Leg fest, wie viel Prozent in ETFs, Aktien oder Anleihen stecken sollen. Thesarium rechnet aus, was du mit neuem Geld kaufen müsstest, ohne etwas zu verkaufen.", picture: "ziel", alt: "Zielaufteilung mit dem Vorschlag, für 1.000 Euro Aktien zu kaufen." },
    { id: "sparplaene", title: "Sparpläne im Griff", text: "Trag Betrag und Rhythmus einmal ein. Thesarium berechnet jede fällige Ausführung aus dem Kurs und trägt sie ein, sobald du sie bestätigst.", picture: "sparplaene", alt: "Ein Sparplan über 300 Euro im Monat mit einer fälligen Ausführung." },
    { id: "merkliste", title: "Erst beobachten, dann entscheiden", text: "Auf der Merkliste stehen Wertpapiere, die dich interessieren. Du siehst Kurs und Verlauf, ohne sie zu besitzen.", picture: "merkliste", alt: "Die Merkliste mit einem ETF, seinem Kurs und dem Verlauf eines Jahres." },
    { id: "umzug", title: "Dein altes Depot zieht mit um", text: "Käufe, Verkäufe und Dividenden aus Portfolio Performance und Parqet liest Thesarium aus deren Exportdateien. Was sich nicht übernehmen lässt, siehst du vorher mit Grund.", picture: "umzug", alt: "Die Anleitung für den Umzug von Portfolio Performance in drei Schritten.", link: { href: "/banken/portfolio-performance/", label: "Umzug von Portfolio Performance" } },
  ] satisfies DepotPoint[] as DepotPoint[],
  prices: "Kurse lädt Thesarium erst, wenn du es einschaltest. Dann erfährt Yahoo Finance oder Alpaca, welche Wertpapiere du hältst, aber nicht wie viele. Kennt Yahoo eins nicht, geht die ISIN oder WKN an das Verzeichnis OpenFIGI. Auch ohne Kursabruf kannst du Kurse von Hand eintragen.",
  next: { title: "Und was, wenn du stattdessen eine Wohnung kaufst?", text: "Vergleich eine vermietete Immobilie mit deinem ETF, nach Steuern und Nebenkosten.", href: "/rechner/immobilie-oder-etf/", label: "Immobilie oder ETF" },
};
