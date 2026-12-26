---
title: Installation
description: Download, verify, and install SKIMRE beta builds on Linux, Windows, and macOS.
---

Beta installers are built automatically in GitHub Actions and published on the [Download Center](/skimre-website/download/) and [GitHub Releases](https://github.com/knutsandvik-dev/kornrom/releases).

## Linux

Three package formats are provided for `x86_64`:

### Debian / Ubuntu (`.deb`)
```bash
sudo dpkg -i Skimre_*_amd64.deb
sudo apt-get install -f   # only if missing dependencies are reported
```

### Fedora / RHEL (`.rpm`)
```bash
sudo dnf install ./Skimre-*.x86_64.rpm
```

### Portable AppImage (`.AppImage`)
```bash
chmod +x Skimre_*_amd64.AppImage
./Skimre_*_amd64.AppImage
```

## Windows (`x64`)

1. Download `Skimre_*_x64-setup.exe`.
2. Because beta installers are currently **unsigned**, Windows SmartScreen may show a warning.
3. Verify the file checksum against `SHA256SUMS.txt` first, then select **More info → Run anyway** if you trust the download source.

## macOS (Apple Silicon & Intel)

1. Download `aarch64.dmg` (Apple Silicon M-series) or `x64.dmg` (Intel).
2. Drag **SKIMRE** into **Applications**.
3. Because beta builds are not yet notarized, macOS Gatekeeper may block the first launch. After verifying `SHA256SUMS.txt`, right-click the app in Finder and choose **Open** (or allow it under **System Settings → Privacy & Security**).

## Verifying Checksums

Every complete release includes `SHA256SUMS.txt`:

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
```
