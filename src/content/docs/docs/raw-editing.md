---
title: RAW Editing
description: Non-destructive WebGL2 developing, Lensfun corrections, noise reduction, LUTs, and local masks.
---

SKIMRE's **Develop** module uses **LibRaw** decoding and **WebGL2** rendering for responsive, non-destructive RAW editing.

![SKIMRE Develop workspace editing a Fujifilm RAF file with CineStill 800T LUT, halation, vignette, and film grain](/images/screenshot-develop.jpg)

## Core Adjustments

- **Light & Tone:** Exposure, highlights, shadows, whites, blacks, contrast, and Auto-Tone (`Ctrl+Z` to undo).
- **Color & White Balance:** Temperature, tint, eyedropper picker, vibrance, saturation, and RGB tone curves.
- **Lens Correction & Denoising:** Automatic distortion/chromatic aberration/vignetting profiles powered by **Lensfun**, plus luminance/color noise reduction.
- **Presets & LUTs:** Categorized browser (*Favorites · Color Film · Cinema · Black & White · Custom*) with `.cube` LUT import support.

## Local Adjustments & Optional AI Masks

- **Gradient, Radial & Brush Masks:** Paint or shape localized exposure, color, and sharpness edits, including built-in brush presets (skin, eyes, dodge/burn, etc.).
- **Spot Healing:** Remove dust, sensors spots, or minor blemishes non-destructively.
- **Subject / Background / Sky Masks (optional):** Uses small, SHA-256-verified local ONNX segmentation models (`u2netp` 4.4 MB, or optional HD `Silueta` 43 MB). Memory and disk caches are bounded automatically and can be cleared in **Settings → Backup & data**.

## Copy & Paste Settings

Press **`Ctrl+Shift+C`** on a developed image to copy selected adjustment groups, then **`Ctrl+Shift+V`** to paste across multiple selected images.
