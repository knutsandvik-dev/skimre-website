export interface RoadmapItem {
  id: string;
  bucket: 'in-development' | 'planned' | 'under-consideration' | 'completed';
  area: { en: string; no: string };
  title: { en: string; no: string };
  description: { en: string; no: string };
}

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    id: 'dloge-tuning',
    bucket: 'in-development',
    area: { en: 'Analog Lab', no: 'Negativ-lab' },
    title: { en: 'Refining D-logE film profiles for LED scans', no: 'Finjustering av D-logE-profiler for LED-skann' },
    description: {
      en: 'Improving highlight balance, shadow density, and cross-talk handling across white-LED camera scans, paired with the new Self-calibration tab.',
      no: 'Bedre høylysbalanse, skyggetetthet og mellomtonebalanse for kameraskann med hvit LED-lysplate, kombinert med den nye Egenkalib.-fanen.',
    },
  },
  {
    id: 'film-edge',
    bucket: 'in-development',
    area: { en: 'Analog Lab', no: 'Negativ-lab' },
    title: { en: 'Local film edge emulsion reading', no: 'Lokal lesing av filmkanttekst' },
    description: {
      en: 'Experimental rebate strip detection paired with local Tesseract OCR to suggest film stocks.',
      no: 'Eksperimentell uttrekking av filmkant kombinert med lokal Tesseract OCR for filmtypeforslag.',
    },
  },
  {
    id: 'signed-builds',
    bucket: 'planned',
    area: { en: 'Releases', no: 'Utgivelser' },
    title: { en: 'Code-signed Windows & macOS installers', no: 'Kodesignerte Windows- og macOS-bygg' },
    description: {
      en: 'Official signing and notarization to remove SmartScreen and Gatekeeper warnings.',
      no: 'Offisiell signering og notarisering for å fjerne SmartScreen- og Gatekeeper-advarsler.',
    },
  },
  {
    id: 'soft-proofing',
    bucket: 'planned',
    area: { en: 'Color & Print', no: 'Farge og trykk' },
    title: { en: 'Soft-proofing & ICC gamut warnings', no: 'Soft-proofing og ICC-omfangsvarsel' },
    description: {
      en: 'Paper simulation and out-of-gamut overlays linking Develop directly to the Layout PDF workflow.',
      no: 'Papirsimulering og fargeomfangsvarsel som kobler Rediger direkte til Layout-modulen.',
    },
  },
  {
    id: 'perspective',
    bucket: 'planned',
    area: { en: 'Editing', no: 'Redigering' },
    title: { en: 'Perspective / keystone correction', no: 'Perspektiv- og keystone-oppretting' },
    description: {
      en: 'Vertical and horizontal perspective transforms for architecture and skewed film scans.',
      no: 'Vertikal og horisontal oppretting for arkitekturfoto og skjeve filmskann.',
    },
  },
  {
    id: 'pure-rust-http',
    bucket: 'planned',
    area: { en: 'Reliability', no: 'Stabilitet' },
    title: { en: 'Replace external curl calls with pure Rust HTTPS', no: 'Ren Rust-HTTPS i stedet for ekstern curl' },
    description: {
      en: 'Consistent networking behavior across Linux, Windows, and macOS with zero PATH dependency.',
      no: 'Mer forutsigbar oppførsel på Linux, Windows og macOS uten avhengighet til systemets curl.',
    },
  },
  {
    id: 'auto-dust',
    bucket: 'under-consideration',
    area: { en: 'Analog Lab', no: 'Negativ-lab' },
    title: { en: 'Automatic dust & scratch suggestions', no: 'Automatiske støv- og ripeforslag' },
    description: {
      en: 'Non-destructive detection proposals on scanned negatives for fast manual approval.',
      no: 'Ikke-destruktive forslag til støvflekker på skannede negativer for rask godkjenning.',
    },
  },
  {
    id: 'standalone-profiles',
    bucket: 'under-consideration',
    area: { en: 'Ecosystem', no: 'Økosystem' },
    title: { en: 'Downloadable standalone film profile packs', no: 'Nedlastbare filmprofilpakker' },
    description: {
      en: 'Community-reviewed JSON film profiles loadable without updating the core application.',
      no: 'Åpne JSON-filmprofiler som kan lastes uten å oppdatere selve programmet.',
    },
  },
  {
    id: 'ipad-companion',
    bucket: 'under-consideration',
    area: { en: 'Platforms', no: 'Plattformer' },
    title: { en: 'SKIMRE for iPad (Tauri 2)', no: 'SKIMRE for iPad (Tauri 2)' },
    description: {
      en: 'Touch-friendly culling, RAW editing, and Negative Lab companion app for iPadOS (requires pure Rust HTTPS and Apple signing).',
      no: 'Berøringstilpasset iPad-app for utvelgelse, RAW-redigering og Negativ-lab (krever ren Rust-HTTPS og Apple-signering).',
    },
  },
  {
    id: 'core-raw',
    bucket: 'completed',
    area: { en: 'Editing', no: 'Redigering' },
    title: { en: 'WebGL2 RAW editor, Lensfun & local masks', no: 'WebGL2 RAW-editor, Lensfun og lokale masker' },
    description: {
      en: 'Non-destructive adjustments, lens profiles, denoising, brush/gradient/radial masks, and optional local AI masking.',
      no: 'Ikke-destruktive justeringer, objektivprofiler, støyfjerning, lokale masker og valgfri lokal AI-masking.',
    },
  },
  {
    id: 'core-library',
    bucket: 'completed',
    area: { en: 'Library', no: 'Bibliotek' },
    title: { en: 'SQLite library, faces, map & smart collections', no: 'SQLite-bibliotek, ansikter, kart og smarte album' },
    description: {
      en: 'Fast indexing, ratings/flags, smart query filters, series/duplicate culling, local face recognition, and editable maps.',
      no: 'Rask indeksering, stjerner/flagg, smarte søk, serie-/duplikatsøk, lokal ansiktsgjenkjenning og kart.',
    },
  },
  {
    id: 'core-layout',
    bucket: 'completed',
    area: { en: 'Print', no: 'Trykk' },
    title: { en: 'Book, zine & CMYK PDF layout module', no: 'Bok-, zine- og CMYK-PDF layoutmodul' },
    description: {
      en: 'Saved publications inside the catalog, collection drag-and-drop, templates, custom backgrounds, and PDF imposition.',
      no: 'Lagrede trykksaker i katalogen, dra-og-slipp fra samlinger, maler, bakgrunner og PDF-utskyting.',
    },
  },
  {
    id: 'core-ci',
    bucket: 'completed',
    area: { en: 'Releases', no: 'Utgivelser' },
    title: { en: 'Automated Linux, Windows & macOS CI builds', no: 'Automatiske bygg for Linux, Windows og macOS' },
    description: {
      en: 'GitHub Actions builds .deb/.rpm/.AppImage, Windows NSIS, and macOS Universal installers with SHA256SUMS.txt.',
      no: 'GitHub Actions bygger .deb/.rpm/.AppImage, Windows NSIS og macOS-pakker med SHA256SUMS.txt.',
    },
  },
];
