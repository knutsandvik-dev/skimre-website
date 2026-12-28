---
title: Getting Started
description: First launch, setup wizard, workspaces, and core keyboard shortcuts in SKIMRE.
---

SKIMRE is a **local-first, non-destructive** desktop photography application uniting digital RAW developing, photo cataloging, analog film negative conversion, and print layout.

:::note[Active Beta]
SKIMRE is currently in public beta under **MPL-2.0**. Original photographs are never modified, and all processing runs locally on your machine.
:::

## Core Principles

1. **Non-destructive by design:** Your original RAW, JPEG, and scanned negative files stay untouched on disk. Adjustments are saved inside the local SQLite catalog and optional sidecar files.
2. **Local-first & private:** No cloud account, no forced telemetry, and zero uploads. Optional anonymous usage pings are strictly opt-in and **OFF by default**.
3. **One calm workspace:** Switch between **Library**, **Develop**, **Negative Lab**, and **Layout / Print** without exporting intermediate files between apps.

## First Launch Setup Wizard

![SKIMRE welcome screen introducing the local darkroom workflow](/images/screenshot-welcome.jpg)

When you open SKIMRE for the first time, a short setup wizard helps you choose:

- **Interface language:** English, Norwegian Bokmål (`nb`), or Northern Sami (`se`).
- **Library root folder(s):** Select one or more folders containing your photos. SKIMRE indexes them without moving or renaming files.
- **Workspace preferences:** Adjust theme, default import destination, and optional anonymous stats preference (OFF by default).

You can change any setting later via **Settings (`Ctrl+,`)**.

## Essential Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+,` | Open Settings |
| `Ctrl+E` | Export selected photos |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / Redo |
| `Ctrl+Shift+C` / `Ctrl+Shift+V` | Copy / Paste develop settings |
| `Ctrl+Alt+J` / `Ctrl+Alt+L` | Rotate 90° CCW / CW |
| `Ctrl+Shift+H` | Flip horizontally |
| `Ctrl+A` | Select all visible photos |

## Where Data Is Stored

On Linux, SKIMRE stores its catalog database and cache in standard user directories:

- **Catalog:** `~/.local/share/no.kornrom.app/katalog.sqlite`
- **Cache (previews, thumbnails, AI masks):** `~/.cache/no.kornrom.app/`
- **Automatic backups:** Configurable inside **Settings → Backup & data**.

Always keep an independent backup of your original photos and catalog folder during beta testing.
