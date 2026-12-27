---
title: System Requirements
description: Supported operating systems, GPU expectations, and optional local dependencies.
---

SKIMRE is designed to stay lightweight (`~16 MB` `.deb` installer) while leveraging your GPU for smooth editing.

## Supported Platforms

- **Linux:** 64-bit (`x86_64`) with WebKitGTK (modern Ubuntu, Debian, Fedora, Arch, etc.).
- **Windows:** Windows 10 / 11 (64-bit `x64`) with WebView2 runtime.
- **macOS:** macOS 13+ on Apple Silicon (`aarch64`) or Intel (`x64`).
- **iPadOS / iOS:** Not currently available (under consideration as a future Tauri 2 companion app).

## Hardware Recommendations

| Component | Minimum | Recommended |
|---|---|---|
| CPU | 64-bit dual-core | 4+ cores (faster RAW decoding & batch export) |
| RAM | 8 GB | 16 GB+ for 24–60 MP RAW archives |
| GPU | WebGL2-capable graphics | Dedicated or modern integrated GPU |
| Disk | 200 MB + photo archive | SSD for fast catalog & preview cache |

## Optional Local Extras

- **AI Masking / Face Recognition models:** Downloaded *only* if you explicitly opt in inside Settings; all downloads are verified against pinned SHA-256 checksums.
- **Film Edge OCR (experimental):** Requires system `tesseract` (`tesseract-ocr`) installed locally if you want to try reading rebate text on scanned film edges.
