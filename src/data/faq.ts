export interface FaqEntry {
  q: { en: string; no: string; se: string };
  a: { en: string; no: string; se: string };
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    q: {
      en: 'Is SKIMRE free to use?',
      no: 'Er SKIMRE gratis å bruke?',
      se: 'Leago SKIMRE nuvttá geavahit?',
    },
    a: {
      en: 'Yes. SKIMRE is currently released as open-source beta software under the MPL-2.0 license with no subscription and no mandatory account.',
      no: 'Ja. SKIMRE gis for øyeblikket ut som åpen kildekode i beta under MPL-2.0-lisensen, uten abonnement eller konto.',
      se: 'Juo. SKIMRE almmuhuvvo rabas gáldokodain beta-veršuvdnan MPL-2.0-liseanssain, almmá diŋgoma dahje kontogáibádusa haga.',
    },
  },
  {
    q: {
      en: 'Does SKIMRE modify my original RAW or negative files?',
      no: 'Endrer SKIMRE originalfilene mine?',
      se: 'Rievdatgo SKIMRE mu álgofiillaid?',
    },
    a: {
      en: 'No. Editing is non-destructive. Original RAW, JPEG, and scanned negative files remain untouched on disk, while edits are stored separately in the catalog and sidecar files.',
      no: 'Nei. All redigering er ikke-destruktiv. Originale RAW-, JPEG- og negativfiler røres aldri; endringer lagres i katalogen og i egne sidecar-filer.',
      se: 'Ii. Buot rievdadeapmi lea ii-bilideaddji. ÁlgoRAW-, JPEG- ja negatiivafiillat eai goassege rievdaduvvo; rievdadusat vurkejuvvojit katalogii ja sidecar-fiillaide.',
    },
  },
  {
    q: {
      en: 'Does SKIMRE upload my photos to the cloud?',
      no: 'Laster SKIMRE opp bildene mine til skyen?',
      se: 'Sáddego SKIMRE mu govaid balvái?',
    },
    a: {
      en: 'No. All image processing, cataloging, optional AI masking, and face recognition run 100% locally on your computer. Anonymous usage statistics are strictly opt-in and off by default.',
      no: 'Nei. All bildebehandling, katalogisering, valgfri AI-masking og ansiktsgjenkjenning skjer 100 % lokalt på maskinen din. Anonym bruksstatistikk er strengt opt-in og avslått som standard.',
      se: 'Ii. Buot govvagieđahallan, katalogiseren, válljemin AI-masken ja ámadajudovddan dáhpáhuvvet 100 % báikkálaččat du dihtoris. Anonyma geavahanstatistihkka lea válljemin ja jáddaduvvon standárdan.',
    },
  },
  {
    q: {
      en: 'Which operating systems are supported?',
      no: 'Hvilke operativsystemer støttes?',
      se: 'Mat operatiivavuogádagat dorjojuvvojit?',
    },
    a: {
      en: 'Beta installers are built automatically for Linux (.deb, .rpm, .AppImage), Windows (x64 NSIS), and macOS (Apple Silicon & Intel). Windows and macOS builds are currently unsigned beta packages.',
      no: 'Betainstallasjonspakker bygges automatisk for Linux (.deb, .rpm, .AppImage), Windows (x64 NSIS) og macOS (Apple Silicon og Intel). Windows- og macOS-byggene er foreløpig usignerte betaversjoner.',
      se: 'Beta-sajáiduhttinpáhkat huksejuvvojit automáhtalaččat Linux (.deb, .rpm, .AppImage), Windows (x64 NSIS) ja macOS (Apple Silicon ja Intel) várás. Windows- ja macOS-páhkat leat dál vuolláičállakeahtes beta-veršuvnnat.',
    },
  },
  {
    q: {
      en: 'Are film profiles lab-calibrated ICC profiles?',
      no: 'Er filmprofilene lab-kalibrerte ICC-profiler?',
      se: 'Leatgo filbmaprofiilat lábbakalibrerejuvvon ICC-profiilat?',
    },
    a: {
      en: 'No. Current Schema v2 D-logE profiles and 3×3 spectral unmixing matrices derive from open CC BY 4.0 data (OwlMightyCh/film-scan-calibration). Real-world results vary with backlight spectrum, processing, and camera sensor.',
      no: 'Nei. Dagens Schema v2 D-logE-profiler og spektrale 3×3-matriser er hentet fra åpne CC BY 4.0-data (OwlMightyCh/film-scan-calibration). Resultatet påvirkes av lyskilde, fremkalling og kamera.',
      se: 'Eai. Dálá Schema v2 D-logE-profiilat ja spektrala 3×3-matriissat bohtet rabas CC BY 4.0-dieđuin (OwlMightyCh/film-scan-calibration). Boađus rievddada čuovgagáldu, ovdánahttima ja kamera mielde.',
    },
  },
  {
    q: {
      en: 'Do I need to understand advanced settings to convert negatives?',
      no: 'Må jeg forstå avanserte innstillinger for å konvertere negativer?',
      se: 'Fertengo áddet viiddiduvvon ásahusaid negatiivaid jorgalit?',
    },
    a: {
      en: 'No. Physics v2 automatically converts ordinary color negatives with natural tones and highlights. Advanced options like Backlight calibration (flat-field), 2-point neutral balance, Grid zone analysis, Lock exposure/contrast, and ColorChecker are optional tools for uneven light tables or tricky rolls — all documented in plain language in the Negative Conversion docs.',
      no: 'Nei. Fysikk v2 konverterer vanlige fargenegativer automatisk med naturlige farger og høylys. Avanserte valg som Kalibrer baklys (flattbilde), 2-punkts gråbalanse, Rutenett farge/lys, Lås lys/kontrast og ColorChecker er valgfrie verktøy for ujevne lysbord eller krevende ruller — alt forklart i detalj i dokumentasjonen.',
      se: 'Ii. Fysihkka v2 konvertere dábálaš ivdnenegatiivaid automáhtalaččat. Viiddiduvvon válljejumit (duogáščuovgga kalibreren, 2-čuoggá ránesbalánsa, ivdneruvtto ja ColorChecker) leat eaktodáhtolaš reaiddut mat leat čilgejuvvon dokumentašuvnnas.',
    },
  },
  {
    q: {
      en: 'How do I report a bug or request a feature?',
      no: 'Hvordan melder jeg en feil eller foreslår en funksjon?',
      se: 'Movt dieđihan meattáhusa dahje evttohan ođđa doaimma?',
    },
    a: {
      en: 'Visit the Community page to open a structured bug report or feature request on GitHub Issues and Discussions. Avoid uploading private photos or sensitive data.',
      no: 'Gå til Fellesskap-siden for å opprette en feilmelding eller et funksjonsforslag via GitHub Issues og Discussions. Unngå å laste opp private bilder eller sensitiv informasjon.',
      se: 'Mana Servodat-siidui ja rahpa meattáhusdieđáhusa dahje evttohusa GitHub Issues ja Discussions bokte. Ale sádde priváhta govaid dahje sensitiiva dieđuid.',
    },
  },
];
