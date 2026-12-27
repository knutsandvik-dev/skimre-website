# SKIMRE — Verified Product Capability Inventory

**Source repository inspected (read-only):** `knutsandvik-dev/kornrom` at **`v0.3.0-beta.108`** (`92b3890`, verified 2026-12-27)  
**Website repository:** `knutsandvik-dev/skimre-website` (`https://skimre.photo`)  
**Rule:** Every capability listed below is directly verified in actual source code, tests, or build artifacts. No fictional features, teams, pricing, or lab-certified accuracy claims are included.

---

## 1. Architecture Summary (Verified)

- **Desktop runtime:** Tauri 2 + Rust (`lumora_lib`, edition 2021, MSRV 1.91) + TypeScript + Vite
- **Image processing:** Vendored LibRaw (`src-tauri/vendor/LibRaw`, isolated in `src-tauri/src/raw/ffi.rs`) + WebGL2 `RGBA16F` GPU pipeline (`src/gl/`, 19 shader passes) + Rayon-parallel Rust `f32` engine (`src-tauri/src/develop/negative_engine.rs`)
- **Database:** Local SQLite catalog (`src-tauri/src/library/`) with automated rolling backups (`BackupPanel`)
- **Networking & security:** Pure-Rust HTTPS (`ureq` + `rustls` + `webpki-roots` in `src-tauri/src/net.rs`, replacing external `curl`), strict CSP, SHA-256 verification for all optional ONNX models, `0` CVEs (`cargo audit --no-fetch` on 599 crates)
- **Localization:** Full Norwegian Bokmål (`nb`), English (`en`), and Northern Sámi (`se`) verified automatically by `i18n.test.ts`
- **License:** `MPL-2.0` (independent single-developer project)
- **CI platforms:** Linux (`.deb`, `.rpm`, `.AppImage`), Windows (NSIS installer), macOS (Apple Silicon & Intel `.dmg`) with `SHA256SUMS.txt` (currently unsigned beta installers)

---

## 2. Implemented Capabilities (`Available`)

| Area | Verified Capabilities |
|---|---|
| **RAW Development (WebGL2 `RGBA16F`)** | Non-destructive edits, exposure, highlights/shadows, white balance, tone curves, HSL, split tone, Lensfun lens correction, sharpening/denoising, halation, grain, LUT/film presets, spot heal, brush/gradient/radial local masks, `Simple`/`Advanced` modes, split before/after compare (keyboard `role="slider"`), undo/redo history, virtual copies |
| **Analog Negative Lab (6-step workflow)** | Camera-scanned C-41 color negatives, B&W negatives, E-6 slides; linear RAW film-base sampling, frame-only ROI analysis, roll-wide look application, dust/scratch heal; **5 conversion modes:** `Auto`, `Filmprofil` (8 CC BY 4.0 `D-logE` curves + Schema v2 `3×3` spectral unmixing matrices), `Kalibrert` (roll profile), `Egenkalib.` (user reference exports), and `Fysikk v2` (`float32` Beer-Lambert density, midtone anchor, optional `16×12` flat-field correction, 2-point neutral spot solver); unified Rust `f32` engine powering ICC-tagged 16-bit batch TIFF export (`sRGB IEC61966-2.1`) |
| **Library & Digital Asset Management** | Virtual grid, SQLite indexing, RAW+JPEG pairing, ratings, pick/reject flags, color labels, keywords, collections, smart collections, query language (`iso:`, `rating:`, camera/lens/date filters), burst/duplicate culling (`cullingDialog`), film rolls metadata, Lightroom `.lrcat` import, compare view, review mode, slideshow with video export |
| **Optional Local AI (SHA-256 verified ONNX)** | Subject/background masking (`u2netp.onnx`) and local face detection/recognition catalog (`YuNet` + 5-point alignment + `SFace`), downloaded only on user request, zero cloud uploads, bounded RAM (40 masks) & disk (200 MiB) caches |
| **Map & Geotagging** | Interactive map with OpenStreetMap tiles + offline fallback, manual pin/coordinate placement with range validation, GPX track import, EXIF GPS scan |
| **Layout, Books & CMYK-PDF Print Studio** | Saved catalog publications, book/zine/booklet/trifold imposition, frames, custom backgrounds, page numbering, running headers/footers, CMYK PDF export, film roll contact-sheet PDF export |
| **UX & Polish (`v0.3.0-beta.107–108`)** | Unified darkroom token system («Nordisk Mørkeromsinstrument»), global `prefers-reduced-motion`, native `<dialog>` modals with focus restore & `darkConfirm()`, `Ctrl+S` / unsaved `Esc` guard in Layout, `dblclick` slider resets in Negative Lab, progress bars & abort controls across Import/Culling/Slideshow/PDF export |

---

## 3. Partially Implemented / Ongoing Validation (`In Development`)

- **D-logE + spectral `3×3` calibration refinement:** Schema v2 profiles for 8 stocks (`UltraMax 400`, `Portra 160/400/800`, `Gold 200`, `Ektar 100`, `Fujifilm Superia 400`, `Vision3 250D`) use CC BY 4.0 dye curves integrated under a generic 5200 K LED + Gaussian Bayer approximation — **not** camera-specific IT8/ColorChecker `ΔE2000` profiles.
- **Film Edge Emulsion Reader:** Optional rebate text suggestion using locally installed `tesseract-ocr` (desktop only; always prompts before applying).
- **Wide-gamut LibRaw decode path:** `OutputColor::{Rec2020, ProPhoto, Raw}` and `WhiteBalanceMode::Neutral` are implemented in `src-tauri/src/raw/` and ready for Negative Lab preview/export unification.

---

## 4. Planned & Under Consideration

- **Planned:** Code-signed & notarized Windows/macOS installers; expanded ICC soft-proofing & out-of-gamut print warnings; perspective/keystone correction; unified Rust `f32` preview parity.
- **Under Consideration:** Automatic non-destructive dust/scratch suggestions; downloadable standalone film profile packs; touch-friendly iPadOS companion app (Tauri 2 — requires macOS + Xcode + Apple signing); optional supporter/commercial model without locking user catalogs.

---

## 5. Automated Test & Build Baseline (`v0.3.0-beta.108`)

- **Frontend (`npm run build && npm test`):** `13/13` test files, `49/49` tests passing (incl. `nb`/`en`/`se` `i18n.test.ts`, `negativePhysics.test.ts`, `workflowAndPerf.test.ts`)
- **Rust (`cargo test --lib`):** `317` passed, `0` failed (`1` ignored optional RAW comparison)
- **Security (`cargo audit --no-fetch`):** `0` vulnerabilities across 599 crates (`4` allowed upstream advisories)
- **Local release artifact:** `Skimre_0.3.0-beta.108_amd64.deb` (`17.11 MiB`, 0 Rust warnings)
- **Latest published GitHub Release at verification time:** `v0.3.0-beta.99` (newer tags build via CI; website never fabricates unavailable download links)
