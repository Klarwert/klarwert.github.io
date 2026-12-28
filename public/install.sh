#!/bin/sh
#
# Installiert Thesarium unter macOS und Linux.
#
#   curl -fsSL https://thesarium.github.io/install.sh | sh
#
# Das Skript lädt das neueste Release von GitHub, vergleicht die SHA-256-Prüfsumme mit der Angabe von GitHub und
# legt die App ab. Stimmt die Summe nicht, bricht es ab. Deine Daten in Thesarium fasst es nie an.
#
# macOS:  legt Thesarium.app nach /Applications, ohne sudo. Darf dein Benutzer das nicht, dann nach ~/Applications.
# Linux:  nimmt .deb oder .rpm (dafür fragt sudo nach deinem Passwort), sonst das AppImage in ~/.local/bin.
#
# Anderer Zielordner, dann immer ohne sudo:
#   curl -fsSL https://thesarium.github.io/install.sh | THESARIUM_ZIEL="$HOME/Apps" sh
#
# Alles steht in Funktionen, gestartet wird erst in der letzten Zeile. Bricht der Download mittendrin ab, passiert nichts.

SEITE="https://thesarium.github.io/download/"
RELEASE="https://api.github.com/repos/Thesarium/Thesarium/releases/latest"

sage() { printf '%s\n' "$@"; }
abbruch() {
  printf '\nAbgebrochen: %s\n' "$1" >&2
  printf 'Von Hand geht es hier: %s\n' "$SEITE" >&2
  exit 1
}
gibt_es() { command -v "$1" >/dev/null 2>&1; }

aufraeumen() {
  if [ -d "$ordner/abbild" ]; then hdiutil detach "$ordner/abbild" -quiet 2>/dev/null || true; fi
  rm -rf "$ordner"
}

pruefsumme() {
  if gibt_es sha256sum; then sha256sum "$1"; else shasum -a 256 "$1"; fi | cut -d ' ' -f 1
}

# Sucht im Release die Datei mit der gewünschten Endung. Zu jeder Datei nennt GitHub Adresse und Prüfsumme,
# in welcher Reihenfolge, spielt keine Rolle.
finde_datei() {
  tr ',{}' '\n\n\n' < "$1" | tr -d ' "' | awk -v endung="$2" '
    /^digest:/ { summe = substr($0, 8); n++ }
    /^browser_download_url:/ { adresse = substr($0, 22); n++ }
    n == 2 { if (substr(adresse, length(adresse) - length(endung) + 1) == endung) { print adresse, summe; exit } n = 0; summe = ""; adresse = "" }'
}

waehle_linux() {
  case "$(uname -m)" in
    x86_64 | amd64) ;;
    *) abbruch "Thesarium gibt es unter Linux bisher nur für 64-Bit-Rechner mit Intel oder AMD." ;;
  esac
  if [ -n "${THESARIUM_ZIEL:-}" ]; then endung=".AppImage"
  elif gibt_es apt-get; then endung=".deb"
  elif gibt_es dnf || gibt_es zypper; then endung=".rpm"
  else endung=".AppImage"
  fi
}

installiere_mac() {
  mkdir -p "$ziel" 2>/dev/null || true
  [ -w "$ziel" ] || abbruch "In „$ziel“ darf dein Benutzer nichts ablegen. Wähl mit THESARIUM_ZIEL einen anderen Ordner."
  mkdir "$ordner/abbild"
  hdiutil attach "$datei" -nobrowse -readonly -quiet -mountpoint "$ordner/abbild" || abbruch "Die geladene Datei lässt sich nicht öffnen."
  app="$(find "$ordner/abbild" -maxdepth 1 -name "*.app" | head -n 1)"
  [ -d "$app" ] || abbruch "In der geladenen Datei fehlt Thesarium."

  # Erst vollständig kopieren, dann tauschen. So ist nie eine halbe App im Ordner.
  neu="$ziel/.Thesarium-neu-$$.app"
  alt="$ziel/.Thesarium-alt-$$.app"
  ditto "$app" "$neu" || { rm -rf "$neu"; abbruch "Das Kopieren nach „$ziel“ ist gescheitert."; }
  if [ -d "$ziel/Thesarium.app" ]; then
    sage "Ersetze die vorhandene Version. Deine Daten bleiben, wie sie sind."
    mv "$ziel/Thesarium.app" "$alt" || { rm -rf "$neu"; abbruch "Die vorhandene Version lässt sich nicht ersetzen."; }
  fi
  mv "$neu" "$ziel/Thesarium.app"
  rm -rf "$alt"
  sage "" "Fertig. Thesarium liegt in „$ziel“. Öffne es dort oder über die Suche."
}

installiere_linux() {
  case "$endung" in
    .AppImage)
      mkdir -p "$ziel" && cp "$datei" "$ziel/thesarium.neu" && chmod 755 "$ziel/thesarium.neu" && mv "$ziel/thesarium.neu" "$ziel/thesarium" || abbruch "In „$ziel“ lässt sich nichts ablegen."
      sage "" "Fertig. Starte Thesarium mit: $ziel/thesarium"
      ;;
    *)
      sage "Zum Installieren fragt Linux jetzt nach deinem Passwort (sudo)."
      chmod 755 "$ordner"
      if [ "$endung" = ".deb" ]; then sudo apt-get install -y "$datei"
      elif gibt_es dnf; then sudo dnf install -y "$datei"
      else sudo zypper --non-interactive install --allow-unsigned-rpm "$datei"
      fi || abbruch "Die Paketverwaltung hat einen Fehler gemeldet."
      sage "" "Fertig. Du findest Thesarium im Menü deiner Programme."
      ;;
  esac
}

main() {
  set -eu
  gibt_es curl || abbruch "Das Programm „curl“ fehlt."
  gibt_es sha256sum || gibt_es shasum || abbruch "Zum Prüfen der Datei fehlt „sha256sum“."

  case "$(uname -s)" in
    Darwin)
      endung=".dmg"
      ziel="${THESARIUM_ZIEL:-/Applications}"
      if [ -z "${THESARIUM_ZIEL:-}" ] && [ ! -w "$ziel" ]; then ziel="$HOME/Applications"; fi
      laeuft() { pgrep -f "^$ziel/Thesarium.app/Contents/MacOS/" >/dev/null 2>&1; }
      ;;
    Linux)
      waehle_linux
      ziel="${THESARIUM_ZIEL:-$HOME/.local/bin}"
      laeuft() { pgrep -x thesarium >/dev/null 2>&1; }
      ;;
    *) abbruch "Dieses Skript ist für macOS und Linux. Für Windows gibt es eine Installationsdatei." ;;
  esac
  if laeuft; then abbruch "Thesarium ist gerade geöffnet. Beende es und starte die Zeile noch einmal."; fi

  ordner="$(mktemp -d)"
  trap aufraeumen EXIT
  trap 'exit 130' INT TERM

  sage "Suche das neueste Release von Thesarium auf GitHub …"
  curl -fsSL "$RELEASE" -o "$ordner/release.json" || abbruch "GitHub ist nicht erreichbar. Prüf deine Internetverbindung."
  gefunden="$(finde_datei "$ordner/release.json" "$endung")"
  adresse="${gefunden% *}"
  summe="${gefunden##* sha256:}"
  case "$adresse" in
    https://github.com/Thesarium/Thesarium/releases/download/*) ;;
    *) abbruch "Im neuesten Release fehlt die passende Datei ($endung)." ;;
  esac
  [ "${#summe}" -eq 64 ] || abbruch "GitHub nennt keine Prüfsumme. Ohne sie installiert dieses Skript nichts."

  datei="$ordner/${adresse##*/}"
  sage "Lade ${adresse##*/} …"
  curl -fL --progress-bar "$adresse" -o "$datei" || abbruch "Der Download ist gescheitert."

  if [ "$(pruefsumme "$datei")" != "$summe" ]; then abbruch "Die Prüfsumme stimmt nicht. Die Datei ist beschädigt oder verändert, es wurde nichts installiert."; fi
  sage "Die Prüfsumme stimmt mit der Angabe von GitHub überein."

  case "$endung" in
    .dmg) installiere_mac ;;
    *) installiere_linux ;;
  esac
  sage "Thesarium zeigt dir beim ersten Start einen Wiederherstellungscode. Leg ihn gut ab."
}

main
