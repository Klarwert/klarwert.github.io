/** Name, Links und Angaben, die auf mehreren Seiten stehen. */
export const SITE = {
  name: "Klarwert",
  url: "https://thesarium.github.io",
  /** Steht in Suchergebnissen der Startseite und in llms.txt */
  description:
    "Klarwert ist eine kostenlose, quelloffene Finanz-App für macOS, Windows und Linux. Konten, Ausgaben und Depot an einem Ort, verschlüsselt auf deinem eigenen Rechner.",
  /** Bestätigung der Website bei Google Search Console und Bing Webmaster Tools: nur den Wert eintragen. */
  googleVerification: "6RrhlIdU6ONUOdaOLvKPFE39BTdTKOB1VeL3uNdpJmk",
  bingVerification: "",
  /** Öffentlicher Schlüssel für IndexNow, liegt gleichlautend in public/<schlüssel>.txt */
  indexNowKey: "5b1f0c7e9a3d4c2f8e6a7d905c4b3e21",
} as const;

const REPO = "https://github.com/Thesarium/Thesarium";
export const LINKS = {
  repo: REPO,
  releases: `${REPO}/releases`,
  latest: `${REPO}/releases/latest`,
  license: `${REPO}/blob/main/LICENSE`,
  security: `${REPO}/blob/main/SECURITY.md`,
  architecture: `${REPO}/blob/main/ARCHITECTURE.md`,
  network: `${REPO}/blob/main/ARCHITECTURE.md#netzwerkzugriffe`,
  securityDetails: `${REPO}/blob/main/docs/sicherheit.md`,
  encryption: `${REPO}/blob/main/docs/adr/011-verschluesselung.md`,
  sync: `${REPO}/blob/main/docs/adr/010-konten-synchronisierung.md`,
  updates: `${REPO}/blob/main/docs/adr/013-updates-in-der-app.md`,
  rulesList: `${REPO}/blob/main/src-tauri/src/http_rules.json`,
  checks: `${REPO}/actions/workflows/test.yml`,
  /** Privater Meldeweg, steht auch in .well-known/security.txt */
  report: `${REPO}/security/advisories/new`,
  consents: "https://enablebanking.com/data-sharing-consents/",
  manual: `${REPO}/blob/main/ANLEITUNG.md`,
  changelog: `${REPO}/blob/main/CHANGELOG.md`,
  bug: `${REPO}/issues/new?template=bug_report.yml`,
  idea: `${REPO}/issues/new?template=feature_request.yml`,
  discussions: `${REPO}/discussions`,
  rules: "https://github.com/Thesarium/Thesarium-Community-Rules",
  website: "https://github.com/Thesarium/Thesarium.github.io",
  apple: "https://support.apple.com/de-de/102445",
} as const;

export const NAV = [
  { href: "/depot/", label: "Depot" },
  { href: "/rechner/", label: "Rechner" },
  { href: "/banken/", label: "Banken" },
  { href: "/vergleich/", label: "Vergleich" },
  { href: "/faq/", label: "Fragen" },
] as const;
