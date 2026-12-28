// Central site configuration — update URLs & integration endpoints here without touching templates.
export const SITE = {
  name: 'SKIMRE',
  license: 'MPL-2.0',
  author: 'Knut Sandvik',
  githubRepo: 'https://github.com/knutsandvik-dev/kornrom',
  releasesRepo: 'knutsandvik-dev/kornrom',
  discussionsUrl: 'https://github.com/knutsandvik-dev/kornrom/discussions',
  issuesUrl: 'https://github.com/knutsandvik-dev/kornrom/issues',
  projectsUrl: 'https://github.com/knutsandvik-dev/kornrom/projects',
  websiteRepo: 'https://github.com/knutsandvik-dev/skimre-website',
  contactEmail: 'knut@sandvik.bz',
  // External integration endpoints (leave empty until configured; UI never fakes success).
  integrations: {
    brevoFormAction: 'https://badcaa3d.sibforms.com/serve/MUIFAPmsLBAv12yAUaTTeSLANVagiFcguo7qmVrXobueqIqFXLNqWFW6SgaLuDB3yrN2KXx9mp0CZo9ZWkDxPp2UPOBShQ98Z7l7KSFusBwNCP7QbwbPhgN-jxjDIdh1pCCqW_iUyzoklmUoV1KeKVW6SNAVNjZLYLvn5J_aV6in8Lfhns411qixSeVQ5kquevC9uiI0lYIeyOccSQ==',
    betaFormEndpoint: 'https://badcaa3d.sibforms.com/serve/MUIFAGOloJjOGnx_BKeWE9stlio4yN7pPSvBxGqsluW6j1oy4Poke1aFzGo06OPDTbvQKN0PhRFtscwGV8NYJfmiyyDBC0jz02to2popbjV4UzIL7Oyn1RnUd3m5YWUdPmrNiggCdIHf2mhZYGQnD0DEPQ3R6YiOvkKJI9zy1Gnz0N6PG296XctgGwGK6zKaJ-g2cbAH0i6602FwHQ==',
    contactFormEndpoint: '', // e.g. secure form backend endpoint
    analyticsProvider: 'umami' as 'none' | 'plausible' | 'umami',
    analyticsDomain: '249b084c-2c69-4e8e-aaa9-19e8d2f13108',
    analyticsSrc: 'https://cloud.umami.is/script.js',
  },
} as const;

export const REPO_BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path || path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${REPO_BASE}${clean}`;
}
