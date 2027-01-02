---
title: Negative Conversion
description: Complete guide to SKIMRE Negative Lab — from one-click roll conversion to plain-language explanations of every advanced calibration tool.
---

Open any scanned negative in the **Negative** tab to launch the guided 6-step conversion workspace. For ordinary color negatives, you rarely need to touch advanced settings — the default **Physics v2** mode delivers natural color and balanced tones out of the box.

![SKIMRE Negative Lab showing a raw 35mm CR2 color negative scan with sprocket holes and filmstrip](/images/screenshot-negative-raw.jpg)

![SKIMRE Negative Lab converting the same frame to a positive landscape using Physics v2](/images/screenshot-negative-lab.jpg)

---

## The 6-Step Workflow

1. **Film Base:** Click **Sample film base** and click an unexposed area of the orange film border (or clear leader on B&W/clear-base color film). For RAW files, SKIMRE measures the film base in linear light and adapts automatically whether your stock uses an orange mask, weak tint, or clear base.
2. **Rotate & Crop:** Click **Auto straighten**, rotate or mirror if needed, and crop cleanly inside the image area — excluding dark holder borders and sprocket holes. Switch between **Free** and **Locked aspect** (`3:2`, `XPan`, `4×5`, `8×10`) when resizing manually.
3. **Choose Film Type & Conversion Mode:** SKIMRE automatically detects whether a scan is a *Color negative*, *B&W negative*, or *Slide (positive)* and pre-selects the matching mode (you can override anytime at the top of the panel), then pick how colors are reconstructed:
   - **Physics v2 *(recommended default)*:** Produces natural colors, realistic skin tones, and soft highlight roll-off automatically by combining stock characteristics with physical density math.
   - **Film Profile:** Neutral conversion using measured open **CC BY 4.0** stock curves from `OwlMightyCh/film-scan-calibration` (*UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Superia 400, Vision3 250D*). Creative film looks can be added separately in **Develop**.
   - **Roll-calibrated:** Applies your roll reference (**+ Use as reference**) for consistent color balance across frames.
   - **Self-cal.:** Build reusable baseline defaults from your own approved results (**+ Use as reference** or **+ Add files…**). Everything is analyzed and stored locally.
   - **Auto:** Fast linear inversion straight from your measured film base and cropped frame without a stock profile.
   - *Optional:* **Read film edge** checks outer border text locally if `tesseract-ocr` is installed.
4. **Light & Color:** Adjust **Exposure (EV)**, **Contrast / midtones (Gamma)**, or sample neutral grays with the eyedropper (double-click any slider or label to reset). Extra tools (**Auto color balance**, **RGB midtones**, **Color picker**) stay neatly tucked under **More color controls**.
5. **Advanced *(optional)*:** Calibration tools for uneven backlights, mixed lighting, color targets, and specialized scans — explained in full below.
6. **Dust & Spot Healing:** Click dust specks or scratches to remove them non-destructively (`[` and `]` resize the brush).

---

## Automation When a Negative Opens (new in 0.4.0-rc.4)

- **Auto straighten, crop and convert:** When you open a negative, Skimre finds the frame, straightens it, crops away the holder/sprockets and converts it to a positive automatically. Everything can be overridden afterwards, and the automation can be switched off.
- **Colour, B&W or slide is detected automatically** and the right mode is preselected.
- **Show full negative + crop frame:** Shows the whole scan with the crop frame on top, so you can check the crop quickly.
- **Key film settings under the film picker:** The most-used controls for the selected film look (Physics v2 and classic, including the zone tool) sit right below the film list.
- **Keep crop aspect:** Manual adjustments keep the chosen aspect ratio, and you can set a percentage edge inset.

## Working With an Entire Film Roll

At the bottom of Negative Lab sits the interactive **film roll strip**:

- **Live Positive/Negative Strip & Progress:** Toggle between **Negative** and **Positive** right in the strip header. In *Positive* mode, converted frames render as clean positive previews while untouched frames stay dimmed with a `○` badge, alongside a live **`X / N converted`** counter.
- **Copy Settings to Whole Roll:** Click **Copy to all (N)** in the strip header (or **Copy settings to whole roll** in Step 3) to sync tone, color, and film choices across every frame on the roll, with optional toggles for **Film base**, **Geometry**, and **Crop**.
- **Save All Converted Frames to Library:** Click **Save all to library** (or **Save converted to library (N)** in Step 3) to save finished positive **PNG copies** directly into your photo library via the background save queue with live progress — leaving original RAW negatives untouched.
- **Advanced 16-bit TIFF export…:** Available inside Step 3 when you need 16-bit TIFF intermediates for heavy external editing.
- **Export Before/After Pairs:** Open **More options ▾ → Export before/after (negative + positive)** to save two pixel-aligned PNGs (`-negativ.png` and `-positiv.png`) with identical rotation and crop.

![Raw 35mm C-41 negative exported from SKIMRE Negative Lab (Akerselva, Oslo)](/images/demo-akerselva-negative.jpg)

![Converted positive exported from SKIMRE Negative Lab (Akerselva, Oslo)](/images/demo-akerselva-positive.jpg)

---

## Every Advanced Option Explained Clearly

You can safely leave these at their defaults for normal negatives. Use them when your light panel is uneven, when mixed scene lighting tricks auto-balance, or when calibrating a roll.

### 1. Color & Tone Grid (`5×4` / `8×6` + `Show zones`)

- **What it does:** Divides the image into **20 (`5×4`)** or **48 (`8×6`)** regions and analyzes each patch before balancing color. Each cell is classified as **sky (`SKY`)**, **deep shadow (`D`)**, or **neutral subject (`N`)**.
- **When to use it:** Strong backlighting, large blue skies, snow scenes, or landscapes where one dominant color would otherwise push the whole photo into the opposite cast.
- **Tip:** Click **Show zones** to inspect the overlay grid on your photo. Set the slider to `0%` to turn grid analysis off, or increase toward `50–100%` on tricky mixed scenes. Switch to `8×6` when small bright details sit next to dark shadows.

### 2. Auto Color Cast (`WB` / Shades of Gray)

- **What it does:** Automatically removes global color casts across the whole photo (`0%` = off, `100%` = full strength).
- **When to use it:** Helpful when your entire scan has a warm, green, or cool cast from your light table or film processing.
- **When to leave at `0%`:** Sunsets, golden hour, neon signs, concert lighting, or any scene where a strong intentional color *is* the mood.

### 3. Dark Neutral & Light Neutral (2-Point Gray Balance)

- **What it does:** Lets you pick one **dark neutral gray/black point** (shadow) and one **light neutral gray/white point** (highlight) directly on the image.
- **When to use it:** When shadows drift green/cyan/blue while highlights look warm or neutral (often called color crossover on expired or heat-damaged film). A single gray eyedropper only fixes midtones; 2-point neutral corrects shadows and highlights independently.
- **How to use it:** Click **Dark neutral** and click dark asphalt, a neutral shadow, or black clothing. Click **Light neutral** and click a white cloud, paper, or bright neutral surface. Click **Clear** to reset both points.

### 4. Calibrate Backlight (Flat-Field Correction)

- **What it does:** Measures and removes uneven light-table brightness and lens vignetting (darkened or tinted corners).
- **When to use it:** Whenever borders or corners of scanned frames look darker or slightly differently tinted compared to the center.
- **How to use it:**
  1. Shoot **one empty RAW frame of your light source** with no film in the holder (using the same focus/aperture setup).
  2. Open that frame in Negative Lab and click **Calibrate backlight**.
  3. The flat-field profile is saved and applied across your roll automatically (remove anytime with **Clear backlight cal.**).

### 5. Lock Exposure/Contrast (Roll Anchor Lock)

- **What it does:** Locks the black and white anchor levels from the current frame so subsequent frames on the roll share a fixed exposure and contrast baseline.
- **When to use it:** Portraits or studio sequences shot under steady light where you do not want auto-normalization to brighten or darken frames differently just because someone wears black vs. white clothing.
- **When to unlock:** Click **Unlock roll** if your roll mixes bright outdoor daylight with dark night scenes.

### 6. ColorChecker (4 Corners)

- **What it does:** Solves a measured `3×3` color correction matrix from a physical **ColorChecker Classic** (24-patch target) and displays mean `ΔE2000` color accuracy before and after calibration.
- **How to use it:** Photograph a ColorChecker on frame 1 of a test roll, open it in Negative Lab, click **ColorChecker (4 corners)**, and click the 4 outer corners in order: *top-left → top-right → bottom-right → bottom-left*. Saved locally per stock and decode space.

### 7. Color Engine & Fine-Tuning Sliders

Under **Color engine** you control how pixels are processed:

| Mode | What it does | Best for |
| --- | --- | --- |
| **RAW linear *(default)*** | Converts directly from unclipped linear RAW sensor data. Required for **Physics v2**, **Film Profile**, and **Roll-calibrated**. | Recommended for all `.CR2`, `.NEF`, `.ARW`, `.RAF`, and other RAW scans. |
| **Natural** | Softer highlight roll-off and gentler saturation than classic 8-bit inversion. | JPEG, PNG, or TIFF scans without a RAW original. |
| **Classic** | Fast histogram-based inversion. | Legacy edits or simple 8-bit scans. |
| **Density** | Simulates film density curves on non-RAW images and exposes **Film curve blend (%)**, **Highlight protection (%)**, and **Reduce green/cyan (%)**. | Taming harsh contrast or cyan casts on 8-bit/16-bit raster scans. |
| **Black & White** | Pure luminance inversion with ROI histogram normalization and automatic base compensation for chromogenic C-41 (BW400CN), waxed paper negatives, and wet collodion. | Black-and-white negatives, paper negatives, glass plates, and B&W conversions. |
| **Slide / Positive** | Skips negative inversion while keeping automatic slide-mount/strip cropping and gentle fade/black-floor stabilization via the Auto Balance slider. | E-6 slide film, Kodachrome, or pre-inverted positive scans. |

---

## Roll Filmstrip for RAW & Raster Scans + 24 Built-in Test Images

- **Universal Filmstrip:** The bottom filmstrip loads full rolls not only for **RAW files** (`.CR2`, `.NEF`, `.ARW`, `.RAF`, `.DNG`, etc.), but also directly for scanned **JPEG, TIFF, PNG, and WebP** frames.
- **24 Built-in Test Images:** Click **Test samples (24)** on the Negative Lab toolbar or inside **More options ▾** to open 6 negatives, 6 slide positives, 6 paper negatives, and 6 wet-collodion/glass plates with verified open licenses (full photographer credits live under **Help → About Skimre**, and the standalone ZIP is available on the [Download page](/download/#test-samples)).

When using **RAW linear** in **Auto** mode, two extra sliders live under **Advanced**:
- **Soft contrast & highlights (%):** Gently lifts deep shadows and protects bright sky detail from clipping (`0%` = off).
- **Equalize color channels (%):** Balances Red/Green/Blue channel density when older or cross-processed film shifts sensitivity between emulsion layers (`0%` = off).

### 8. RAW Decode Options (`sRGB-cam` vs. `RAW neutral`, `sRGB` vs. `Rec.2020`)

- **Decode space:** Uses camera white balance by default (*sRGB-cam*). Switch to **RAW neutral** only if your light panel has an extreme tint that threw off the camera's white balance during scanning.
- **Output color space:** Keep **sRGB** for everyday viewing, web sharing, and library copies. Choose **Rec.2020** only for wide-gamut workflows on calibrated wide-gamut displays.

### 9. Analyze Marked Frame Only

:::tip[Best Color Results]
Always crop cleanly inside the image in Step 2 and keep **Analyze marked frame only** enabled. Leaving black borders or bright light-table edges inside the analysis region can mislead automatic exposure and color balance.
:::
