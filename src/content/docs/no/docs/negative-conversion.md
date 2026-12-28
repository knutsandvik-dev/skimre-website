---
title: Negativkonvertering
description: Komplett 6-stegs guide for fargenegativer, sorthvittfilm og E-6-dias i SKIMRE.
---

Åpne et skannet negativ under **Negativ**-fanen for å starte den veiledede 6-stegs arbeidsflyten.

![SKIMRE Negativ med ubehandlet 35 mm CR2-negativ, perforering og filmstripe på 36 bilder](/images/screenshot-negative-raw.jpg)

![SKIMRE Negativ med samme bilde konvertert til positivt landskap med Fysikk v2](/images/screenshot-negative-lab.jpg)

## De 6 stegene

1. **Mål filmbase:** Trykk **Mål filmbase** og klikk på et ueksponert område av den oransje filmkanten. For RAW-filer måles basen i **float32 lineært lys**.
2. **Rotasjon og utsnitt:** Rett opp, roter, speilvend og tegn/bekreft utsnittsrammen rundt selve motivet — uten sort filmkant eller perforering. Bruk **Låst forhold / Fri** når du endrer størrelse manuelt for å beholde f.eks. `3:2`.
3. **Velg filmtype og modus:** Velg mellom fem tydelige faner:
   - **Auto:** Ren lineær RAW-invertering fra målt filmbase og markert filmrute.
   - **Filmprofil (`D-logE`):** Nøytral konvertering med åpne **CC BY 4.0**-kurver fra `OwlMightyCh/film-scan-calibration` (*UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Superia 400, Vision3 250D*). Kreativ filmlook legges separat i **Rediger**.
   - **Kalibrert:** Bruker rullkalibrert kurve (per i dag best tilpasset Kodak UltraMax 400-skann) ut fra markert filmrute.
   - **Egenkalib.:** Samle dine egne godkjente referansebilder for felles standardinnstillinger. Klikk **`+ Bruk som referanse`** direkte fra **Auto**, **Filmprofil** eller **Kalibrert** (bruker nøyaktig aktivt utsnitt), eller legg til ferdig eksporterte PNG/JPEG-bilder med **`+ Legg til filer…`**. Alt analyseres og lagres lokalt i katalogen.
   - **Fysikk v2 (`float32`):** Hybrid fysisk tetthetsmotor med filmspesifikke spektrale `3×3`-avblandingsmatriser (Schema v2, CC BY 4.0), midttone-ankret kontrastkurve, ekte additiv log-H EV, lineær gamma før sRGB OETF, valgfritt **flattbilde** mot vignettering/LED-gradient og **2-punkts nøytralpipette** (mørk + lys grå). Samme matematikk kjøres i Rust `f32` for ICC-merket 16-bit batch-TIFF.
   - *Valgfritt:* **Les filmkant** sjekker ytre kantstriper lokalt hvis `tesseract-ocr` er installert på maskinen.
4. **Finjuster lys og farge:** Juster eksponering, gamma eller gråpipette rett i panelet (dobbeltklikk på enhver glider/etikett for å nullstille). Ekstra valg (**Auto-balanse**, **RGB-mellomtoner**, **Fargepipette**) ligger samlet i en nedtrekksboks for å holde visningen ryddig.
5. **Avanserte fargevalg:** Styr **Naturlig tonekurve (%)** (`0 %` = av), **Kanalbalanse i tetthet (%)**, markert filmrute (anbefalt PÅ som standard), referansepositiv eller motorvalg (`classic`, `natural`, `density`, `bw`, `slide`).
6. **Støv og flekkfjerning:** Klikk på støvkorn for ikke-destruktiv fjerning (`[` og `]` endrer penselstørrelsen).

## Eksportere før/etter-par

Åpne **Flere valg ▾ → Eksporter før/etter (negativ + positiv)** (fra `v0.3.0-beta.110`) for å lagre to pikseljusterte PNG-filer med helt lik rotasjon, oppretting og utsnitt (`<filnavn>-negativ.png` og `<filnavn>-positiv.png`).

![Rått 35 mm C-41-negativ eksportert fra SKIMREs negativmodul (Akerselva, Oslo)](/images/demo-akerselva-negative.jpg)

![Ferdig konvertert positiv eksportert fra SKIMREs negativmodul (Akerselva, Oslo)](/images/demo-akerselva-positive.jpg)

## Lagre hele filmrullen

- Bruk **Bruk look på rullen** for å kopiere lys-, farge- og filmtypevalg til resten av rullen (med valgfrie avkryssingsbokser for **Filmbase**, **Geometri** og **Utsnitt**, samt tydelig oppsummeringslinje).
- Bruk **Lagre kopi i bibliotek** for rask lagring av ett positiv (`-positiv.png`), eller **Lagre hele rullen som kopier…** for batch-eksport av 16-bit TIFF-positiver — de originale RAW-negativene kan alltid åpnes igjen i Negativmodulen.

:::tip[Tips for best farger]
Beskjær alltid rent inn i selve bildeflaten og la **Analyser bare markert filmrute** være PÅ. Sort filmkant og lysbord kan ellers dra ned hvitpunktet.
:::
