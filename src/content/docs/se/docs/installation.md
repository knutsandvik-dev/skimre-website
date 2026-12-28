---
title: Sajáiduhttin
description: Movt sajáiduhttit SKIMRE Linux, Windows ja macOS vuogádagain.
---

Beta-páhkat almmuhuvvojit automáhtalaččat **GitHub Releases** bokte ovttas `SHA256SUMS.txt`-dárkkistussummáiguin.

- **Linux:** Vállje `.deb` (Debian/Ubuntu), `.rpm` (Fedora/RHEL) dahje guoddehahtti `.AppImage`.
- **Windows:** Geavat 64-bit NSIS-sajáiduhttinpáhka (`.exe`). Dál vuolláičállakeahtes beta — SmartScreen sáhttá várrehit.
- **macOS:** Vállje Apple Silicon (`aarch64.dmg`) dahje Intel (`x64.dmg`). Vuolláičállakeahtes beta — geahča čuovvovaš oasi macOS Gatekeeper birra.

## macOS Gatekeeper

Dálá SKIMRE beta-byggát eai leat vel **Apple-notariserejuvvon**, nu ahte macOS Gatekeeper sáhttá eastadit vuosttaš álggaheami. Dárkkis vuosttažettiin `.dmg`-fiilla `SHA256SUMS.txt`-dárkkistussummáin (`shasum -a 256 -c SHA256SUMS.txt --ignore-missing`), ja čuovo de iežat macOS-veršuvnna rávvagiid:

### macOS 15 (Sequoia) ja ođđaset

1. Geahččal rahpat **Skimre** oktii **Prográmmat** (Applications) -máhpas, ja deaddil **Ferdig / Done**.
2. Raba **Vuogádatásahusat → Priváhtavuohta ja dorvvolašvuohta** (System Settings → Privacy & Security).
3. Mana **Dorvvolašvuohta** (Security) -oasái ja coahkkal **Raba goitge** (Open Anyway) **Skimre** buohta.
4. Nanne beassansániin dahje Touch ID:in.

### macOS 11–14 (maiddái boarrásut Intel-Mac:t)

1. Raba **Prográmmat** (Applications) Finder:s.
2. Olgešcoahkkal (dahje **Ctrl**-coahkkal) **Skimre** ja vállje **Raba** (Open).
3. Coahkkal **Raba** (Open) nannehanlásežis.

### Terminal-molssaeaktu

Go leat sirdán **Skimre** **Applications**-máhppii ja dárkkistan fiilla, sáhtát sihkkut karantena-mearkka njuolga:

```bash
xattr -dr com.apple.quarantine /Applications/Skimre.app
```
