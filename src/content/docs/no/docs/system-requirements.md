---
title: Systemkrav
description: Støttede operativsystemer, GPU-krav og valgfrie lokale tillegg.
---

SKIMRE er laget for å være lett (`~16 MB` `.deb`-pakke), samtidig som GPU-en brukes for jevn og rask redigering.

## Støttede plattformer

- **Linux:** 64-bit (`x86_64`) med WebKitGTK (nyere Ubuntu, Debian, Fedora, Arch m.fl.).
- **Windows:** Windows 10 / 11 (64-bit `x64`) med WebView2.
- **macOS:** macOS 13+ på Apple Silicon (`aarch64`) eller Intel (`x64`).
- **iPadOS / iOS:** Ikke tilgjengelig ennå (under vurdering som fremtidig Tauri 2-app).

## Anbefalt maskinvare

| Komponent | Minimum | Anbefalt |
|---|---|---|
| Prosessor | 64-bit tokjerne | 4+ kjerner (raskere RAW-dekoding og batch-eksport) |
| Minne (RAM) | 8 GB | 16 GB+ for store RAW-arkiver (24–60 MP) |
| Grafikk | WebGL2-støtte | Moderne integrert eller dedikert GPU |
| Diskplass | 200 MB + bildearkiv | SSD for rask katalog og preview-cache |

## Valgfrie lokale tillegg

- **AI-masking og ansiktsgjenkjenning:** Laster kun ned modeller når du ber om det i Innstillinger, og alle modeller verifiseres mot fastlåst SHA-256.
- **Filmkant-OCR (eksperimentell):** Krever lokalt installert `tesseract` (`tesseract-ocr`) hvis du vil teste lesing av emulsjonstekst på filmkanten.
