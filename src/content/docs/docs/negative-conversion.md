---
title: Negative Conversion
description: Complete 6-step guide to converting color negatives, B&W film, and E-6 slides in SKIMRE.
---

Open any scanned negative in the **Negative** tab to launch the guided 6-step conversion workspace.

![SKIMRE Negative Lab showing a raw 35mm CR2 color negative scan with sprocket holes and filmstrip](/images/screenshot-negative-raw.jpg)

![SKIMRE Negative Lab converting the same frame to a positive landscape using Physics v2](/images/screenshot-negative-lab.jpg)

## The 6-Step Workflow

1. **Sample Film Base:** Use **Sample film base** to click an unexposed orange border area (or clear leader). For RAW files, SKIMRE samples in **float32 linear light**.
2. **Rotate & Crop:** Straighten, rotate, mirror, and draw or confirm the crop frame around the actual image area — excluding black film rebate borders and sprocket holes. Toggle **Locked aspect / Free** when resizing manually to keep exact proportions (e.g. `3:2`).
3. **Choose Film Stock & Conversion Mode:** Pick one of five modes:
   - **Auto:** Clean linear RAW inversion using your measured film base and marked frame.
   - **Film Profile (`D-logE`):** Neutral conversion using **CC BY 4.0** characteristic curves from `OwlMightyCh/film-scan-calibration` (*UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Superia 400, Vision3 250D*). Creative film looks can be added separately in **Develop**.
   - **Calibrated:** Applies roll-calibrated curve adjustment (currently best tuned for Kodak UltraMax 400 camera scans) using the marked frame.
   - **Self-cal.:** Build reusable baseline settings from your own approved references. Click **+ Use as reference** directly from **Auto**, **Film Profile**, or **Calibrated** (using the exact active crop region), or load exported PNG/JPEG references with **+ Add files…**. Everything is analyzed and stored locally inside your catalog settings.
   - **Physics v2 (`float32`):** Hybrid physical density engine with per-stock spectral `3×3` dye unmixing matrices (Schema v2, CC BY 4.0), midtone-anchored contrast curve, true additive log-H EV, linear gamma before sRGB OETF, optional **flat-field** backlight correction, and **2-point neutral** spot calibration (dark + light gray). Backed by the unified Rust `f32` engine for 16-bit ICC-tagged batch TIFF export.
   - *Optional:* **Read film edge** extracts outer rebate strips locally to suggest stock names when `tesseract-ocr` is installed.
4. **Refine Light & Color:** Fine-tune exposure, gamma, or sample neutral grays with the eyedropper (double-click any slider or label to reset to default). Additional controls (**Auto balance**, **RGB midtones**, **Color picker**) sit in a collapsible dropdown so the main panel stays uncluttered.
5. **Advanced Color Options:** Adjust **Natural tone curve (%)** (`0%` = off), **Density channel balance (%)**, frame-only ROI analysis (recommended ON by default), optional reference-positive learning, or switch engine modes (`classic`, `natural`, `density`, `bw`, `slide`).
6. **Dust & Spot Healing:** Click dust specks to remove them non-destructively (use `[` and `]` to adjust brush size).

## Exporting Before & After Pairs

Open **More options ▾ → Export before/after (negative + positive)** (added in `v0.3.0-beta.110`) to save two pixel-aligned PNGs with the exact same rotation, straightening, and crop (`<name>-negativ.png` and `<name>-positiv.png`).

![Raw 35mm C-41 negative exported from SKIMRE Negative Lab (Akerselva, Oslo)](/images/demo-akerselva-negative.jpg)

![Converted positive exported from SKIMRE Negative Lab (Akerselva, Oslo)](/images/demo-akerselva-positive.jpg)

## Saving the Roll

- Use **Apply look to roll** to copy tone/color/film choices across every frame in the open film roll (with optional toggles for **Film base**, **Geometry**, and **Crop**, plus a live summary line showing what will be applied).
- Use **Save copy to library** for a fast, non-blocking single-frame copy (`-positiv.png`), or **Save entire roll as copies…** to batch-export 16-bit TIFF positives directly into your library — original RAW negatives always remain editable inside Negative Lab.

:::tip[Better Color Tip]
Always crop cleanly inside the image area and keep **Analyze marked frame only** enabled. Black borders and bright light-table edges can skew white/black point normalization.
:::
