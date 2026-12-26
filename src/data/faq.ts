export interface FaqEntry {
  q: { en: string; no: string };
  a: { en: string; no: string };
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    q: { en: 'Is SKIMRE free to use?', no: 'Er SKIMRE gratis å bruke?' },
    a: {
      en: 'Yes. SKIMRE is currently released as open-source beta software under the MPL-2.0 license with no subscription and no mandatory account.',
      no: 'Ja. SKIMRE gis for øyeblikket ut som åpen kildekode i beta under MPL-2.0-lisensen, uten abonnement eller konto.',
    },
  },
  {
    q: { en: 'Does SKIMRE modify my original RAW or negative files?', no: 'Endrer SKIMRE originalfilene mine?' },
    a: {
      en: 'No. Editing is non-destructive. Original RAW, JPEG, and scanned negative files remain untouched on disk, while edits are stored separately in the catalog and sidecar files.',
      no: 'Nei. All redigering er ikke-destruktiv. Originale RAW-, JPEG- og negativfiler røres aldri; endringer lagres i katalogen og i egne sidecar-filer.',
    },
  },
  {
    q: { en: 'Does SKIMRE upload my photos to the cloud?', no: 'Laster SKIMRE opp bildene mine til skyen?' },
    a: {
      en: 'No. All image processing, cataloging, optional AI masking, and face recognition run 100% locally on your computer. Anonymous usage statistics are strictly opt-in and off by default.',
      no: 'Nei. All bildebehandling, katalogisering, valgfri AI-masking og ansiktsgjenkjenning skjer 100 % lokalt på maskinen din. Anonym bruksstatistikk er strengt opt-in og avslått som standard.',
    },
  },
  {
    q: { en: 'Which operating systems are supported?', no: 'Hvilke operativsystemer støttes?' },
    a: {
      en: 'Beta installers are built automatically for Linux (.deb, .rpm, .AppImage), Windows (x64 NSIS), and macOS (Apple Silicon & Intel). Windows and macOS builds are currently unsigned beta packages.',
      no: 'Betainstallasjonspakker bygges automatisk for Linux (.deb, .rpm, .AppImage), Windows (x64 NSIS) og macOS (Apple Silicon og Intel). Windows- og macOS-byggene er foreløpig usignerte betaversjoner.',
    },
  },
  {
    q: { en: 'Are film profiles lab-calibrated ICC profiles?', no: 'Er filmprofilene lab-kalibrerte ICC-profiler?' },
    a: {
      en: 'No. Current D-logE profiles are derived from open CC BY 4.0 datasheet curves (OwlMightyCh/film-scan-calibration) and are labeled experimental. Real-world results vary with backlight spectrum, processing, and camera sensor.',
      no: 'Nei. Dagens D-logE-profiler er hentet fra åpne CC BY 4.0-kurvedata (OwlMightyCh/film-scan-calibration) og er merket som eksperimentelle. Resultatet påvirkes av lyskilde, fremkalling og kamera.',
    },
  },
  {
    q: { en: 'How do I report a bug or request a feature?', no: 'Hvordan melder jeg en feil eller foreslår en funksjon?' },
    a: {
      en: 'Visit the Community page to open a structured bug report or feature request on GitHub Issues and Discussions. Avoid uploading private photos or sensitive data.',
      no: 'Gå til Fellesskap-siden for å opprette en feilmelding eller et funksjonsforslag via GitHub Issues og Discussions. Unngå å laste opp private bilder eller sensitiv informasjon.',
    },
  },
];
