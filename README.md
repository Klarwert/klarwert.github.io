# Website von Thesarium

[thesarium.github.io](https://thesarium.github.io), die Website zu [Thesarium](https://github.com/Thesarium/Thesarium). Gebaut mit [Astro](https://astro.build), ohne Cookies, Statistik und fremde Skripte.

## Pflegt sich selbst

Jeden Morgen baut GitHub die Seite neu und nimmt dafür das neueste Release der App. Von dort kommen:

- Version, Dateien, Größen und Prüfsummen auf der Download-Seite
- Bankanleitungen, Rechner samt Steuerwerten, Farben und Logo
- Bilder der App, neu fotografiert bei jeder neuen Version
- Thesarium zum Ausprobieren im Browser, nach jedem Bau einmal durchgeklickt. Klappt das nicht, erscheint die Website ohne diese Seite
- Vorschaubilder, Sitemap und `llms.txt`

Vor jedem Livegang laufen alle Prüfungen. Schlägt eine fehl, bleibt die alte Fassung online und GitHub schickt eine Mail. Jeden Montag werden alle Links nach außen geprüft, tote landen in einem Issue.

## Etwas ändern

| Was | Wo |
|---|---|
| Startseite | `src/content/start.ts`, die Buchungen im laufenden Text in `src/content/hero.ts` |
| Installationsschritte | `src/content/installieren.ts` |
| Fragen | `src/content/faq.ts` |
| Vergleich, mit Quellen und Prüfdatum | `src/content/vergleich.ts` |
| Texte zu Rechnern und Banken | `src/content/rechner.ts`, `src/content/banken.ts` |
| Depot, Datenschutz | `src/content/depot.ts`, `src/content/datenschutz.ts` |
| Sicherheit, neue Funktionen der App erscheinen dort erst mit ihrem Release | `src/content/sicherheit.ts` |
| Impressum, erscheint erst mit Inhalt | `src/content/impressum.ts` |
| Bestätigung für Google und Bing | `src/content/site.ts` |
| Schritte je Bank | in der App: `src/lib/providers/guides.ts` |

Ein Push auf `main` geht nach den Prüfungen sofort live.

## Auf dem eigenen Rechner

```sh
npm install
npm run dev           # Seite ansehen, ändert sich beim Speichern mit
npm run build         # nach dist/ bauen
npm test              # alle Seiten prüfen, vorher bauen
npm run lighthouse    # Geschwindigkeit messen, vorher bauen
npm run bilder        # Bilder der App neu aufnehmen
npm run ausprobieren  # Thesarium für den Browser bauen, für /ausprobieren/
```

Dafür brauchst du Node 24 oder neuer und einmal `npx playwright install chromium`.
