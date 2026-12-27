export interface FilmProfileCatalogEntry {
  id: string;
  manufacturer: string;
  name: string;
  type: 'C-41 Color Negative' | 'ECN-2 Cinema' | 'Black & White' | 'E-6 Reversal';
  iso: number;
  profileVersion: string;
  source: string;
  license: string;
  compatibility: string;
  downloadAvailable: boolean;
  notes: { en: string; no: string; se?: string };
}

// Catalog reflects only real data sources and future-ready placeholders — no fabricated accuracy claims.
export const FILM_PROFILE_CATALOG: FilmProfileCatalogEntry[] = [
  {
    id: 'kodak-ultramax-400',
    manufacturer: 'Kodak',
    name: 'UltraMax 400',
    type: 'C-41 Color Negative',
    iso: 400,
    profileVersion: '2.0 (CC BY 4.0 spectral)',
    source: 'OwlMightyCh/film-scan-calibration (Kodak E-7023)',
    license: 'CC BY 4.0',
    compatibility: 'SKIMRE Negative Lab (RAW linear)',
    downloadAvailable: false,
    notes: {
      en: 'Bundled inside SKIMRE beta for testing. Camera/LED backlight results still depend on calibration.',
      no: 'Inkludert i SKIMRE beta for testing. Resultater på kameraskann avhenger av lyskilde og kalibrering.',
      se: 'Fárus SKIMRE betas geahččaleapmái. Kameraskánnema bohtosat čuvvot čuovgagáldu ja kalibrerema.',
    },
  },
  {
    id: 'kodak-portra-400',
    manufacturer: 'Kodak',
    name: 'Portra 400',
    type: 'C-41 Color Negative',
    iso: 400,
    profileVersion: '2.0 (CC BY 4.0 spectral)',
    source: 'OwlMightyCh/film-scan-calibration (Kodak E-4050)',
    license: 'CC BY 4.0',
    compatibility: 'SKIMRE Negative Lab (RAW linear)',
    downloadAvailable: false,
    notes: {
      en: 'Characteristic D-logE curve bundled in beta. Not a lab-certified ICC profile.',
      no: 'Karakteristisk D-logE-kurve inkludert i beta. Ikke en lab-sertifisert ICC-profil.',
      se: 'Karakteristalaš D-logE-gáđđas fárus betas. Ii leat lab-nannenjuvvon ICC-profiila.',
    },
  },
  {
    id: 'kodak-portra-160',
    manufacturer: 'Kodak',
    name: 'Portra 160',
    type: 'C-41 Color Negative',
    iso: 160,
    profileVersion: '2.0 (CC BY 4.0 spectral)',
    source: 'OwlMightyCh/film-scan-calibration (Kodak E-4051)',
    license: 'CC BY 4.0',
    compatibility: 'SKIMRE Negative Lab (RAW linear)',
    downloadAvailable: false,
    notes: {
      en: 'Characteristic D-logE curve bundled in beta. Under ongoing validation.',
      no: 'Karakteristisk D-logE-kurve inkludert i beta. Under løpende validering.',
      se: 'Karakteristalaš D-logE-gáđđas fárus betas. Joatkka dárkkistumis.',
    },
  },
  {
    id: 'kodak-portra-800',
    manufacturer: 'Kodak',
    name: 'Portra 800',
    type: 'C-41 Color Negative',
    iso: 800,
    profileVersion: '2.0 (CC BY 4.0 spectral)',
    source: 'OwlMightyCh/film-scan-calibration (Kodak E-4040)',
    license: 'CC BY 4.0',
    compatibility: 'SKIMRE Negative Lab (RAW linear)',
    downloadAvailable: false,
    notes: {
      en: 'Characteristic D-logE curve bundled in beta. Under ongoing validation.',
      no: 'Karakteristisk D-logE-kurve inkludert i beta. Under løpende validering.',
      se: 'Karakteristalaš D-logE-gáđđas fárus betas. Joatkka dárkkistumis.',
    },
  },
  {
    id: 'kodak-gold-200',
    manufacturer: 'Kodak',
    name: 'Gold 200',
    type: 'C-41 Color Negative',
    iso: 200,
    profileVersion: '2.0 (CC BY 4.0 spectral)',
    source: 'OwlMightyCh/film-scan-calibration (Kodak E-7022)',
    license: 'CC BY 4.0',
    compatibility: 'SKIMRE Negative Lab (RAW linear)',
    downloadAvailable: false,
    notes: {
      en: 'Characteristic D-logE curve bundled in beta. Under ongoing validation.',
      no: 'Karakteristisk D-logE-kurve inkludert i beta. Under løpende validering.',
      se: 'Karakteristalaš D-logE-gáđđas fárus betas. Joatkka dárkkistumis.',
    },
  },
  {
    id: 'kodak-ektar-100',
    manufacturer: 'Kodak',
    name: 'Ektar 100',
    type: 'C-41 Color Negative',
    iso: 100,
    profileVersion: '2.0 (CC BY 4.0 spectral)',
    source: 'OwlMightyCh/film-scan-calibration (Kodak E-4046)',
    license: 'CC BY 4.0',
    compatibility: 'SKIMRE Negative Lab (RAW linear)',
    downloadAvailable: false,
    notes: {
      en: 'Characteristic D-logE curve bundled in beta. Under ongoing validation.',
      no: 'Karakteristisk D-logE-kurve inkludert i beta. Under løpende validering.',
      se: 'Karakteristalaš D-logE-gáđđas fárus betas. Joatkka dárkkistumis.',
    },
  },
  {
    id: 'fujifilm-superia-400',
    manufacturer: 'Fujifilm',
    name: 'Superia Premium 400',
    type: 'C-41 Color Negative',
    iso: 400,
    profileVersion: '2.0 (CC BY 4.0 spectral)',
    source: 'OwlMightyCh/film-scan-calibration (Fujifilm datasheet)',
    license: 'CC BY 4.0',
    compatibility: 'SKIMRE Negative Lab (RAW linear)',
    downloadAvailable: false,
    notes: {
      en: 'Characteristic D-logE curve bundled in beta. Standalone profile downloads are planned.',
      no: 'Karakteristisk D-logE-kurve inkludert i beta. Separate profilnedlastinger er planlagt.',
      se: 'Karakteristalaš D-logE-gáđđas fárus betas. Sierra profiilaviežžamat leat plánejuvvon.',
    },
  },
  {
    id: 'kodak-vision3-250d',
    manufacturer: 'Kodak',
    name: 'Vision3 250D',
    type: 'ECN-2 Cinema',
    iso: 250,
    profileVersion: '2.0 (CC BY 4.0 spectral)',
    source: 'OwlMightyCh/film-scan-calibration (Kodak datasheet)',
    license: 'CC BY 4.0',
    compatibility: 'SKIMRE Negative Lab (RAW linear)',
    downloadAvailable: false,
    notes: {
      en: 'ECN-2 characteristic curve for reference testing. Results depend on processing and backlight.',
      no: 'ECN-2 karakteristisk kurve for referansetesting. Resultater avhenger av fremkalling og lyskilde.',
      se: 'ECN-2 karakteristalaš gáđđas referánsageahččaleapmái. Bohtosat čuvvot ovddideami ja čuovgagáldu.',
    },
  },
];
