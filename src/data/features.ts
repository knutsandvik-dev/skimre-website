export type FeatureStatus = 'available' | 'in-development' | 'planned' | 'under-consideration';

export interface FeatureItem {
  id: string;
  status: FeatureStatus;
  category: 'digital' | 'analog' | 'library' | 'print';
  title: { en: string; no: string; se: string };
  summary: { en: string; no: string; se: string };
  details: { en: string; no: string; se: string };
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'raw-engine',
    status: 'available',
    category: 'digital',
    title: {
      en: 'Non-destructive RAW Editing',
      no: 'Ikke-destruktiv RAW-redigering',
      se: 'RáŋkkaRAW-rievdadeapmi (ii-bilideaddji)',
    },
    summary: {
      en: 'Edit RAW files locally with WebGL2 RGBA16F GPU acceleration and LibRaw decoding while leaving original files untouched.',
      no: 'Rediger RAW-filer lokalt med WebGL2 RGBA16F GPU-akselerasjon og LibRaw-dekoding uten å røre originalfilene.',
      se: 'Rievdat RAW-fiillaid báikkálaččat WebGL2 RGBA16F GPU-jođáneami ja LibRaw-dekodema vehkiin, almmá álgofiillaid rievdadeami haga.',
    },
    details: {
      en: '19-pass GPU pipeline covering exposure, white balance, tone curves, HSL, split tone, Lensfun lens correction, sharpening, noise reduction, halation, grain, LUTs, spot healing, and local masks.',
      no: '19-trinns GPU-pipeline med eksponering, hvitbalanse, tonekurver, HSL, split tone, objektivkorrigering (Lensfun), oppskarping, støyfjerning, halasjon, filmkorn, LUT-er, flekkfjerning og lokale masker.',
      se: '19-lávkkát GPU-bargojohtu mas leat čuovgamohkki, vielgisbalánsa, šurvokurvvat, HSL, split tone, objeaktiivakorrekšuvdna (Lensfun), šárpmema, jietnavuoibmádat-geahpideapmi, halašuvdna, filbmariitnit, LUT:at, dieddujávkadeapmi ja báikkálaš maskkat.',
    },
  },
  {
    id: 'library',
    status: 'available',
    category: 'library',
    title: {
      en: 'Local-First Photo Library',
      no: 'Lokalt fotobibliotek',
      se: 'Báikkálaš govvabibliotehka',
    },
    summary: {
      en: 'Organize large archives with SQLite speed, ratings, flags, color labels, keywords, collections, and virtual copies.',
      no: 'Organiser store arkiver i SQLite med stjerner, flagg, fargeetiketter, nøkkelord, samlinger og virtuelle kopier.',
      se: 'Čoaggáde stuorra arkiivvaid SQLite-fárttain, nasttiiguin, leavggaiguin, ivdnemerkaiguin, čoavddasániiguin, čoakkáldagaiguin ja virtuála kopiijaiguin.',
    },
    details: {
      en: 'Supports smart collections, query filtering (ISO, rating, lens, aperture), RAW+JPEG pairing, duplicate detection, burst grouping, and Lightroom catalog import.',
      no: 'Støtter smarte samlinger, søkespørringer (ISO, stjerner, objektiv, blender), RAW+JPEG-par, duplikatsøk, seriestabling og import fra Lightroom-kataloger.',
      se: 'Doarju jierpmálaš čoakkáldagaid, ohcansátnedárkkisteami (ISO, nasttit, objeaktiiva, čuovgaliiggi), RAW+JPEG-bárraid, duplikahttaohcama, ráiddostábeliid ja Lightroom-katalogaid sisafievrrideami.',
    },
  },
  {
    id: 'negative-lab',
    status: 'available',
    category: 'analog',
    title: {
      en: 'Analog Film Negative Lab',
      no: 'Analogt negativ-lab',
      se: 'Analoga filbmanegatiiva-lábba',
    },
    summary: {
      en: 'Guided 6-step conversion with 5 modes for camera-scanned color negatives, black-and-white film, and E-6 slides.',
      no: 'Veiledet 6-stegs konvertering med 5 moduser for kameraskannede fargenegativer, sorthvittfilm og E-6-dias.',
      se: 'Bagadallon 6-lávkkát jorgaleapmi 5 modusiin kamerain skánnejuvvon ivdnenegatiivvaide, čáhppes-vielgis filmmaide ja E-6-diassagovaide.',
    },
    details: {
      en: 'Auto, Film Profile (D-logE + spectral 3×3 unmixing), Calibrated (roll profile), Self-cal., and Physics v2 (float32 density engine with optional flat-field & 2-point neutral). Unified Rust f32 batch export writes ICC-tagged 16-bit TIFF copies.',
      no: 'Auto, Filmprofil (D-logE + spektral 3×3-avblanding), Kalibrert (rullprofil), Egenkalib. og Fysikk v2 (float32 tetthetsmotor med valgfritt flattbilde og 2-punkts nøytral). Enhetlig Rust f32 batch-eksport lager ICC-merkede 16-bit TIFF-kopier.',
      se: 'Auto, Filbmaprofiila (D-logE + spektrala 3×3), Kalibrerejuvvon (rullaprofiila), Ieškalib. ja Fysihkka v2 (float32 suohkadatmohtor mas lea válljemin čuovgagovva ja 2-čuoggá neutrála). Rust f32 olggossádden ráhkada ICC-merkejuvvon 16-bit TIFF-kopiijaid.',
    },
  },
  {
    id: 'film-profiles',
    status: 'in-development',
    category: 'analog',
    title: {
      en: 'Spectral D-logE Film Profiles (Schema v2)',
      no: 'Spektrale D-logE-filmprofiler (Schema v2)',
      se: 'Spektrala D-logE-filbmaprofiilat (Schema v2)',
    },
    summary: {
      en: 'Neutral film conversion using open CC BY 4.0 characteristic curves and per-stock 3×3 dye unmixing matrices.',
      no: 'Nøytral konvertering med åpne CC BY 4.0-kurver og filmspesifikke spektrale 3×3-avblandingsmatriser.',
      se: 'Neutrála jorgaleapmi rabas CC BY 4.0-kurvvaiguin ja filmma mielde spektrala 3×3-matriissaiguin.',
    },
    details: {
      en: 'Covers Kodak UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Fujifilm Superia 400, and Vision3 250D. Model-based spectral approximation — not camera-specific IT8/ColorChecker ICC profiles.',
      no: 'Omfatter Kodak UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Fujifilm Superia 400 og Vision3 250D. Modellbasert spektral tilnærming — ikke kameraspesifikke IT8/ColorChecker-profiler.',
      se: 'Gokčá Kodak UltraMax 400, Portra 160/400/800, Gold 200, Ektar 100, Fujifilm Superia 400 ja Vision3 250D. Modeallavuđot spektrala lahkanupmi — ii leat kameraspesifihkka IT8/ColorChecker-profiila.',
    },
  },
  {
    id: 'ai-local',
    status: 'available',
    category: 'digital',
    title: {
      en: 'Optional Local AI Tools',
      no: 'Valgfrie lokale AI-verktøy',
      se: 'Válljemin báikkálaš AI-neavvut',
    },
    summary: {
      en: 'On-device subject/background masking and face recognition using SHA-256-verified ONNX models — zero cloud uploads.',
      no: 'Lokal motiv-/bakgrunnsmasking og ansiktsgjenkjenning med SHA-256-verifiserte ONNX-modeller — null skyopplasting.',
      se: 'Báikkálaš motiiva-/duogášmasken ja ámadajudovddan SHA-256-dárkkistuvvon ONNX-modeallaiguin — ii mihkkege sáddejuvvo balvái.',
    },
    details: {
      en: 'Models download only when explicitly requested by the user and run entirely locally on your machine.',
      no: 'Modeller lastes kun ned når du velger det selv, og kjører utelukkende lokalt på egen maskin.',
      se: 'Modeallat viežžojit dušše go ieš válljet, ja doibmet dušše du iežat dihtoris.',
    },
  },
  {
    id: 'layout-print',
    status: 'available',
    category: 'print',
    title: {
      en: 'Layout, Books & CMYK PDF',
      no: 'Layout, bøker og CMYK-PDF',
      se: 'Láhkásat, girjjit ja CMYK-PDF',
    },
    summary: {
      en: 'Design photo books, zines, and contact sheets with collections, frames, custom backgrounds, and PDF imposition.',
      no: 'Lag fotobøker, ziner og kontaktark med samlinger, rammer, egne bakgrunner og PDF-utskyting.',
      se: 'Ráhkat govvagirjjiid, zineid ja oktavuohtaárkkaid čoakkáldagaiguin, rámmaiguin, iežat duogážiiguin ja PDF-biddjumiin.',
    },
    details: {
      en: 'Projects are saved inside your catalog so you can curate, arrange, and export print-ready PDFs in one application.',
      no: 'Prosjekter lagres rett i katalogen slik at du kan velge bilder, sette sammen sider og eksportere trykkeklar PDF i én app.',
      se: 'Prošeavttat vurkejuvvojit njuolga katalogii vai sáhtát válljet govaid, ordnet siidduid ja sáddet prentengárvvis PDF ovtta prográmmas.',
    },
  },
  {
    id: 'film-edge-ocr',
    status: 'in-development',
    category: 'analog',
    title: {
      en: 'Film Edge Emulsion Reader',
      no: 'Lesing av filmkant (emulsjon)',
      se: 'Filbmaravdda lohkki (emulšuvdna)',
    },
    summary: {
      en: 'Local reading of film rebate markings to suggest manufacturer and stock name.',
      no: 'Lokal lesing av tekst langs filmkanten for å foreslå produsent og filmtype.',
      se: 'Báikkálaš lohkan teavsttain filbmaravddas vai sáhttá evttohit buvttadeaddji ja filbmašlája.',
    },
    details: {
      en: 'Requires a local Tesseract OCR installation and clearly scanned film rebate borders. Always asks before applying suggestions.',
      no: 'Krever lokalt installert Tesseract OCR og skannet filmkant. Spør alltid før et forslag brukes.',
      se: 'Gáibida báikkálaš Tesseract OCR ja čielgasit skánnejuvvon filbmaravdda. Jearrá álot ovdalgo evttohus geavahuvvo.',
    },
  },
  {
    id: 'color-management',
    status: 'planned',
    category: 'digital',
    title: {
      en: 'Expanded Color Management & Soft-Proofing',
      no: 'Utvidet fargestyring og soft-proofing',
      se: 'Viiddiduvvon ivdnestivren ja soft-proofing',
    },
    summary: {
      en: 'Expanded ICC output workflows, paper simulation, and out-of-gamut warnings for print preparation.',
      no: 'Utvidede ICC-utdata, papirsimulering og varsel for farger utenfor trykk-omfanget.',
      se: 'Viiddiduvvon ICC-olggossádden, bábirsimulereapmi ja várrehus ivnniide mat leat prentenviiddodaga olggobealde.',
    },
    details: {
      en: 'Planned as part of strengthening the bridge between RAW developing and print/layout output.',
      no: 'Planlagt for å styrke samspillet mellom RAW-redigering og trykk/layout.',
      se: 'Plánejuvvon nannet ovttasbarggu RAW-rievdadeami ja prentema/láhkasa gaskka.',
    },
  },
  {
    id: 'code-signing',
    status: 'planned',
    category: 'digital',
    title: {
      en: 'Signed Windows & macOS Installers',
      no: 'Signerte Windows- og macOS-bygg',
      se: 'Vuolláičállon Windows- ja macOS-páhkat',
    },
    summary: {
      en: 'Code-signed and notarized builds to eliminate SmartScreen and Gatekeeper warnings during installation.',
      no: 'Kodesignerte og notariserte installasjonspakker som fjerner SmartScreen- og Gatekeeper-advarsler.',
      se: 'Kodavuolláičállon páhkat mat jávkadit SmartScreen- ja Gatekeeper-várrehusaid sajáiduhttima oktavuođas.',
    },
    details: {
      en: 'Unsigned beta builds are already compiled automatically in CI for Linux, Windows, and macOS (Apple Silicon & Intel).',
      no: 'Usignerte betabygg kompileres allerede automatisk i CI for Linux, Windows og macOS (Apple Silicon og Intel).',
      se: 'Vuolláičállakeahtes beta-páhkat huksejuvvojit jo automáhtalaččat CI:s Linux, Windows ja macOS (Apple Silicon ja Intel) várás.',
    },
  },
  {
    id: 'commercial',
    status: 'under-consideration',
    category: 'library',
    title: {
      en: 'Optional Supporter / Commercial Editions',
      no: 'Valgfrie støtte-/proffutgaver',
      se: 'Válljemin doarjja-/ámmátveršuvnnat',
    },
    summary: {
      en: 'Evaluating sustainable funding options without locking user catalogs or forcing subscriptions.',
      no: 'Vurderer bærekraftige modeller uten låsing av bildekataloger eller tvungne abonnement.',
      se: 'Árvvoštallá bissovaš ruhtadeami almmá katalogaid lohkkema dahje bággejuvvon diŋgoma haga.',
    },
    details: {
      en: 'No licensing server, account requirement, or payment system is implemented today.',
      no: 'Det er ingen lisensserver, konto eller betalingsløsning implementert i dag.',
      se: 'Ii leat liseansaserver, kontogáibádus dahje máksinortnet odne.',
    },
  },
];

export const STATUS_LABELS: Record<FeatureStatus, { en: string; no: string; se: string }> = {
  available: { en: 'Available', no: 'Tilgjengelig', se: 'Oažžumis' },
  'in-development': { en: 'In Development', no: 'Under utvikling', se: 'Ovdánahttojuvvo' },
  planned: { en: 'Planned', no: 'Planlagt', se: 'Plánejuvvon' },
  'under-consideration': { en: 'Under Consideration', no: 'Til vurdering', se: 'Árvvoštallamis' },
};
