export type FeatureStatus = 'available' | 'in-development' | 'planned' | 'under-consideration';

export interface FeatureItem {
  id: string;
  status: FeatureStatus;
  category: 'digital' | 'analog' | 'library' | 'print';
  title: { en: string; no: string };
  summary: { en: string; no: string };
  details: { en: string; no: string };
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'raw-engine',
    status: 'available',
    category: 'digital',
    title: { en: 'Non-destructive RAW Editing', no: 'Ikke-destruktiv RAW-redigering' },
    summary: {
      en: 'Edit RAW files locally with WebGL2 acceleration and LibRaw decoding while leaving original files untouched.',
      no: 'Rediger RAW-filer lokalt med WebGL2-akselerasjon og LibRaw-dekoding uten å røre originalfilene.',
    },
    details: {
      en: 'Includes exposure, white balance, tone curves, color grading, LUTs, lens correction (Lensfun), sharpening, noise reduction, and local adjustment masks.',
      no: 'Omfatter eksponering, hvitbalanse, tonekurver, fargegradering, LUT-er, objektivkorrigering (Lensfun), oppskarping, støyfjerning og lokale masker.',
    },
  },
  {
    id: 'library',
    status: 'available',
    category: 'library',
    title: { en: 'Local-First Photo Library', no: 'Lokalt fotobibliotek' },
    summary: {
      en: 'Organize large archives with SQLite speed, ratings, flags, color labels, keywords, collections, and virtual copies.',
      no: 'Organiser store arkiver i SQLite med stjerner, flagg, fargeetiketter, nøkkelord, samlinger og virtuelle kopier.',
    },
    details: {
      en: 'Supports smart collections, query filtering (ISO, rating, lens, aperture), RAW+JPEG pairing, duplicate detection, burst grouping, and Lightroom catalog import.',
      no: 'Støtter smarte samlinger, søkespørringer (ISO, stjerner, objektiv, blender), RAW+JPEG-par, duplikatsøk, seriestabling og import fra Lightroom-kataloger.',
    },
  },
  {
    id: 'negative-lab',
    status: 'available',
    category: 'analog',
    title: { en: 'Analog Film Negative Lab', no: 'Analogt negativ-lab' },
    summary: {
      en: 'Guided 6-step conversion for camera-scanned color negatives, black-and-white film, and E-6 slides.',
      no: 'Veiledet 6-stegs konvertering for kameraskannede fargenegativer, sorthvittfilm og E-6-dias.',
    },
    details: {
      en: 'Features linear RAW film-base sampling, frame-only ROI analysis, roll-wide look application, dust/spot healing, and non-destructive batch export as 16-bit TIFF copies.',
      no: 'Med lineær RAW-filmbasemåling, analyse av markert filmrute, rullbasert redigering, støvfjerning og batch-eksport som 16-bit TIFF-kopier.',
    },
  },
  {
    id: 'film-profiles',
    status: 'in-development',
    category: 'analog',
    title: { en: 'Datasheet D-logE Film Profiles', no: 'D-logE filmprofiler fra datablader' },
    summary: {
      en: 'Neutral film conversion using open CC BY 4.0 characteristic curves, paired with optional creative film looks.',
      no: 'Nøytral konvertering med åpne CC BY 4.0-kurver, kombinert med valgfri kreativ filmlook.',
    },
    details: {
      en: 'Currently being validated on real camera scans across Kodak Portra, Gold, UltraMax, Ektar, Fujifilm Superia, and Vision3 stocks. Results vary with backlight spectrum and camera sensor.',
      no: 'Valideres fortløpende på ekte kameraskann for Kodak Portra, Gold, UltraMax, Ektar, Fujifilm Superia og Vision3. Resultatene avhenger av lyskilde og kamera.',
    },
  },
  {
    id: 'ai-local',
    status: 'available',
    category: 'digital',
    title: { en: 'Optional Local AI Tools', no: 'Valgfrie lokale AI-verktøy' },
    summary: {
      en: 'On-device subject/background masking and face recognition using SHA-256-verified ONNX models — zero cloud uploads.',
      no: 'Lokal motiv-/bakgrunnsmasking og ansiktsgjenkjenning med SHA-256-verifiserte ONNX-modeller — null skyopplasting.',
    },
    details: {
      en: 'Models download only when explicitly requested by the user and run entirely locally on your machine.',
      no: 'Modeller lastes kun ned når du velger det selv, og kjører utelukkende lokalt på egen maskin.',
    },
  },
  {
    id: 'layout-print',
    status: 'available',
    category: 'print',
    title: { en: 'Layout, Books & CMYK PDF', no: 'Layout, bøker og CMYK-PDF' },
    summary: {
      en: 'Design photo books, zines, and contact sheets with collections, frames, custom backgrounds, and PDF imposition.',
      no: 'Lag fotobøker, ziner og kontaktark med samlinger, rammer, egne bakgrunner og PDF-utskyting.',
    },
    details: {
      en: 'Projects are saved inside your catalog so you can curate, arrange, and export print-ready PDFs in one application.',
      no: 'Prosjekter lagres rett i katalogen slik at du kan velge bilder, sette sammen sider og eksportere trykkeklar PDF i én app.',
    },
  },
  {
    id: 'film-edge-ocr',
    status: 'in-development',
    category: 'analog',
    title: { en: 'Film Edge Emulsion Reader', no: 'Lesing av filmkant (emulsjon)' },
    summary: {
      en: 'Experimental local reading of film rebate markings to suggest manufacturer and stock name.',
      no: 'Eksperimentell lokal lesing av tekst langs filmkanten for å foreslå produsent og filmtype.',
    },
    details: {
      en: 'Requires a local Tesseract OCR installation and clearly scanned film rebate borders. Always asks before applying suggestions.',
      no: 'Krever lokalt installert Tesseract OCR og skannet filmkant. Spør alltid før et forslag brukes.',
    },
  },
  {
    id: 'color-management',
    status: 'planned',
    category: 'digital',
    title: { en: 'Expanded Color Management & Soft-Proofing', no: 'Utvidet fargestyring og soft-proofing' },
    summary: {
      en: 'Expanded ICC output workflows, paper simulation, and out-of-gamut warnings for print preparation.',
      no: 'Utvidede ICC-utdata, papirsimulering og varsel for farger utenfor trykk-omfanget.',
    },
    details: {
      en: 'Planned as part of strengthening the bridge between RAW developing and print/layout output.',
      no: 'Planlagt for å styrke samspillet mellom RAW-redigering og trykk/layout.',
    },
  },
  {
    id: 'code-signing',
    status: 'planned',
    category: 'digital',
    title: { en: 'Signed Windows & macOS Installers', no: 'Signerte Windows- og macOS-bygg' },
    summary: {
      en: 'Code-signed and notarized builds to eliminate SmartScreen and Gatekeeper warnings during installation.',
      no: 'Kodesignerte og notariserte installasjonspakker som fjerner SmartScreen- og Gatekeeper-advarsler.',
    },
    details: {
      en: 'Unsigned beta builds are already compiled automatically in CI for Linux, Windows, and macOS (Apple Silicon & Intel).',
      no: 'Usignerte betabygg kompileres allerede automatisk i CI for Linux, Windows og macOS (Apple Silicon og Intel).',
    },
  },
  {
    id: 'commercial',
    status: 'under-consideration',
    category: 'library',
    title: { en: 'Optional Supporter / Commercial Editions', no: 'Valgfrie støtte-/proffutgaver' },
    summary: {
      en: 'Evaluating sustainable funding options without locking user catalogs or forcing subscriptions.',
      no: 'Vurderer bærekraftige modeller uten låsing av bildekataloger eller tvungne abonnement.',
    },
    details: {
      en: 'No licensing server, account requirement, or payment system is implemented today.',
      no: 'Det er ingen lisensserver, konto eller betalingsløsning implementert i dag.',
    },
  },
];

export const STATUS_LABELS: Record<FeatureStatus, { en: string; no: string }> = {
  available: { en: 'Available', no: 'Tilgjengelig' },
  'in-development': { en: 'In Development', no: 'Under utvikling' },
  planned: { en: 'Planned', no: 'Planlagt' },
  'under-consideration': { en: 'Under Consideration', no: 'Til vurdering' },
};
