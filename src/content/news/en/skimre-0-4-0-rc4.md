---
title: "Skimre 0.4.0-rc.4: automatic negative conversion, printing, light table and Lightroom edits"
description: "What's new since the previous beta (rc.2): negatives convert automatically on open, SELPHY printing with QR codes, a light table for photo books, DAM tools and Lightroom import with edits. Plus the first beta of the Lightroom plugin (0.1, untested)."
pubDate: 2027-01-02
category: release
lang: en
---

**Skimre 0.4.0-rc.4** is out as a new release candidate. Here is everything that changed since the previous published beta (**0.4.0-rc.2**). rc.3 was an internal build only.

## Negative

- **Automation on open:** negatives are straightened, cropped and converted automatically when opened. Everything can be overridden.
- **Show full negative + crop frame** to check the crop.
- **Key film settings** (including the zone tool) right below the film picker.
- Automatic detection of **colour, B&W and slide** film.
- Better auto straighten, single-frame isolation on strips, dark-holder guard and a fix for cyan/blue highlight casts.
- Crop aspect is kept during manual adjustment; optional percentage edge inset.
- Copy settings to the whole roll, **positive filmstrip** and an accurate progress indicator.
- Save to the library as **PNG, JPEG 95 % or 16-bit TIFF**.
- Clearer names and tooltips, plus 24 built-in openly licensed test images.

## Printing

- **Print…** in Library and Develop (`Ctrl+P`) with preview.
- **Canon SELPHY CP1500** presets with **borderless** printing.
- **QR-code overlay:** custom URL, position, size and "always on top".

## Layout

- SELPHY sheets, 1–4-photo templates and creative postcard layouts.
- Layout PDF now uses **edited images**.
- New **Light table** book planner with covers, spine, spreads, page templates, paper, soft/hard cover, page numbers and Scribus export. *The Scribus export is not yet tested in Scribus.*

## Library & DAM

New **DAM** button: XMP/IPTC sync, batch rename, duplicate finder, multiple catalogs, hot folder, offline sync, videos, web gallery and EXIF/GPS stripping on export.

## Lightroom

- `.lrcat` import now brings in **Develop edits** (tone, colour, HSL, curve, crop, grain, vignette) and handles large catalogs with unavailable files. See the [Lightroom docs](/docs/lightroom/).
- The **Lightroom Classic plugin "SKIMRE Negative Lab" 0.1** is published as a **private beta**. It is **untested** — it has never run in a real Lightroom installation. Get in touch if you want to try it.

## Known

New features are covered by automated tests but not fully hand-tested on every platform. Windows and macOS builds are not code-signed. Get it from the [download page](/download/).
