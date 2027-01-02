---
title: Fotobibliotek
description: Organisere mapper, importere, stjerner, smarte samlinger, utvelgelse, ansikter og kart.
---

SKIMRE indekserer bildemappene dine i en rask lokal **SQLite**-database uten å flytte eller kopiere originalfilene.

![SKIMRE Bibliotek med skannede 35 mm CR2-fargenegativer i mørkt rutenett](/images/screenshot-library.jpg)

## Grunnverktøy

- **Rotmapper og undermapper:** Legg til eksisterende mapper via **Innstillinger → Mapper** eller sidepanelet.
- **Stjerner, flagg og fargeetiketter:** Vurder bilder med 1–5 stjerner, plukk/avvis-flagg og fargekoder.
- **Nøkkelord og tags:** Legg til søkbare tags på ett eller flere bilder (inkl. forslag til **produsent og filmtype** for analoge ruller).
- **Samlinger og filmruller:** Samle bilder på tvers av mapper i egne samlinger eller filmruller med ISO, kamera, objektiv og fremkallingsnotater.
- **Virtuelle kopier:** Lag flere uavhengige redigeringer av samme bilde uten å bruke ekstra diskplass.

## Smarte samlinger og søk

Filtrer store arkiver lynraskt med søkeuttrykk:

```text
rating>=4 iso>3200
f<2.8 brennvidde:35
objektiv:50mm
```

Lagre hyppige søk som **Smarte album** som oppdaterer seg automatisk.

## Serier, duplikater og skarphet

- **Auto-stabling av serier:** Grupperer bilder tatt innen 2 sekunder.
- **Duplikatsøk:** Bruker perseptuell `dHash` i SQLite for å finne like bilder.
- **Skarphetsscore og fokus-peaking:** Viser Laplacian-skarphetspoeng og valgfri fokus-peaking (`F`) i Gjennomgang.

## Import fra minnekort eller Lightroom

- **Trygg bildeimport:** Kopiering med duplikatmerking, datomapper, kobling til filmrull og filmtype-tags.
- **Lightroom-import:** Leser `.lrcat`-kataloger og `.xmp`-sidecars **skrivebeskyttet** uten å røre originalene.

![SKIMREs innstillinger for Lightroom-import av presets, .xmp-sidecars og .lrcat-katalog](/images/screenshot-lightroom.jpg)

## Lightroom-katalog med redigeringer

Fra 0.4.0-rc.4 importerer `.lrcat` også **Develop-redigeringer** (tone, farge, HSL, kurve, utsnitt, korn, vignett) — du trenger ikke XMP-filer. Importen er robust for store kataloger og hopper over utilgjengelige filer. Se [Lightroom](/no/docs/lightroom/) for detaljer.

## DAM-verktøy

Knappen **DAM** i bibliotekets verktøylinje samler verktøy for arkivering:

- **XMP/IPTC-synk** og metadata (tittel, bildetekst, opphavsrett m.m.)
- **Batch-omdøping** med mønstre
- **Duplikatsøk** på tvers av mapper
- **Flere kataloger** og **katalogeksport**
- **Overvåket mappe** (hot folder) som importerer nye filer automatisk
- **Frakoblet disk-synk** og visning av **videofiler**
- **Statisk webgalleri** (HTML som kan legges på hvilken som helst webserver)
- **Fjerning av EXIF/GPS** ved eksport

## Lokale ansikter og kart

- **Ansikter:** Valgfri lokal YuNet + SFace ONNX-deteksjon, oppretting og klynging — null skytjenester.
- **Kart:** Redigerbar kartvisning med OpenStreetMap og GPX-støtte.

![SKIMRE Kartvisning med GPS-klynger over Oslofjorden og Håøya](/images/screenshot-map.jpg)
