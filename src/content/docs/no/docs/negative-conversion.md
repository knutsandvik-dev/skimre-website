---
title: Negativkonvertering
description: Komplett 6-stegs guide for fargenegativer, sorthvittfilm og E-6-dias i SKIMRE.
---

Åpne et skannet negativ under **Negativ**-fanen for å starte den veiledede 6-stegs arbeidsflyten.

## De 6 stegene

1. **Mål filmbase:** Trykk **Mål filmbase** og klikk på et ueksponert område av den oransje filmkanten. For RAW-filer måles basen i **float32 lineært lys**.
2. **Rotasjon og utsnitt:** Rett opp, roter, speilvend og tegn/bekreft utsnittsrammen rundt selve motivet — uten sort filmkant eller perforering.
3. **Velg filmtype og modus:** Velg mellom tre tydelige moduser:
   - **Auto:** Ren lineær RAW-invertering fra målt filmbase og markert filmrute.
   - **Filmprofil (`D-logE`):** Eksperimentell, nøytral konvertering med åpne **CC BY 4.0**-kurver fra `OwlMightyCh/film-scan-calibration` (*UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Superia 400, Vision3 250D*). Kreativ filmlook legges separat i **Rediger**.
   - **Kalibrert:** Bruker rullkalibrert kurve (per i dag best tilpasset Kodak UltraMax 400-skann) ut fra markert filmrute.
   - *Valgfritt:* **Les filmkant (eksperimentell)** sjekker ytre kantstriper lokalt hvis `tesseract-ocr` er installert på maskinen.
4. **Finjuster lys og farge:** Juster eksponering, gamma, RGB-mellomtoner eller bruk grå-/fargepipette.
5. **Avanserte fargevalg:** Styr **Naturlig tonekurve (%)** (`0 %` = av), **Kanalbalanse i tetthet (%)**, markert filmrute (anbefalt PÅ), referansepositiv eller motorvalg (`classic`, `natural`, `density`, `bw`, `slide`).
6. **Støv og flekkfjerning:** Klikk på støvkorn for ikke-destruktiv fjerning (`[` og `]` endrer penselstørrelsen).

## Lagre hele filmrullen

- Bruk **Bruk look på rullen** for å kopiere lys-, farge- og filmtypevalg til resten av rullen uten å overskrive hvert bildes filmbase, utsnitt eller støvfjerning.
- Bruk **Lagre hele rullen som kopier…** for å eksportere ferdige 16-bit TIFF-positiver til biblioteket — de originale RAW-negativene kan alltid åpnes igjen i Negativmodulen for nye endringer.

:::tip[Tips for best farger]
Beskjær alltid rent inn i selve bildeflaten og la **Analyser bare markert filmrute** være PÅ. Sort filmkant og lysbord kan ellers dra ned hvitpunktet.
:::
