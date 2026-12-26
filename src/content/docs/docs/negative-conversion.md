---
title: Negative Conversion
description: Complete 6-step guide to converting color negatives, B&W film, and E-6 slides in SKIMRE.
---

Open any scanned negative in the **Negative** tab to launch the guided 6-step conversion workspace.

## The 6-Step Workflow

1. **Sample Film Base:** Use **Sample film base** to click an unexposed orange border area (or clear leader). For RAW files, SKIMRE samples in **float32 linear light**.
2. **Rotate & Crop:** Straighten, rotate, mirror, and draw or confirm the crop frame around the actual image area — excluding black film rebate borders and sprocket holes.
3. **Choose Film Stock & Conversion Mode:** Pick one of three modes:
   - **Auto:** Clean linear RAW inversion using your measured film base and marked frame.
   - **Film Profile (`D-logE`):** Experimental neutral conversion using **CC BY 4.0** characteristic curves from `OwlMightyCh/film-scan-calibration` (*UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Superia 400, Vision3 250D*). Creative film looks can be added separately in **Develop**.
   - **Calibrated:** Applies roll-calibrated curve adjustment (currently best tuned for Kodak UltraMax 400 camera scans) using the marked frame.
   - *Optional:* **Read film edge (experimental)** extracts outer rebate strips locally to suggest stock names when `tesseract-ocr` is installed.
4. **Refine Light & Color:** Fine-tune exposure, gamma, RGB midtones, or sample neutral grays with the eyedropper.
5. **Advanced Color Options:** Adjust **Natural tone curve (%)** (`0%` = off), **Density channel balance (%)**, frame-only ROI analysis (recommended ON), optional reference-positive learning, or switch engine modes (`classic`, `natural`, `density`, `bw`, `slide`).
6. **Dust & Spot Healing:** Click dust specks to remove them non-destructively (use `[` and `]` to adjust brush size).

## Saving the Roll

- Use **Apply look to roll** to copy tone/color choices across every frame in the open film roll while preserving each frame's film base, crop, and dust spots.
- Use **Save entire roll as copies…** to batch-export 16-bit TIFF positives directly into your library — original RAW negatives remain editable inside Negative Lab at any time.

:::tip[Better Color Tip]
Always crop cleanly inside the image area and keep **Analyze marked frame only** enabled. Black borders and bright light-table edges can skew white/black point normalization.
:::
