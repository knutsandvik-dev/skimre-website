---
title: Installation
description: Download, verify, and install SKIMRE beta builds on Linux, Windows, and macOS.
---

Beta installers are built automatically in GitHub Actions and published on the [Download Center](/download/) and [GitHub Releases](https://github.com/knutsandvik-dev/kornrom/releases).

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
2. Drag **Skimre** into **Applications**.
3. Because beta builds are not yet notarized by Apple, macOS Gatekeeper will warn on the first launch — follow the steps below after verifying `SHA256SUMS.txt`.

## macOS Gatekeeper

Current SKIMRE beta builds are ad-hoc signed and **not notarized by Apple** yet. Depending on your macOS version, use one of the methods below after verifying the `.dmg` checksum against `SHA256SUMS.txt`.

### macOS 15 (Sequoia) and newer

macOS Sequoia no longer lets you bypass Gatekeeper with right-click → **Open**. Instead:

1. Try to open **Skimre** once from **Applications** and click **Done** on the warning dialog.
2. Open **System Settings → Privacy & Security**.
3. Scroll down to the **Security** section and click **Open Anyway** next to the message about **Skimre**.
4. Confirm with your password or Touch ID and click **Open Anyway** again.

### macOS 11–14 (including older Intel Macs)

1. Open **Applications** in Finder.
2. Right-click (or **Control**-click) **Skimre** and choose **Open**.
3. Click **Open** in the confirmation dialog.

### Terminal alternative (all macOS versions)

After dragging **Skimre** to **Applications** and verifying its checksum, you can remove the quarantine attribute directly:

```bash
xattr -dr com.apple.quarantine /Applications/Skimre.app
```

> **Note:** On macOS, you can verify checksums with the built-in `shasum` tool:
> `shasum -a 256 -c SHA256SUMS.txt --ignore-missing`

## Verifying Checksums

Every complete release includes `SHA256SUMS.txt`:

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
```
