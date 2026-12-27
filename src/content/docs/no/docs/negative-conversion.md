---
title: Negativkonvertering
description: Komplett 6-stegs guide for fargenegativer, sorthvittfilm og E-6-dias i SKIMRE.
---

Åpne et skannet negativ under **Negativ**-fanen for å starte den veiledede 6-stegs arbeidsflyten.

## De 6 stegene

1. **Mål filmbase:** Trykk **Mål filmbase** og klikk på et ueksponert område av den oransje filmkanten. For RAW-filer måles basen i **float32 lineært lys**.
2. **Rotasjon og utsnitt:** Rett opp, roter, speilvend og tegn/bekreft utsnittsrammen rundt selve motivet — uten sort filmkant eller perforering. Bruk **Låst forhold / Fri** når du endrer størrelse manuelt for å beholde f.eks. `3:2`.
3. **Velg filmtype og modus:** Velg mellom fire tydelige faner:
   - **Auto:** Ren lineær RAW-invertering fra målt filmbase og markert filmrute.
   - **Filmprofil (`D-logE`):** Eksperimentell, nøytral konvertering med åpne **CC BY 4.0**-kurver fra `OwlMightyCh/film-scan-calibration` (*UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Superia 400, Vision3 250D*). Kreativ filmlook legges separat i **Rediger**.
   - **Kalibrert:** Bruker rullkalibrert kurve (per i dag best tilpasset Kodak UltraMax 400-skann) ut fra markert filmrute.
   - **Egenkalib.:** Samle dine egne godkjente referansebilder for felles standardinnstillinger. Klikk **`+ Bruk som referanse`** direkte fra **Auto**, **Filmprofil** eller **Kalibrert** (bruker nøyaktig aktivt utsnitt), eller legg til ferdig eksporterte PNG/JPEG-bilder med **`+ Legg til filer…`**. Alt analyseres og lagres lokalt i katalogen.
   - *Valgfritt:* **Les filmkant (eksperimentell)** sjekker ytre kantstriper lokalt hvis `tesseract-ocr` er installert på maskinen.
4. **Finjuster lys og farge:** Juster eksponering, gamma eller gråpipette rett i panelet. Ekstra valg (**Auto-balanse**, **RGB-mellomtoner**, **Fargepipette**) ligger samlet i en nedtrekksboks for å holde visningen ryddig.
5. **Avanserte fargevalg:** Styr **Naturlig tonekurve (%)** (`0 %` = av), **Kanalbalanse i tetthet (%)**, markert filmrute (anbefalt PÅ som standard), referansepositiv eller motorvalg (`classic`, `natural`, `density`, `bw`, `slide`).
6. **Støv og flekkfjerning:** Klikk på støvkorn for ikke-destruktiv fjerning (`[` og `]` endrer penselstørrelsen).

## Lagre hele filmrullen

- Bruk **Bruk look på rullen** for å kopiere lys-, farge- og filmtypevalg til resten av rullen (med valgfrie avkryssingsbokser for **Filmbase**, **Geometri** og **Utsnitt**, samt tydelig oppsummeringslinje).
- Bruk **Lagre kopi i bibliotek** for rask lagring av ett positiv (`-positiv.png`), eller **Lagre hele rullen som kopier…** for batch-eksport av 16-bit TIFF-positiver — de originale RAW-negativene kan alltid åpnes igjen i Negativmodulen.

:::tip[Tips for best farger]
Beskjær alltid rent inn i selve bildeflaten og la **Analyser bare markert filmrute** være PÅ. Sort filmkant og lysbord kan ellers dra ned hvitpunktet.
:::
