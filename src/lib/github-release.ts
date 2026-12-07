export interface ReleaseAssetInfo {
  name: string;
  url: string;
  sigUrl?: string;
  sizeLabel: string;
}

export interface CriptReleaseData {
  tag: string;
  version: string;
  publishedAt: string;
  releaseUrl: string;
  updaterJsonUrl: string;
  windowsExe: ReleaseAssetInfo;
  windowsMsi: ReleaseAssetInfo;
  linuxDeb: ReleaseAssetInfo;
  linuxRpm: ReleaseAssetInfo;
  linuxAppImage: ReleaseAssetInfo;
}

interface GitHubApiAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubApiRelease {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubApiAsset[];
}

const FALLBACK_RELEASE: CriptReleaseData = {
  tag: 'v0.1.0',
  version: '0.1.0',
  publishedAt: '2026-12-07T21:06:40Z',
  releaseUrl: 'https://github.com/aaronlomas/cript/releases/tag/v0.1.0',
  updaterJsonUrl: 'https://github.com/aaronlomas/cript/releases/latest/download/latest.json',
  windowsExe: {
    name: 'Cript_0.1.0_x64-setup.exe',
    url: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript_0.1.0_x64-setup.exe',
    sigUrl: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript_0.1.0_x64-setup.exe.sig',
    sizeLabel: '6.0 MB',
  },
  windowsMsi: {
    name: 'Cript_0.1.0_x64_en-US.msi',
    url: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript_0.1.0_x64_en-US.msi',
    sigUrl: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript_0.1.0_x64_en-US.msi.sig',
    sizeLabel: '8.6 MB',
  },
  linuxDeb: {
    name: 'Cript_0.1.0_amd64.deb',
    url: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript_0.1.0_amd64.deb',
    sigUrl: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript_0.1.0_amd64.deb.sig',
    sizeLabel: '11.1 MB',
  },
  linuxRpm: {
    name: 'Cript-0.1.0-1.x86_64.rpm',
    url: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript-0.1.0-1.x86_64.rpm',
    sigUrl: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript-0.1.0-1.x86_64.rpm.sig',
    sizeLabel: '11.1 MB',
  },
  linuxAppImage: {
    name: 'Cript_0.1.0_amd64.AppImage',
    url: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript_0.1.0_amd64.AppImage',
    sigUrl: 'https://github.com/aaronlomas/cript/releases/download/v0.1.0/Cript_0.1.0_amd64.AppImage.sig',
    sizeLabel: '85.3 MB',
  },
};

/* Formatea el tamaño en megabytes */
function formatMegabytes(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/* Busca un binario y su firma .sig dentro de los assets del release */
function pickAsset(
  assets: GitHubApiAsset[],
  matcher: (name: string) => boolean,
  fallback: ReleaseAssetInfo
): ReleaseAssetInfo {
  const binary = assets.find((item) => !item.name.endsWith('.sig') && matcher(item.name));
  if (!binary) return fallback;

  const sig = assets.find((item) => item.name === `${binary.name}.sig`);
  return {
    name: binary.name,
    url: binary.browser_download_url,
    sigUrl: sig?.browser_download_url,
    sizeLabel: formatMegabytes(binary.size),
  };
}

let cachedReleasePromise: Promise<CriptReleaseData> | null = null;

/* Obtiene los datos de la ultima release publicada en GitHub en tiempo de build */
export function getLatestCriptRelease(): Promise<CriptReleaseData> {
  if (cachedReleasePromise) return cachedReleasePromise;

  cachedReleasePromise = (async () => {
    try {
      const response = await fetch('https://api.github.com/repos/aaronlomas/cript/releases/latest', {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'cript-web-astro',
        },
        signal: AbortSignal.timeout(5000),
      });

      if (!response.ok) return FALLBACK_RELEASE;

      const data = (await response.json()) as GitHubApiRelease;
      const assets = Array.isArray(data.assets) ? data.assets : [];
      if (assets.length === 0) return FALLBACK_RELEASE;

      const tag = data.tag_name ?? FALLBACK_RELEASE.tag;
      const updater = assets.find((item) => item.name === 'latest.json');

      return {
        tag,
        version: tag.replace(/^v/, ''),
        publishedAt: data.published_at ?? FALLBACK_RELEASE.publishedAt,
        releaseUrl: data.html_url ?? FALLBACK_RELEASE.releaseUrl,
        updaterJsonUrl: updater?.browser_download_url ?? FALLBACK_RELEASE.updaterJsonUrl,
        windowsExe: pickAsset(assets, (n) => n.endsWith('.exe'), FALLBACK_RELEASE.windowsExe),
        windowsMsi: pickAsset(assets, (n) => n.endsWith('.msi'), FALLBACK_RELEASE.windowsMsi),
        linuxDeb: pickAsset(assets, (n) => n.endsWith('.deb'), FALLBACK_RELEASE.linuxDeb),
        linuxRpm: pickAsset(assets, (n) => n.endsWith('.rpm'), FALLBACK_RELEASE.linuxRpm),
        linuxAppImage: pickAsset(assets, (n) => n.endsWith('.AppImage'), FALLBACK_RELEASE.linuxAppImage),
      };
    } catch {
      return FALLBACK_RELEASE;
    }
  })();

  return cachedReleasePromise;
}

