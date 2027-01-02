---
title: Negativkonvertering
description: Komplett guide til SKIMRE Negativ — fra rask 1-klikks filmrullkonvertering til grundig forklaring av alle avanserte kalibreringsvalg.
---

Åpne et skannet negativ under **Negativ**-fanen for å starte den veiledede 6-stegs arbeidsflyten. For vanlige fargenegativer trenger du sjelden å røre de avanserte valgene — standardvalget (**Fysikk v2**) gir svært gode farger og naturlige toner rett ut av boksen.

![SKIMRE Negativ med ubehandlet 35 mm CR2-negativ, perforering og filmstripe på 36 bilder](/images/screenshot-negative-raw.jpg)

![SKIMRE Negativ med samme bilde konvertert til positivt landskap med Fysikk v2](/images/screenshot-negative-lab.jpg)

---

## De 6 stegene fra råskann til ferdig bilde

1. **Filmbase:** Trykk **Mål filmbase** og klikk på den ueksponerte oransje filmkanten (eller den klare kanten på sorthvitt/klar-base film). For RAW-filer måler SKIMRE filmbasen direkte i lineært lys før fargejustering, og tilpasser seg automatisk enten negativet har oransje C-41-maske, svak tone eller klar filmbase.
2. **Utsnitt og oppretting:** Bruk **Auto rett opp**, roter eller speilvend, og trekk utsnittet rent inn i bildeflaten (uten svart filmkant eller perforering). Velg **Fri** eller **Låst forhold** (f.eks. `3:2`, `XPan`, `4×5`, `8×10`).
3. **Velg filmtype og konverteringsmodus:** SKIMRE gjenkjenner automatisk om skannet er *Fargenegativ*, *Svart/hvitt* eller *Lysbilde (dias)* og forhåndsvelger riktig modus (kan alltid overstyres øverst i panelet). Velg deretter konvertering:
   - **Fysikk v2 *(anbefalt standard)*:** Gjengir naturlige farger, hudtoner og myke høylys automatisk uten fargekast. Kombinerer filmspesifikk fargeprofil med fysisk lys- og tetthetsmodell.
   - **Filmprofil:** Nøytral konvertering basert på målte filmdata (**CC BY 4.0** fra `OwlMightyCh/film-scan-calibration` for *UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Superia 400, Vision3 250D*). Kreativ filmlook kan legges til separat i **Rediger**.
   - **Rullkalibrert:** Bruker rullreferansen (**+ Bruk som referanse**) for jevn fargebalanse på tvers av en hel filmrull.
   - **Egenkalib.:** Samle dine egne ferdige referansebilder (fra f.eks. *Fysikk v2*, *Auto* eller eksporterte PNG/JPEG-filer) og la SKIMRE beregne felles standardinnstillinger basert på din smak.
   - **Auto:** Enkel og rask invertering rett fra målt filmbase og markert filmrute, uten filmprofil.
   - *Valgfritt:* **Les filmkant** prøver å lese kanten lokalt med OCR hvis `tesseract-ocr` er installert på maskinen.
4. **Lys og farge:** Juster **Eksponering (EV)**, **Kontrast / mellomtoner (Gamma)**, eller bruk gråpipetten på et nøytralt punkt i bildet (dobbeltklikk på enhver glider/etikett for å nullstille). Under **Flere fargevalg** finner du **Automatisk fargebalanse**, **RGB-mellomtoner** og manuell **Fargepipette**.
5. **Avansert *(valgfritt)*:** Her ligger spesialverktøyene for krevende lyskilder, blandet belysning, fargekart og eldre/spesielle filmer — forklart i detalj under.
6. **Støv og flekkfjerning:** Klikk på støv eller riper for å fjerne dem ikke-destruktivt (`[` og `]` endrer penselstørrelsen).

---

## Automatikk når negativet åpnes (nytt i 0.4.0-rc.4)

- **Auto rett opp, beskjær og konverter:** Når du åpner et negativ, finner Skimre filmruten, retter den opp, beskjærer bort filmholder/perforering og konverterer til positiv — uten at du trenger å trykke noe. Alt kan overstyres etterpå, og automatikken kan slås av.
- **Farge, S/H eller dias gjenkjennes automatisk** og riktig modus forhåndsvelges.
- **Vis hele negativet + utsnittsramme:** Viser hele skannet med beskjæringsrammen oppå, slik at du raskt ser om utsnittet ble riktig før du går videre.
- **Viktigste filminnstillinger under filmvelgeren:** De mest brukte justeringene for valgt filmlook (Fysikk v2 og klassisk, inkludert soneverktøyet) ligger rett under listen med filmer.
- **Behold utsnittsformat:** Når du justerer et valgt utsnitt (f.eks. 3:2) manuelt, beholdes formatet. Du kan også angi hvor mange prosent av ytterkanten som skal trekkes fra.

## Arbeide med hel filmrull

Nederst i Negativ-vinduet ligger **filmrullstripen**:

- **Se fremdrift og positiver:** Velg mellom **Negativ** og **Positiv** øverst på stripen. I *Positiv*-modus ser du miniatyrene ferdig konvertert og rettet opp, mens ruter som ikke er konvertert ennå vises dempet med `○`-merke. Telleren viser til enhver tid **`X / N konvertert`**.
- **Kopier innstillinger til hele rullen:** Klikk **Kopier til alle (N)** på stripen (eller i Steg 3) for å kopiere valgt filmtype, eksponering og fargeinnstillinger til alle andre ruter i rullen. Du velger selv om **Filmbase**, **Geometri** og **Utsnitt** skal tas med.
- **Lagre alle konverterte i biblioteket:** Klikk **Lagre alle i bibliotek** (eller **Lagre konverterte i biblioteket (N)** i Steg 3) for å lagre ferdige positive **PNG-kopier** rett inn i bildebiblioteket. Lagringen går i bakgrunnen med fremdriftsindikator nederst til høyre, uten å røre originalnegativene.
- **Avansert 16-bit TIFF-eksport…:** Ligger under *Flere valg* i Steg 3 dersom du vil eksportere 16-bit TIFF-kopier til tung ekstern etterbehandling.
- **Eksporter før/etter (negativ + positiv):** Ligger under **Flere valg ▾** og lagrer to pikseljusterte PNG-bilder (`-negativ.png` og `-positiv.png`) med helt lik rotasjon og beskjæring.

![Rått 35 mm C-41-negativ eksportert fra SKIMREs negativmodul (Akerselva, Oslo)](/images/demo-akerselva-negative.jpg)

![Ferdig konvertert positiv eksportert fra SKIMREs negativmodul (Akerselva, Oslo)](/images/demo-akerselva-positive.jpg)

---

## Alle avanserte valg forklart

Du kan trygt la disse stå på standardverdier til vanlig. Bruk dem først når du skanner med et ujevnt lyspanel, ønsker identisk farge mellom ruter, eller har motiver som lurer automatikken.

### 1. Rutenett farge/lys (`5×4` / `8×6` + `Vis soner`)

- **Hva det gjør:** Deler bildet inn i **20 (`5×4`)** eller **48 (`8×6`)** ruter og analyserer hver rute for seg før fargene balanseres. Hver rute klassifiseres som **himmel (`SKY`)**, **dyp skygge (`D`)** eller **nøytral/motiv (`N`)**.
- **Når du bør bruke det:** Ved motlys, mye blå himmel, snø eller scener der én sterk farge dominerer bildet og ellers ville gitt motsatt fargestikk på hud og bakgrunn.
- **Tips:** Klikk **Vis soner** for å se akkurat hvilke ruter SKIMRE bruker til beregningen. Sett glideren til `0 %` hvis du vil slå soneanalyse helt av, eller øk mot `50–100 %` ved vanskelige motlys- eller landskapsbilder. Velg `8×6` når bildet har små lyse partier mellom mørke flater.

### 2. Auto fargestikk (`WB` / Shades of Gray)

- **Hva det gjør:** Fjerner globale fargestikk automatisk ved å balansere helhetsinntrykket av fargene i bildet (`0 %` = av, `100 %` = full styrke).
- **Når du bør bruke det:** Perfekt hvis hele filmen har fått et generelt varmt eller kjølig stikk fra lysbordet, LED-panelet eller fremkallingen.
- **Når du bør slå det av (`0 %`):** Ved solnedganger, neonlys, scenebelysning eller motiver der en sterk fargetone *skal* prege stemningen.

### 3. Mørk nøytral & Lys nøytral (2-punkts gråbalanse)

- **Hva det gjør:** Lar deg peke ut ett **mørkt nøytralgrått/svart punkt** (skygge) og ett **lyst nøytralgrått/hvitt punkt** (høylys) direkte i bildet.
- **Når du bør bruke det:** Hvis skyggene drar mot grønt/blått mens høylysene er nøytrale (eller omvendt — typisk kalt «crossover» på gammel eller varmeskadet film). En vanlig gråpipette retter bare mellomtonene; 2-punkts nøytral retter både skygge og høylys samtidig.
- **Slik bruker du det:** Klikk **Mørk nøytral** og velg en mørk asfalt, skygge eller svart detalj som skal være nøytral grå/svart. Klikk deretter **Lys nøytral** og velg en hvit sky, vegg eller lys nøytral flate. Trykk **Nullstill** for å fjerne punktene.

### 4. Kalibrer baklys (flattbilde)

- **Hva det gjør:** Korrigerer ujevn belysning og mørkere hjørner (vignettering) fra selve lysbordet og makroobjektivet ditt.
- **Når du bør bruke det:** Hvis du ser at bildekantene alltid blir litt mørkere eller mer blå/gule enn midten av negativet.
- **Slik bruker du det:**
  1. Ta **ett RAW-bilde av bare lyskilden** (uten film på holderen) med samme kameraavstand og blender.
  2. Åpne bildet i Negativmodulen og trykk **Kalibrer baklys**.
  3. Lyskildekalibreringen lagres og trekkes automatisk fra alle bildene på rullen (og kan fjernes når som helst med **Fjern baklyskalib.**).

### 5. Lås lys/kontrast (`Lås svart/hvittpunkt` for rull)

- **Hva det gjør:** Låser lysstyrke- og kontrastankrene fra ruten du står på, slik at alle andre bilder du åpner på rullen konverteres mot nøyaktig samme grunnnivå.
- **Når du bør bruke det:** Når du har tatt flere eksponeringer i samme lys (f.eks. et portrettsett i studio eller på gaten) og ikke vil at hvert bilde skal auto-normaliseres ulikt fordi én person har på hvit jakke og neste person har mørk frakk.
- **Når du bør låse opp:** Hvis rullen blander lyse dagslysbilder og mørke nattbilder bør du bruke **Lås opp rull**, så hvert bilde får individuell tilpasning.

### 6. ColorChecker (4 hjørner)

- **Hva det gjør:** Lager en målt kameraspesifikk fargematrise (`3×3`) for filmtypen din basert på et ekte fargekart (*X-Rite / Calibrite ColorChecker Classic*, 24 ruter), og måler fargeavvik før og etter i `ΔE2000`.
- **Slik bruker du det:** Fotografer et ColorChecker-kort som første rute på en testrull, åpne ruten i Negativmodulen, klikk **ColorChecker (4 hjørner)** og klikk de fire ytterhjørnene av fargekartet i rekkefølgen *øvre venstre → øvre høyre → nedre høyre → nedre venstre*.
- Matrisen lagres lokalt for den filmtypen og lyskilden, slik at neste rull med samme film får enda mer presise farger.

### 7. Fargebehandlingsmotor og finjusterings-glidere

Under **Fargebehandling** velger du hvordan pikslene dekodes:

| Valg | Hva det gjør i praksis | Når du bør bruke det |
| --- | --- | --- |
| **RAW lineær *(standard)*** | Konverterer direkte fra ukappede RAW-sensordata. Påkrevd for **Fysikk v2**, **Filmprofil** og **Rullkalibrert**. | Alltid for `.CR2`, `.NEF`, `.ARW`, `.RAF` og andre RAW-filer. |
| **Naturlig** | Mykere høylysbeskyttelse og roligere fargemetning enn gammel JPEG-konvertering. | For ferdige JPEG-, PNG- eller TIFF-skann når RAW ikke finnes. |
| **Klassisk** | Enkel histogram-basert negativinvertering. | For eldre prosjekter eller rask testing av 8-bits skann. |
| **Tetthet** | Simulerer filmlagets tetthetskurve oppå 8-bits/16-bits bilder. Gir ekstra kontroller: **Filmkurve-blanding (%)**, **Høylysbeskyttelse (%)** og **Demp grønt/cyan (%)**. | Når du vil dempe skarp digital kontrast på JPEG/TIFF-skann. |
| **Svart-hvitt** | Ren gråskalakonvertering med automatisk kompensasjon for kromogen C-41-maske (f.eks. BW400CN) og varm papir-/collodion-tone, samt utsnittbasert histogram. | For sorthvittnegativer, papirnegativer, collodion og S/H-konvertering. |
| **Dias / Positiv** | Hoppper over negativ-invertering, bevarer ekte fargemiljø og gir skånsom balanse mot falming og skannerslør, samt automatisk beskjæring av diarammer og striper. | For positiver, E-6 lysbilder (Kodak Ektachrome, Fujichrome Provia), Kodachrome eller allerede inverterte skann. |

---

## Filmstripe for både RAW og skannede bilder + 24 innebygde testbilder

- **Alle skann i filmstripen:** Nederst i Negativ-vinduet vises hele mappen eller rullen som filmstripe både for **RAW-filer** (`.CR2`, `.NEF`, `.ARW`, `.RAF`, `.DNG` m.fl.) og for skannede **JPEG-, TIFF-, PNG- og WebP-filer**.
- **24 innebygde testbilder:** Klikk **Testbilder (24)** på verktøylinjen eller under **Flere valg ▾** i Negativ-modulen for å øve på 6 negativer, 6 positiver/dias, 6 papirnegativer og 6 collodion-/glassplater med verifisert åpen lisens. Pakken kan også lastes ned som ZIP fra [nedlastingssiden](/no/download/#test-samples), og full fotograf-/lisensoversikt finner du i appen under **Hjelp → Om Skimre**.

Når **RAW lineær** brukes i **Auto**-modus finner du også to finjusteringsglidere under **Avansert**:
- **Myk kontrast og høylys (%):** Løfter mørke skygger forsiktig og ruller av sterke høylys så himmel ikke brenner ut (`0 %` = av).
- **Utjevn fargekanaler (%):** Jevner ut styrkeforholdet mellom rød, grønn og blå tetthet hvis en eldre eller kryssfremkalt film drar sterkt i én fargeretning (`0 %` = av).

### 8. Dekodingsvalg for RAW (Kamerahvitbalanse vs. RAW nøytral & sRGB vs. Rec.2020)

- **RAW-hvitbalanse:** Som standard leses RAW-filen med kameraets hvitbalanse (*sRGB-kam*). Hvis lysbordet ditt har kraftig fargeskjær eller kameraet gjettet feil hvitbalanse under skanningen, kan du bytte til **RAW nøytral** for ren sensordekoding før maskefjerning.
- **Utdata-fargerom (`sRGB` / `Rec.2020`):** `sRGB` anbefales for vanlig visning, bibliotekkopier og trygg forutsigbarhet. Velg `Rec.2020` bare hvis du har vid-gamut skjerm og eksporterer til et arbeidsrom med stort fargeomfang.

### 9. Analyser bare markert filmrute & Utelat toppkant

:::tip[Tips for best farger]
Beskjær alltid rent inn i selve bildeflaten i Steg 2 og la **Analyser bare markert filmrute** være **PÅ**. Hvis den er av, kan svart filmkant, perforering eller sterkt lys fra lysbordet rundt bildet lure automatikken til å gjøre bildet for mørkt, for lyst eller fullt av fargestikk.
:::
