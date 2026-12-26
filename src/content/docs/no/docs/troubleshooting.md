---
title: Feilsøking
description: Løsninger på advarsler for usignerte betabygg, cache-tømming, filmkantleser og feilrapportering.
---

## Windows SmartScreen / macOS Gatekeeper-advarsel

Dagens betabygg er **usignerte**. Verifiser alltid nedlastet fil mot `SHA256SUMS.txt` fra GitHub før du overstyrer advarselen:

- **Windows:** Klikk **Mer info → Kjør likevel**.
- **macOS:** Høyreklikk **SKIMRE** i Programmer → **Åpne** (eller tillat under **Systeminnstillinger → Personvern og sikkerhet**).

## Tømme AI-maskecache

RAM-cachen er automatisk begrenset til 40 masker og diskcachen til 200 MiB. Du kan også tømme den manuelt via **Innstillinger → Sikkerhetskopi og data → Tøm AI-maskecache**.

## Filmkantleseren melder at Tesseract mangler

Den eksperimentelle knappen **Les filmkant** bruker lokalt installert `tesseract` (ingen sky). Installer det hvis du vil teste tekstlesing langs filmkanten:

- **Debian / Ubuntu:** `sudo apt install tesseract-ocr`
- **Fedora:** `sudo dnf install tesseract`
- **macOS (Homebrew):** `brew install tesseract`

## Filmprofil ser for mørk eller blass ut

- Sjekk at **Rotasjon og utsnitt** ikke tar med sort filmkant eller hvit lysplate.
- La **Analyser bare markert filmrute** være PÅ.
- For Kodak UltraMax 400-skann, prøv modusen **Kalibrert** i steg 3.

## Melde en feil

Opprett en feilmelding på [GitHub Issues](https://github.com/knutsandvik-dev/kornrom/issues) med SKIMRE-versjon, operativsystem, steg for å gjenskape feilen og forventet vs. faktisk resultat. Unngå å laste opp private bilder eller sensitiv informasjon.
