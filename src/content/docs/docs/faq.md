---
title: FAQ
description: Frequently asked questions about SKIMRE licensing, privacy, platforms, and film profiles.
---

### Is SKIMRE free?
Yes. SKIMRE is open-source software licensed under **MPL-2.0** with no subscription or mandatory account.

### Are my photos ever uploaded to the cloud?
No. All cataloging, RAW editing, optional AI masking, and face recognition run **100% locally** on your device. Anonymous usage statistics are strictly opt-in and **OFF by default**.

### Will SKIMRE overwrite my original RAW or negative files?
Never. Edits are stored separately in the SQLite catalog and sidecar files.

### Where do the D-logE film profiles come from?
Characteristic curve data is derived from **Film Scan Calibration by OwlMightyCh** (`CC BY 4.0`, [github.com/OwlMightyCh/film-scan-calibration](https://github.com/OwlMightyCh/film-scan-calibration)). Profiles are marked experimental — real-world color varies with scanner backlight spectrum, processing, and camera sensor.

### Can I import my Lightroom catalog?
Yes — read-only import of `.lrcat` catalogs and `.xmp` sidecars is supported without altering original files.
