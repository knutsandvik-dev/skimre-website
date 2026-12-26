---
title: Installasjon
description: Last ned, verifiser og installer SKIMRE beta på Linux, Windows og macOS.
---

Betainstallasjonspakker bygges automatisk i GitHub Actions og publiseres på [nedlastingssiden](/skimre-website/no/download/) og [GitHub Releases](https://github.com/knutsandvik-dev/kornrom/releases).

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
2. Dra **SKIMRE** over i **Programmer**.
3. Fordi betabyggene ennå ikke er notariserte, kan Gatekeeper stoppe første oppstart. Høyreklikk appen og velg **Åpne** (eller tillat under **Systeminnstillinger → Personvern og sikkerhet**).

## Verifisere sjekksummer

Hver komplett utgivelse inkluderer `SHA256SUMS.txt`:

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
```
