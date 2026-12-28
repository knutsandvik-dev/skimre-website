---
title: RAW-redigering
description: Ikke-destruktiv WebGL2-redigering, Lensfun-korrigering, støyfjerning, LUT-er og lokale masker.
---

**Rediger**-modulen i SKIMRE bruker **LibRaw**-dekoding og **WebGL2**-rendring for rask, ikke-destruktiv RAW-fremkalling.

![SKIMRE Rediger med Fujifilm RAF RAW-fil, CineStill 800T-LUT, halation, vignett og filmkorn](/images/screenshot-develop.jpg)

## Kjernejusteringer

- **Lys og tone:** Eksponering, høylys, skygger, hvitt, svart, kontrast og Auto-tone (`Ctrl+Z` for å angre).
- **Farge og hvitbalanse:** Temperatur, fargetone, pipette, livlighet, metning og RGB-tonekurver.
- **Objektivkorrigering og støyfjerning:** Profiler via **Lensfun** (fortegning, kromatisk feil, vignettering) samt luminans- og fargestøyfjerning.
- **Presets og LUT-er:** Gruppert oversikt (*Favoritter · Fargefilm · Kino · Sorthvitt · Egne*) med støtte for `.cube`-LUT-er.

## Lokale justeringer og valgfrie AI-masker

- **Gradert, radiell og penselmaske:** Mal eller form lokale justeringer med ferdige penselvalg (hud, øyne m.m.).
- **Støvfjerning:** Ikke-destruktiv fjerning av støvkorn og små flekker.
- **Motiv / Bakgrunn / Himmel (valgfritt):** Lokale, SHA-256-verifiserte ONNX-modeller (`u2netp` 4,4 MB eller valgfri HD-modell `Silueta` 43 MB). Cache er avgrenset og kan tømmes under **Innstillinger → Sikkerhetskopi og data**.

## Kopier og lim inn innstillinger

Trykk **`Ctrl+Shift+C`** på et bilde for å kopiere utvalgte justeringer, og **`Ctrl+Shift+V`** for å lime dem inn på flere bilder samtidig.
