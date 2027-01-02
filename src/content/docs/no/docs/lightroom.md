---
title: Lightroom
description: Flytt fra Lightroom Classic med katalog og redigeringer, og beta-pluginen SKIMRE Negative Lab (0.1, utestet).
---

Skimre leser Lightroom-data **skrivebeskyttet** — katalogen og originalbildene dine endres aldri.

## Importer Lightroom-katalog (`.lrcat`)

1. Legg til de samme bildemappene som Lightroom bruker (**+ Legg til bildemappe…**).
2. Åpne **Innstillinger (`Ctrl+,`) → Lightroom** → **Velg .lrcat…** → **Importer fra .lrcat**.
3. Skimre lager en midlertidig kopi av katalogen og tar med flagg, stjerner, fargeetiketter, nøkkelord, samlinger og — med **Redigeringer** huket av — Develop-redigeringer.

**Importeres:** eksponering, kontrast, høylys/skygger, hvitt/svart, vibrance/metning, HSL, tonekurve, utsnitt og rotasjon, korn, vignett, skarphet og støyreduksjon.
**Importeres ikke:** lokale masker, retusjering/kloning, kamera- og objektivprofiler. Kelvin-hvitbalanse tilnærmes.

**Behold eksisterende** hindrer at bilder du allerede har redigert i Skimre blir overskrevet.

### Store kataloger

Importen lagrer i porsjoner på 500 bilder og viser fremdrift. Rotmapper som ikke svarer (f.eks. frakoblede disker) sjekkes i maks 3 sekunder og hoppes over, så importen ikke stopper opp. Du trenger ikke XMP-filer.

## XMP-sidecars og presets

Du kan fortsatt importere `.xmp`-sidecars (Lightroom: **Ctrl+S / Cmd+S** lagrer metadata til fil) og `.xmp`/`.lrtemplate`-presets.

## Lightroom Classic-plugin: SKIMRE Negative Lab (beta 0.1)

:::caution[Versjon 0.1 — beta, UTESTET]
Pluginen er **ikke testet i Adobe Lightroom Classic**. Negativmotoren har automatiske tester, men selve Lightroom-integrasjonen har aldri kjørt i en ekte Lightroom-installasjon. Bruk en testkatalog og ta sikkerhetskopi først.
:::

Pluginen gir to menyvalg under **File → Plug-in Extras**:

- **SKIMRE: Convert in Plugin (Fysikk v2)…** — konverterer negativer inne i Lightroom med Skimres Fysikk v2-motor og filmprofiler, og importerer 16-bit TIFF tilbake i katalogen.
- **SKIMRE: Open in Skimre App…** — åpner bildet rett i Skimres Negativmodul (krever Skimre 0.4.0-rc.4 eller nyere).

**Tilgang:** Pluginen distribueres foreløpig som **privat beta**. Ta kontakt hvis du vil teste den.

**Installasjon:** pakk ut `SkimreNegative.lrplugin.zip` → Lightroom Classic → **File → Plug-in Manager… → Add** → velg mappen `SkimreNegative.lrplugin`.
