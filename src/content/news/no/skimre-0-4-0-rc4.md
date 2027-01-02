---
title: "Skimre 0.4.0-rc.4: automatisk negativkonvertering, utskrift, Lysbord og Lightroom-redigeringer"
description: "Hva er nytt siden forrige beta (rc.2): negativer konverteres automatisk ved åpning, SELPHY-utskrift med QR-kode, Lysbord for fotobøker, DAM-verktøy og Lightroom-import med redigeringer. Pluss første beta av Lightroom-pluginen (0.1, utestet)."
pubDate: 2027-01-02
category: release
lang: no
---

**Skimre 0.4.0-rc.4** er ute som ny release candidate. Her er alt som er endret siden forrige publiserte beta (**0.4.0-rc.2**). rc.3 ble bare bygget internt.

## Negativ

- **Automatikk ved åpning:** negativer rettes opp, beskjæres og konverteres automatisk når du åpner dem. Du kan overstyre alt etterpå.
- **Vis hele negativet + utsnittsramme** for å kontrollere beskjæringen.
- **Viktigste filminnstillinger** (inkl. soneverktøyet) rett under filmvelgeren.
- Automatisk gjenkjenning av **farge, S/H og dias**.
- Bedre auto rett opp, isolering av enkeltbilde på filmstriper, vern mot mørk filmholder og fiks for cyan/blått stikk i høylys.
- Utsnittsformat beholdes ved manuell justering, og du kan trekke fra en prosent av kanten.
- Kopier innstillinger til hele rullen, **positiv filmstripe** og riktig oppdatert ferdigindikator.
- Lagre til biblioteket som **PNG, JPEG 95 % eller 16-bit TIFF**.
- Forklarende navn og hjelpetekster, og 24 innebygde testbilder med åpne lisenser.

## Utskrift

- **Skriv ut…** i Bibliotek og Rediger (`Ctrl+P`) med forhåndsvisning.
- Ferdige oppsett for **Canon SELPHY CP1500** med **kant-til-kant**.
- **QR-kode** som overlegg: egen URL, plassering, størrelse og «alltid øverst».

## Layout

- SELPHY-ark, maler med 1–4 bilder og kreative postkortoppsett.
- Layout-PDF bruker nå **redigerte bilder**.
- Nytt **Lysbord** for fotobøker med forside, rygg, bakside og oppslag, sidemaler, papir, myk/hard perm, sidenummer og eksport til Scribus. *Scribus-eksporten er ikke testet i Scribus ennå.*

## Bibliotek og DAM

Ny **DAM**-knapp med XMP/IPTC-synk, batch-omdøping, duplikatsøk, flere kataloger, overvåket mappe, frakoblet disk-synk, videofiler, webgalleri og fjerning av EXIF/GPS ved eksport.

## Lightroom

- `.lrcat`-importen tar nå med **redigeringene** (tone, farge, HSL, kurve, utsnitt, korn, vignett) og takler store kataloger med utilgjengelige filer. Se [Lightroom-dokumentasjonen](/no/docs/lightroom/).
- **Lightroom Classic-pluginen «SKIMRE Negative Lab» 0.1** er publisert som **privat beta**. Den er **utestet** — den har aldri kjørt i en ekte Lightroom-installasjon. Ta kontakt hvis du vil prøve den.

## Kjent

De nye funksjonene er dekket av automatiske tester, men ikke fullstendig håndtestet på alle plattformer. Windows- og macOS-byggene er ikke kodesignert. Last ned fra [nedlastingssiden](/no/download/).
