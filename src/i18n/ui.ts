export type Lang = 'en' | 'no';

export const UI = {
  en: {
    siteTitle: 'SKIMRE — Photography, thoughtfully developed.',
    siteDesc: 'A local-first desktop photography platform uniting non-destructive RAW editing, analog film negative conversion, cataloging, and print layout.',
    nav: {
      home: 'Home',
      features: 'Features',
      analog: 'Analog',
      download: 'Download',
      development: 'Roadmap',
      community: 'Community',
      docs: 'Docs',
      betaCta: 'Join Beta',
      langSwitch: 'Norsk',
      themeLight: 'Light theme',
      themeDark: 'Dark theme',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      skipToContent: 'Skip to main content',
    },
    hero: {
      eyebrow: 'Active Open-Source Beta · Local-First · MPL-2.0',
      title: 'SKIMRE',
      tagline: 'Photography, thoughtfully developed.',
      intro: 'A calm, local-first photography environment uniting modern RAW developing, library cataloging, camera-scanned analog negative conversion, and print layout — built with Tauri, Rust, and TypeScript.',
      primaryCta: 'Register for Beta Updates',
      secondaryCta: 'Explore Latest Beta',
      statusNote: 'Unsigned public beta builds available for Linux, Windows & macOS via GitHub Releases.',
      imgAlt: 'Misty Norwegian fjord at dawn photographed with calm dark slate water and warm horizon light',
    },
    footer: {
      tagline: 'Digital precision meets analog darkroom craft. Built locally without subscriptions or cloud lock-in.',
      colProduct: 'Product',
      colResources: 'Resources',
      colLegal: 'Legal & Contact',
      news: 'News',
      newsletter: 'Newsletter',
      beta: 'Beta Program',
      faq: 'FAQ',
      contact: 'Contact',
      press: 'Press Kit',
      privacy: 'Privacy Policy',
      terms: 'Terms & Notices',
      copyright: '© 2026 Knut Sandvik · Licensed under MPL-2.0',
      legalDraftNote: 'Legal documents are editable drafts pending formal legal review.',
    },
    compare: {
      beforeLabel: 'Color Negative (Illustrative)',
      afterLabel: 'Converted Positive (Illustrative)',
      ariaLabel: 'Before and after analog film conversion comparison slider',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Close fullscreen',
      disclaimer: 'Illustrative photograph simulating an orange-masked C-41 negative and converted positive — not an exported app screenshot.',
    },
    common: {
      learnMore: 'Learn more',
      viewAll: 'View all',
      statusLegend: 'Feature status guide',
      backHome: 'Back to Home',
    },
  },
  no: {
    siteTitle: 'SKIMRE — Et nytt perspektiv på fotografi.',
    siteDesc: 'En lokal fotoplattform som forener ikke-destruktiv RAW-redigering, analog negativkonvertering, katalogisering og trykkeklar layout.',
    nav: {
      home: 'Hjem',
      features: 'Funksjoner',
      analog: 'Analog',
      download: 'Last ned',
      development: 'Veikart',
      community: 'Fellesskap',
      docs: 'Dokumentasjon',
      betaCta: 'Bli med i beta',
      langSwitch: 'English',
      themeLight: 'Lyst tema',
      themeDark: 'Mørkt tema',
      menuOpen: 'Åpne meny',
      menuClose: 'Lukk meny',
      skipToContent: 'Hopp til hovedinnhold',
    },
    hero: {
      eyebrow: 'Aktiv åpen kildekode-beta · Lokalt først · MPL-2.0',
      title: 'SKIMRE',
      tagline: 'Et nytt perspektiv på fotografi.',
      intro: 'Et rolig og lokalt mørkerom som forener moderne RAW-redigering, bildekatalog, kameraskannet negativkonvertering og trykkeklar layout — bygget med Tauri, Rust og TypeScript.',
      primaryCta: 'Meld interesse for beta',
      secondaryCta: 'Se siste betaversjon',
      statusNote: 'Usignerte offentlige betabygg for Linux, Windows og macOS via GitHub Releases.',
      imgAlt: 'Tåkete norsk fjord ved daggry med stille mørkt vann og varmt horisontlys',
    },
    footer: {
      tagline: 'Digital presisjon møter analogt mørkeromshåndverk. Lokalt bygget uten abonnement eller skylåsing.',
      colProduct: 'Produkt',
      colResources: 'Ressurser',
      colLegal: 'Personvern og kontakt',
      news: 'Nyheter',
      newsletter: 'Nyhetsbrev',
      beta: 'Betaprogram',
      faq: 'Spørsmål og svar',
      contact: 'Kontakt',
      press: 'Pressepakke',
      privacy: 'Personvern',
      terms: 'Vilkår og merknader',
      copyright: '© 2026 Knut Sandvik · Lisensiert under MPL-2.0',
      legalDraftNote: 'Juridiske tekster er redigerbare utkast som krever formell gjennomgang.',
    },
    compare: {
      beforeLabel: 'Fargenegativ (illustrativt)',
      afterLabel: 'Konvertert positiv (illustrativt)',
      ariaLabel: 'Før- og etter-sammenligning av analog filmkonvertering',
      fullscreen: 'Fullskjerm',
      exitFullscreen: 'Lukk fullskjerm',
      disclaimer: 'Illustrativt fotografi som simulerer et oransjemasket C-41-negativ og konvertert positiv — ikke et skjermbilde fra appen.',
    },
    common: {
      learnMore: 'Les mer',
      viewAll: 'Se alle',
      statusLegend: 'Forklaring på statuser',
      backHome: 'Tilbake til forsiden',
    },
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const path = url.pathname.replace(import.meta.env.BASE_URL, '/');
  return path === '/no' || path.startsWith('/no/') ? 'no' : 'en';
}

export function alternatePath(url: URL): string {
  const rawBase = import.meta.env.BASE_URL.replace(/\/$/, '');
  const stripped = rawBase && url.pathname.startsWith(rawBase)
    ? url.pathname.slice(rawBase.length) || '/'
    : url.pathname;
  if (stripped === '/no' || stripped.startsWith('/no/')) {
    const rest = stripped.slice(3) || '/';
    return `${rawBase}${rest}`;
  }
  return `${rawBase}/no${stripped === '/' ? '/' : stripped}`;
}
