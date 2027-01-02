---
title: Lightroom
description: Move from Lightroom Classic with catalog and edits, plus the SKIMRE Negative Lab plugin beta (0.1, untested).
---

Skimre reads Lightroom data **read-only** — your catalog and originals are never modified.

## Import a Lightroom Catalog (`.lrcat`)

1. Add the same photo folders Lightroom uses (**+ Add photo folder…**).
2. Open **Settings (`Ctrl+,`) → Lightroom** → **Choose .lrcat…** → **Import from .lrcat**.
3. Skimre makes a temporary copy and imports flags, ratings, colour labels, keywords, collections and — with **Edits** checked — Develop edits.

**Imported:** exposure, contrast, highlights/shadows, whites/blacks, vibrance/saturation, HSL, tone curve, crop and rotation, grain, vignette, sharpening and noise reduction.
**Not imported:** local masks, healing/cloning, camera and lens profiles. Kelvin white balance is approximated.

**Keep existing** prevents photos you already edited in Skimre from being overwritten.

### Large catalogs

The import commits in batches of 500 with progress. Roots that don't respond (e.g. offline drives) are probed for at most 3 seconds and skipped. No XMP files are needed.

## XMP Sidecars & Presets

You can still import `.xmp` sidecars and `.xmp`/`.lrtemplate` presets.

## Lightroom Classic Plugin: SKIMRE Negative Lab (beta 0.1)

:::caution[Version 0.1 — beta, UNTESTED]
The plugin has **not been tested in Adobe Lightroom Classic**. The negative engine has automated tests, but the Lightroom integration itself has never run in a real Lightroom installation. Use a test catalog and back up first.
:::

Two menu items under **File → Plug-in Extras**:

- **SKIMRE: Convert in Plugin (Fysikk v2)…** — converts negatives inside Lightroom with Skimre's Physics v2 engine and film profiles, and imports a 16-bit TIFF back into the catalog.
- **SKIMRE: Open in Skimre App…** — opens the photo directly in Skimre's Negative module (requires Skimre 0.4.0-rc.4 or newer).

**Access:** the plugin is currently a **private beta**. Get in touch if you want to test it.

**Install:** unzip `SkimreNegative.lrplugin.zip` → Lightroom Classic → **File → Plug-in Manager… → Add** → select the `SkimreNegative.lrplugin` folder.
