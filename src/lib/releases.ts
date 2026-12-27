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
  pendingBeta?: ReleaseInfo | null;
  releases: ReleaseInfo[];
}

export function describeAsset(name: string, lang: 'en' | 'no' | 'se'): string {
  const n = name.toLowerCase();
  const isNo = lang === 'no';
  const isSe = lang === 'se';
  if (n.endsWith('.deb')) return 'Linux · Debian / Ubuntu (.deb)';
  if (n.endsWith('.rpm')) return 'Linux · Fedora / RHEL (.rpm)';
  if (n.endsWith('.appimage')) return isNo ? 'Linux · Portabel (.AppImage)' : isSe ? 'Linux · Guoddehahtti (.AppImage)' : 'Linux · Portable (.AppImage)';
  if (n.endsWith('.exe')) return isNo ? 'Windows · 64-bit installasjon (.exe)' : isSe ? 'Windows · 64-bit sajáiduhttin (.exe)' : 'Windows · 64-bit installer (.exe)';
  if (n.includes('aarch64') && n.endsWith('.dmg')) return 'macOS · Apple Silicon (.dmg)';
  if (n.includes('x64') && n.endsWith('.dmg')) return 'macOS · Intel (.dmg)';
  if (n.includes('aarch64') && n.endsWith('.app.tar.gz')) return isNo ? 'macOS · Apple Silicon (arkivering)' : isSe ? 'macOS · Apple Silicon (arkiiva)' : 'macOS · Apple Silicon (archive)';
  if (n.includes('x64') && n.endsWith('.app.tar.gz')) return isNo ? 'macOS · Intel (arkivering)' : isSe ? 'macOS · Intel (arkiiva)' : 'macOS · Intel (archive)';
  if (n.includes('sha256sums')) return isNo ? 'Verifisering · SHA-256-sjekksummer' : isSe ? 'Dárkkisteapmi · SHA-256-sjekksummat' : 'Verification · SHA-256 checksums';
  return name;
}

export const RELEASES: ReleaseManifest = releaseData as ReleaseManifest;

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function formatDate(iso: string, lang: 'en' | 'no' | 'se'): string {
  if (!iso) return '—';
  try {
    const loc = lang === 'no' ? 'nb-NO' : lang === 'se' ? 'se-NO' : 'en-GB';
    return new Intl.DateTimeFormat(loc, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
