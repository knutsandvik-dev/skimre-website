---
title: Troubleshooting
description: Solutions for unsigned beta warnings, cache cleanup, performance, and reporting bugs.
---

## Windows SmartScreen / macOS Gatekeeper Warning

Current beta builds are **unsigned**. Always verify your downloaded file against `SHA256SUMS.txt` from the GitHub release before bypassing the warning:

- **Windows:** Click **More info → Run anyway**.
- **macOS:** Right-click **SKIMRE** in Applications → **Open** (or allow in **System Settings → Privacy & Security**).

## Clearing AI Mask & Preview Caches

AI masking RAM cache is capped automatically (40 masks), and disk cache is capped at 200 MiB. To clear cached masks manually, open **Settings → Backup & data → Clear AI mask cache**.

## Film Edge Reader Says Tesseract Is Missing

The experimental **Read film edge** button uses your system's local `tesseract` binary (zero cloud uploads). Install it if you want to try rebate text detection:

- **Debian / Ubuntu:** `sudo apt install tesseract-ocr`
- **Fedora:** `sudo dnf install tesseract`
- **macOS (Homebrew):** `brew install tesseract`

## Film Profile Looks Too Dark or Flat

- Confirm **Rotate & Crop** excludes black borders and bright light-table margins.
- Keep **Analyze marked frame only** enabled.
- For Kodak UltraMax 400 camera scans, try switching step 3 to **Calibrated**.

## Reporting a Bug

Open a structured report on [GitHub Issues](https://github.com/knutsandvik-dev/kornrom/issues) including SKIMRE version, OS, steps to reproduce, expected vs. actual behavior, and avoid uploading private photos or sensitive data.
