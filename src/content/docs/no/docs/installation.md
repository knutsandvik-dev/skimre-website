---
title: Installasjon
description: Last ned, verifiser og installer SKIMRE beta på Linux, Windows og macOS.
---

Betainstallasjonspakker bygges automatisk i GitHub Actions og publiseres på [nedlastingssiden](/no/download/) og [GitHub Releases](https://github.com/knutsandvik-dev/kornrom/releases).

## Linux

Tre pakkeformater tilbys for `x86_64`:

### Debian / Ubuntu (`.deb`)
```bash
sudo dpkg -i Skimre_*_amd64.deb
sudo apt-get install -f   # kun hvis systemet melder manglende avhengigheter
```

### Fedora / RHEL (`.rpm`)
```bash
sudo dnf install ./Skimre-*.x86_64.rpm
```

### Portabel AppImage (`.AppImage`)
```bash
chmod +x Skimre_*_amd64.AppImage
./Skimre_*_amd64.AppImage
```

## Windows (`x64`)

1. Last ned `Skimre_*_x64-setup.exe`.
2. Fordi betabyggene foreløpig er **usignerte**, kan Windows SmartScreen vise en advarsel.
3. Verifiser filen mot `SHA256SUMS.txt` først, og velg deretter **Mer info → Kjør likevel**.

## macOS (Apple Silicon og Intel)

1. Last ned `aarch64.dmg` (Apple Silicon M-serien) eller `x64.dmg` (Intel).
2. Dra **Skimre** over i **Programmer**.
3. Fordi betabyggene ennå ikke er Apple-notariserte, vil macOS Gatekeeper vise en advarsel første gang du åpner appen — følg trinnene under etter at du har verifisert `SHA256SUMS.txt`.

## macOS Gatekeeper

Dagens SKIMRE-betabygg er ad-hoc-signerte og **ikke notariserte av Apple** ennå. Etter at du har verifisert sjekksummen for `.dmg`-filen mot `SHA256SUMS.txt`, bruker du fremgangsmåten for din macOS-versjon:

### macOS 15 (Sequoia) og nyere

Fra macOS Sequoia fungerer ikke lenger høyreklikk → **Åpne** alene for unotariserte apper. Gjør i stedet dette:

1. Prøv å åpne **Skimre** én gang fra **Programmer**, og klikk **Ferdig** på advarselen.
2. Åpne **Systeminnstillinger → Personvern og sikkerhet**.
3. Bla ned til **Sikkerhet** og klikk **Åpne likevel** ved meldingen om **Skimre**.
4. Bekreft med passord eller Touch ID, og klikk **Åpne likevel** på nytt.

### macOS 11–14 (inkludert eldre Intel-Mac-er)

1. Åpne **Programmer** i Finder.
2. Høyreklikk (eller hold **Ctrl** og klikk) på **Skimre** og velg **Åpne**.
3. Klikk **Åpne** i bekreftelsesdialogen.

### Alternativ via Terminal (alle macOS-versjoner)

Etter at du har dratt **Skimre** inn i **Programmer** og verifisert sjekksummen, kan du fjerne karanteneflagget direkte:

```bash
xattr -dr com.apple.quarantine /Applications/Skimre.app
```

> **Merk:** På macOS kan du verifisere sjekksummer med det innebygde `shasum`-verktøyet:
> `shasum -a 256 -c SHA256SUMS.txt --ignore-missing`

## Verifisere sjekksummer

Hver komplett utgivelse inkluderer `SHA256SUMS.txt`:

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
```
