---
title: Spørsmål og svar
description: Ofte stilte spørsmål om lisens, personvern, plattformer og filmprofiler i SKIMRE.
---

### Er SKIMRE gratis?
Ja. SKIMRE er åpen kildekode under **MPL-2.0** uten abonnement eller krav om konto.

### Lastes bildene mine opp til skyen?
Nei. Katalogisering, RAW-redigering, valgfri AI-masking og ansiktsgjenkjenning kjører **100 % lokalt**. Anonym bruksstatistikk er strengt opt-in og **AV som standard**.

### Endres originalfilene mine?
Aldri. Redigeringer lagres separat i SQLite-katalogen og i sidecar-filer.

### Hvor kommer D-logE filmprofilene fra?
Kurvedataene er hentet fra **Film Scan Calibration av OwlMightyCh** (`CC BY 4.0`, [github.com/OwlMightyCh/film-scan-calibration](https://github.com/OwlMightyCh/film-scan-calibration)). Profilene er eksperimentelle — resultatet påvirkes av lyskilde, fremkalling og kamera.

### Kan jeg importere fra Lightroom?
Ja — SKIMRE støtter skrivebeskyttet import fra `.lrcat`-kataloger og `.xmp`-sidecars uten å røre originalene.

### Finnes SKIMRE for iPad eller iPhone?
Ikke ennå. SKIMRE er foreløpig laget for Linux, Windows og macOS. Fordi appen er bygget på Tauri 2, Rust og WebGL2 er en fremtidig **iPadOS-app** teknisk mulig og ført opp under vurdering i veikartet — native iOS-bygg krever macOS/Xcode, Apple-signering og ren Rust-HTTPS i stedet for systemets `curl`.
