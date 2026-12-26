import releaseData from '../data/releases.generated.json';

export interface ReleaseAsset {
  name: string;
  size: number;
  downloadUrl: string;
  platform: 'windows' | 'linux' | 'macos' | 'checksum' | 'other';
}

export interface ReleaseInfo {
  tag: string;
  name: string;
  prerelease: boolean;
  publishedAt: string;
  htmlUrl: string;
  body: string;
  assets: ReleaseAsset[];
}

export interface ReleaseManifest {
  repo: string;
  source: string;
  fetchedAt: string;
  latestStable: ReleaseInfo | null;
  latestBeta: ReleaseInfo | null;
  releases: ReleaseInfo[];
}

export const RELEASES: ReleaseManifest = releaseData as ReleaseManifest;

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function formatDate(iso: string, lang: 'en' | 'no'): string {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat(lang === 'no' ? 'nb-NO' : 'en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
