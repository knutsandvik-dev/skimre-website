---
title: Photo Library
description: Organizing folders, importing, ratings, smart collections, culling, faces, and maps.
---

SKIMRE indexes your existing photo folders into a fast local **SQLite** database without moving or duplicating files.

![SKIMRE Library displaying scanned 35mm CR2 color negatives in a dark grid](/images/screenshot-library.jpg)

## Core Organization Tools

- **Root Folders & Subfolders:** Add any existing directory via **Settings → Folders** or the sidebar.
- **Ratings, Flags & Labels:** Mark keepers with 1–5 stars, pick/reject flags, and color labels.
- **Keywords & Tags:** Add searchable tags across single or multiple images (including **manufacturer & film stock suggestions** for analog rolls).
- **Collections & Film Rolls:** Group photos across folders into custom collections or analog film rolls with ISO, camera, lens, and development notes.
- **Virtual Copies:** Create multiple independent edits of the same photo with zero extra disk usage.

## Smart Collections & Query Syntax

Filter your archive quickly using structured search terms:

```text
rating>=4 iso>3200
f<2.8 brennvidde:35
objektiv:50mm
```

Save frequently used searches as **Smart Albums** that update automatically as new photos are imported.

## Series, Duplicates & Sharpness Culling

- **Burst Stacking:** Groups frames captured within 2 seconds.
- **Duplicate Detection:** Uses perceptual `dHash` stored in SQLite to surface exact or near-identical shots.
- **Sharpness & Focus Peaking:** Displays Laplacian sharpness scores and toggles optional focus peaking (`F`) inside Review mode.

## Importing from Disk or Lightroom

- **Safe Photo Import:** Copy from memory cards or folders with duplicate badges, optional subfolder templates, film roll linking, and film stock tag suggestions.
- **Lightroom Import:** Read `.lrcat` catalogs and `.xmp` sidecars **read-only** without touching original files.

![SKIMRE Lightroom migration settings for .lrtemplate presets, .xmp sidecars, and .lrcat catalogs](/images/screenshot-lightroom.jpg)

## Local Faces & Map Views

- **Faces:** Optional local YuNet + SFace ONNX face detection, landmark alignment, and clustering — zero cloud services.
- **Map:** Editable geolocation view using OpenStreetMap tiles (GPX import supported).

![SKIMRE Map view showing clustered GPS photo locations over the Oslo fjord](/images/screenshot-map.jpg)
