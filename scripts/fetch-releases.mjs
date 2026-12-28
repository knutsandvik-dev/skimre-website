// Build-time fetcher for public SKIMRE GitHub Releases.
// Never exposes tokens or private repo assets. Degrades gracefully offline.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outFile = path.join(rootDir, 'src', 'data', 'releases.generated.json');
const snapshotFile = path.join(rootDir, 'src', 'data', 'releases.snapshot.json');

const REPO = process.env.PUBLIC_RELEASES_REPO || 'knutsandvik-dev/kornrom';
const API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=100`;

function parseAssetPlatform(name) {
  const n = name.toLowerCase();
  if (n.endsWith('.exe') || n.endsWith('.msi')) return 'windows';
  if (n.endsWith('.deb') || n.endsWith('.rpm') || n.endsWith('.appimage')) return 'linux';
  if (n.endsWith('.dmg') || n.endsWith('.app.tar.gz')) return 'macos';
  if (n.includes('sha256sums')) return 'checksum';
  return 'other';
}

function compareSemverDesc(a, b) {
  const parse = (tag) => {
    const m = String(tag || '').replace(/^v/, '').match(/^(\d+)\.(\d+)\.(\d+)(?:-([a-zA-Z]+)\.?(\d+)?)?/);
    if (!m) return null;
    return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] ? 0 : 1, m[5] ? Number(m[5]) : 0];
  };
  const pa = parse(a.tag);
  const pb = parse(b.tag);
  if (pa && pb) {
    for (let i = 0; i < pa.length; i++) {
      if (pb[i] !== pa[i]) return pb[i] - pa[i];
    }
    return 0;
  }
  const ta = Date.parse(a.publishedAt || '') || 0;
  const tb = Date.parse(b.publishedAt || '') || 0;
  return tb - ta;
}

function normalize(rawReleases, source) {
  const platformOrder = { linux: 0, windows: 1, macos: 2, checksum: 3, other: 4 };
  const releases = (Array.isArray(rawReleases) ? rawReleases : [])
    .filter((r) => !r.draft)
    .map((r) => ({
      tag: r.tag_name,
      name: r.name || r.tag_name,
      prerelease: Boolean(r.prerelease),
      publishedAt: r.published_at || r.created_at || '',
      htmlUrl: r.html_url,
      body: typeof r.body === 'string' ? r.body.slice(0, 6000) : '',
      assets: (Array.isArray(r.assets) ? r.assets : [])
        .map((a) => ({
          name: a.name,
          size: Number(a.size || 0),
          downloadUrl: a.browser_download_url,
          platform: parseAssetPlatform(a.name),
        }))
        .sort((a, b) => (platformOrder[a.platform] - platformOrder[b.platform]) || a.name.localeCompare(b.name)),
    }))
    .sort(compareSemverDesc);

  const hasCompletePlatforms = (r) => {
    const p = new Set(r.assets.map((a) => a.platform));
    return p.has('linux') && p.has('windows') && p.has('macos') && p.has('checksum');
  };
  const hasMultiPlatforms = (r) => {
    const p = new Set(r.assets.map((a) => a.platform));
    return p.has('linux') && p.has('windows');
  };

  const isPre = (r) => r.prerelease || /-(alpha|beta|rc)\b/i.test(String(r.tag || ''));
  const stables = releases.filter((r) => !isPre(r));
  const latestStable = stables.find((r) => r.assets.length > 0) || stables[0] || null;
  const betas = releases.filter(isPre);
  const latestBeta =
    betas.find(hasCompletePlatforms) ||
    betas.find(hasMultiPlatforms) ||
    betas.find((r) => r.assets.length > 0) ||
    betas[0] ||
    null;
  const newestBeta = betas[0] || null;
  return {
    repo: REPO,
    source,
    fetchedAt: new Date().toISOString(),
    latestStable,
    latestBeta,
    pendingBeta: newestBeta && latestBeta && newestBeta.tag !== latestBeta.tag ? newestBeta : null,
    releases,
  };
}

async function run() {
  if (process.env.SKIP_RELEASE_FETCH !== '1') {
    try {
      const headers = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'skimre-website-build',
      };
      if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch(API_URL, { headers, signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const normalized = normalize(json, 'github-api');
      await fs.writeFile(outFile, JSON.stringify(normalized, null, 2) + '\n', 'utf8');
      console.log(`[fetch-releases] Updated ${normalized.releases.length} releases from ${REPO}`);
      return;
    } catch (err) {
      console.warn(`[fetch-releases] Live fetch skipped (${err?.message || err}); trying snapshot fallback.`);
    }
  }

  try {
    const raw = await fs.readFile(snapshotFile, 'utf8');
    const normalized = normalize(JSON.parse(raw), 'snapshot');
    await fs.writeFile(outFile, JSON.stringify(normalized, null, 2) + '\n', 'utf8');
    console.log(`[fetch-releases] Using snapshot (${normalized.releases.length} releases).`);
  } catch {
    const empty = normalize([], 'empty');
    await fs.writeFile(outFile, JSON.stringify(empty, null, 2) + '\n', 'utf8');
    console.warn('[fetch-releases] No snapshot found; wrote empty release manifest.');
  }
}

run();
