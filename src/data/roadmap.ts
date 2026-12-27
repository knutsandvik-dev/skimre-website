export interface RoadmapItem {
  id: string;
  bucket: 'in-development' | 'planned' | 'under-consideration' | 'completed';
  area: { en: string; no: string; se: string };
  title: { en: string; no: string; se: string };
  description: { en: string; no: string; se: string };
}

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    id: 'dloge-tuning',
    bucket: 'in-development',
    area: { en: 'Analog Lab', no: 'Negativ-lab', se: 'Negatiiva-lábba' },
    title: {
      en: 'Wide-gamut preview parity & ColorChecker validation',
      no: 'Bredgammut-forhåndsvisning og ColorChecker-validering',
      se: 'Govdaviiddot ovdagovva ja ColorChecker-dárkkisteapmi',
    },
    description: {
      en: 'Wiring the implemented LibRaw Rec.2020/ProPhoto/Neutral-WB decode path to full preview parity and validating ΔE2000 on target scans.',
      no: 'Koble den ferdige LibRaw Rec.2020/ProPhoto/Nøytral-WB-dekodingen til full likhet mellom forhåndsvisning og eksport, og måle ekte ΔE2000.',
      se: 'Čatnat gárvvis LibRaw Rec.2020/ProPhoto/Neutrála-WB-dekodema ovdagovvii ja olggossáddemii, ja mihtidit ΔE2000.',
    },
  },
  {
    id: 'film-edge',
    bucket: 'in-development',
    area: { en: 'Analog Lab', no: 'Negativ-lab', se: 'Negatiiva-lábba' },
    title: {
      en: 'Local film edge emulsion reading',
      no: 'Lokal lesing av filmkanttekst',
      se: 'Báikkálaš filbmaravdateavstta lohkan',
    },
    description: {
      en: 'Rebate strip detection paired with local Tesseract OCR to suggest film stocks.',
      no: 'Uttrekking av filmkant kombinert med lokal Tesseract OCR for filmtypeforslag.',
      se: 'Filbmaravdda ohcan báikkálaš Tesseract OCR vehkiin vai sáhttá evttohit filbmašlája.',
    },
  },
  {
    id: 'signed-builds',
    bucket: 'planned',
    area: { en: 'Releases', no: 'Utgivelser', se: 'Almmuhusat' },
    title: {
      en: 'Code-signed Windows & macOS installers',
      no: 'Kodesignerte Windows- og macOS-bygg',
      se: 'Kodavuolláičállon Windows- ja macOS-páhkat',
    },
    description: {
      en: 'Official signing and notarization to remove SmartScreen and Gatekeeper warnings.',
      no: 'Offisiell signering og notarisering for å fjerne SmartScreen- og Gatekeeper-advarsler.',
      se: 'Almmolaš vuolláičállin vai SmartScreen- ja Gatekeeper-várrehusat jávket.',
    },
  },
  {
    id: 'soft-proofing',
    bucket: 'planned',
    area: { en: 'Color & Print', no: 'Farge og trykk', se: 'Ivdni ja prenten' },
    title: {
      en: 'Soft-proofing & ICC gamut warnings',
      no: 'Soft-proofing og ICC-omfangsvarsel',
      se: 'Soft-proofing ja ICC-viiddodatvárrehus',
    },
    description: {
      en: 'Paper simulation and out-of-gamut overlays linking Develop directly to the Layout PDF workflow.',
      no: 'Papirsimulering og fargeomfangsvarsel som kobler Rediger direkte til Layout-modulen.',
      se: 'Bábirsimulereapmi ja ivdneviiddodatvárrehus mii čatná Rievdadeami njuolga Láhkásii.',
    },
  },
  {
    id: 'perspective',
    bucket: 'planned',
    area: { en: 'Editing', no: 'Redigering', se: 'Rievdadeapmi' },
    title: {
      en: 'Perspective / keystone correction',
      no: 'Perspektiv- og keystone-oppretting',
      se: 'Perspektiiva- ja keystone-njulgen',
    },
    description: {
      en: 'Vertical and horizontal perspective transforms for architecture and skewed film scans.',
      no: 'Vertikal og horisontal oppretting for arkitekturfoto og skjeve filmskann.',
      se: 'Ceakko- ja láskko-njulgen arkitektuvragovaide ja vinjo filmskánnaide.',
    },
  },
  {
    id: 'pure-rust-http',
    bucket: 'completed',
    area: { en: 'Reliability', no: 'Stabilitet', se: 'Stabiilavuohta' },
    title: {
      en: 'Pure Rust HTTPS (rustls) replacing external curl',
      no: 'Ren Rust-HTTPS (rustls) i stedet for ekstern curl',
      se: 'Čielga Rust-HTTPS (rustls) olgguldas curl sadjái',
    },
    description: {
      en: 'Completed in v0.3.0-beta.103: consistent TLS networking across Linux, Windows, and macOS with zero PATH dependency.',
      no: 'Fullført i v0.3.0-beta.103: enhetlig TLS-nettverk på Linux, Windows og macOS uten avhengighet til systemets curl.',
      se: 'Čađahuvvon v0.3.0-beta.103: ovttalágan TLS-fierpmádat Linux, Windows ja macOS vuogádagain.',
    },
  },
  {
    id: 'physics-v2-engine',
    bucket: 'completed',
    area: { en: 'Analog Lab', no: 'Negativ-lab', se: 'Negatiiva-lábba' },
    title: {
      en: 'Physics v2 float32 engine, spectral 3×3 matrices & ICC 16-bit TIFF',
      no: 'Fysikk v2 float32-motor, spektral 3×3 og ICC-merket 16-bit TIFF',
      se: 'Fysihkka v2 float32-mohtor, spektrala 3×3 ja ICC 16-bit TIFF',
    },
    description: {
      en: 'Shipped in v0.3.0-beta.104–106 with CC BY 4.0 dye unmixing matrices, midtone anchor, optional flat-field, 2-point neutral, and unified Rust f32 batch TIFF.',
      no: 'Levert i v0.3.0-beta.104–106 med CC BY 4.0-matriser, midttone-anker, valgfritt flattbilde, 2-punkts nøytral og enhetlig Rust f32 batch-TIFF.',
      se: 'Almmuhuvvon v0.3.0-beta.104–106: CC BY 4.0-matriissat, čuovgagovva, 2-čuoggá neutrála ja Rust f32 16-bit TIFF.',
    },
  },
  {
    id: 'ux-polish',
    bucket: 'completed',
    area: { en: 'Interface', no: 'Grensesnitt', se: 'Lávdi' },
    title: {
      en: 'Design token consolidation, ARIA & dialog polish',
      no: 'Samlet designsystem, ARIA og dialogforbedringer',
      se: 'Okta designtoken-vuogádat, ARIA ja dialoga-buorideamit',
    },
    description: {
      en: 'Shipped in v0.3.0-beta.107–108: native <dialog> modals with focus restore, WCAG contrast fixes, reduced-motion safety, dblclick resets, and progress bars.',
      no: 'Levert i v0.3.0-beta.107–108: ekte <dialog>-modaler med fokusgjenoppretting, WCAG-kontrast, reduced-motion, dblclick-nullstilling og fremdriftslinjer.',
      se: 'Almmuhuvvon v0.3.0-beta.107–108: rivttes <dialog>-modálat, WCAG-kontrásta, reduced-motion ja ovdánanlinnját.',
    },
  },
  {
    id: 'auto-dust',
    bucket: 'under-consideration',
    area: { en: 'Analog Lab', no: 'Negativ-lab', se: 'Negatiiva-lábba' },
    title: {
      en: 'Automatic dust & scratch suggestions',
      no: 'Automatiske støv- og ripeforslag',
      se: 'Automáhtalaš gavja- ja skárttasevttohusat',
    },
    description: {
      en: 'Non-destructive detection proposals on scanned negatives for fast manual approval.',
      no: 'Ikke-destruktive forslag til støvflekker på skannede negativer for rask godkjenning.',
      se: 'Ii-bilideaddji evttohusat gavjaid várás skánnejuvvon negatiivvain.',
    },
  },
  {
    id: 'standalone-profiles',
    bucket: 'under-consideration',
    area: { en: 'Ecosystem', no: 'Økosystem', se: 'Ekosystema' },
    title: {
      en: 'Downloadable standalone film profile packs',
      no: 'Nedlastbare filmprofilpakker',
      se: 'Viežžahahtti sierra filbmaprofiilapáhkat',
    },
    description: {
      en: 'Community-reviewed JSON film profiles loadable without updating the core application.',
      no: 'Åpne JSON-filmprofiler som kan lastes uten å oppdatere selve programmet.',
      se: 'Rabas JSON-filbmaprofiilat maid sáhttá viežžat almmá prográmma ođasmahttima haga.',
    },
  },
  {
    id: 'ipad-companion',
    bucket: 'under-consideration',
    area: { en: 'Platforms', no: 'Plattformer', se: 'Vuogádagat' },
    title: {
      en: 'SKIMRE for iPad (Tauri 2)',
      no: 'SKIMRE for iPad (Tauri 2)',
      se: 'SKIMRE iPad várás (Tauri 2)',
    },
    description: {
      en: 'Touch-friendly culling, RAW editing, and Negative Lab companion app for iPadOS (requires pure Rust HTTPS and Apple signing).',
      no: 'Berøringstilpasset iPad-app for utvelgelse, RAW-redigering og Negativ-lab (krever Apple-signering).',
      se: 'Guoskkahanheivehuvvon iPad-prográmma válljemii, RAW-rievdadeapmái ja Negatiiva-lábbai (gáibida Apple-vuolláičállima).',
    },
  },
  {
    id: 'core-raw',
    bucket: 'completed',
    area: { en: 'Editing', no: 'Redigering', se: 'Rievdadeapmi' },
    title: {
      en: 'WebGL2 RAW editor, Lensfun & local masks',
      no: 'WebGL2 RAW-editor, Lensfun og lokale masker',
      se: 'WebGL2 RAW-rievdadeaddji, Lensfun ja báikkálaš maskkat',
    },
    description: {
      en: 'Non-destructive adjustments, lens profiles, denoising, brush/gradient/radial masks, and optional local AI masking.',
      no: 'Ikke-destruktive justeringer, objektivprofiler, støyfjerning, lokale masker og valgfri lokal AI-masking.',
      se: 'Ii-bilideaddji heivehusat, objeaktiivaprofiilat, báikkálaš maskkat ja válljemin AI-masken.',
    },
  },
  {
    id: 'core-library',
    bucket: 'completed',
    area: { en: 'Library', no: 'Bibliotek', se: 'Bibliotehka' },
    title: {
      en: 'SQLite library, faces, map & smart collections',
      no: 'SQLite-bibliotek, ansikter, kart og smarte album',
      se: 'SQLite-bibliotehka, ámadajut, kárta ja jierpmálaš čoakkáldagat',
    },
    description: {
      en: 'Fast indexing, ratings/flags, smart query filters, series/duplicate culling, local face recognition, and editable maps.',
      no: 'Rask indeksering, stjerner/flagg, smarte søk, serie-/duplikatsøk, lokal ansiktsgjenkjenning og kart.',
      se: 'Jođánis indekseren, nasttit/leavggat, jierpmálaš ohcan, báikkálaš ámadajudovddan ja kárta.',
    },
  },
  {
    id: 'core-layout',
    bucket: 'completed',
    area: { en: 'Print', no: 'Trykk', se: 'Prenten' },
    title: {
      en: 'Book, zine & CMYK PDF layout module',
      no: 'Bok-, zine- og CMYK-PDF layoutmodul',
      se: 'Girje-, zine- ja CMYK-PDF láhkasmoduvla',
    },
    description: {
      en: 'Saved publications inside the catalog, collection drag-and-drop, templates, custom backgrounds, and PDF imposition.',
      no: 'Lagrede trykksaker i katalogen, dra-og-slipp fra samlinger, maler, bakgrunner og PDF-utskyting.',
      se: 'Vurkejuvvon prentenbáhpárat katalogas, mállet, iežat duogážat ja PDF-biddjun.',
    },
  },
  {
    id: 'core-ci',
    bucket: 'completed',
    area: { en: 'Releases', no: 'Utgivelser', se: 'Almmuhusat' },
    title: {
      en: 'Automated Linux, Windows & macOS CI builds',
      no: 'Automatiske bygg for Linux, Windows og macOS',
      se: 'Automáhtalaš huksemat Linux, Windows ja macOS várás',
    },
    description: {
      en: 'GitHub Actions builds .deb/.rpm/.AppImage, Windows NSIS, and macOS Universal installers with SHA256SUMS.txt.',
      no: 'GitHub Actions bygger .deb/.rpm/.AppImage, Windows NSIS og macOS-pakker med SHA256SUMS.txt.',
      se: 'GitHub Actions hukse .deb/.rpm/.AppImage, Windows NSIS ja macOS-páhkaid SHA256SUMS.txt vehkiin.',
    },
  },
];
