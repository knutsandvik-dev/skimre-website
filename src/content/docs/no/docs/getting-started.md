---
title: Kom i gang
description: Første oppstart, oppsettveiviser, arbeidsflater og viktige hurtigtaster i SKIMRE.
---

SKIMRE er en **lokal og ikke-destruktiv** fotoapplikasjon som forener digital RAW-redigering, bildekatalogisering, analog negativkonvertering og trykkeklar PDF-layout.

:::note[Aktiv beta]
SKIMRE er i offentlig beta under **MPL-2.0**. Originalbildene dine røres aldri, og all bildebehandling kjører lokalt på egen maskin.
:::

## Grunnprinsipper

1. **Ikke-destruktivt:** Originale RAW-, JPEG- og skannede negativfiler forblir urørte på disk. Redigeringer lagres i den lokale SQLite-katalogen og i sidecar-filer.
2. **Lokalt og privat:** Ingen skykonto, ingen tvungen sporing og ingen bildeopplasting. Valgfri anonym bruksstatistikk er strengt opt-in og **AV som standard**.
3. **Én rolig arbeidsflate:** Bytt mellom **Bibliotek**, **Rediger**, **Negativ** og **Layout / Trykk** uten å eksportere mellomfiler mellom ulike programmer.

## Veiviser ved første oppstart

![SKIMREs velkomstskjerm som introduserer det lokale mørkerommet](/images/screenshot-welcome.jpg)

Første gang du åpner SKIMRE kan du raskt stille inn:

- **Språk:** Norsk bokmål, engelsk eller nordsamisk.
- **Bibliotekets rotmapper:** Velg én eller flere mapper der bildene dine ligger. SKIMRE indekserer uten å flytte eller endre filene.
- **Grunninnstillinger:** Standard importmappe, arbeidsmodus og valgfritt samtykke for anonym bruksstatistikk (AV som standard).

Alle valg kan endres senere via **Innstillinger (`Ctrl+,`)**.

## Viktige hurtigtaster

| Hurtigtast | Handling |
|---|---|
| `Ctrl+,` | Åpne Innstillinger |
| `Ctrl+E` | Eksporter valgte bilder |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Angre / Gjør om |
| `Ctrl+Shift+C` / `Ctrl+Shift+V` | Kopier / Lim inn redigeringsinnstillinger |
| `Ctrl+Alt+J` / `Ctrl+Alt+L` | Roter 90° mot / med klokka |
| `Ctrl+Shift+H` | Speilvend vannrett |
| `Ctrl+A` | Velg alle synlige bilder |

## Hvor data lagres

På Linux lagres katalog og cache i standard brukermapper:

- **Katalog:** `~/.local/share/no.kornrom.app/katalog.sqlite`
- **Cache (forhåndsvisninger, miniatyrer, AI-masker):** `~/.cache/no.kornrom.app/`
- **Automatiske sikkerhetskopier:** Kan justeres i **Innstillinger → Sikkerhetskopi og data**.

Ta alltid uavhengig sikkerhetskopi av originalbilder og katalog under betatesting.
