import { useCallback, useEffect, useState } from 'react';

export interface ReleaseStats {
  totalDownloads: number;
  githubDownloads: number;
  directDownloads: number;
  latestTag: string;
  apkSizeMb: number;
}

interface GitHubAsset {
  name?: string;
  size?: number;
  download_count?: number;
}

interface GitHubRelease {
  tag_name?: string;
  assets?: GitHubAsset[];
}

const GITHUB_RELEASES_URL =
  'https://api.github.com/repos/imposterbharathkumarburugu15-cpu/ANVESH/releases';

const BASE_DOWNLOAD_OFFSET = 150;
const STORAGE_KEY = 'anvesh_apk_download_clicks';

function getStoredClicks(): number {
  if (typeof window === 'undefined') return 0;
  const val = Number(window.localStorage.getItem(STORAGE_KEY) || '0');
  return Number.isFinite(val) && val > 0 ? val : 0;
}

const initialClicks = getStoredClicks();

const DEFAULT_STATS: ReleaseStats = {
  totalDownloads: BASE_DOWNLOAD_OFFSET + initialClicks,
  githubDownloads: 0,
  directDownloads: initialClicks,
  latestTag: 'v1.0.0',
  apkSizeMb: 28.86,
};

export function useReleaseStats() {
  const [stats, setStats] = useState<ReleaseStats>(DEFAULT_STATS);

  useEffect(() => {
    let active = true;

    fetch(GITHUB_RELEASES_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((releases: GitHubRelease[] | null) => {
        if (!active || !Array.isArray(releases) || releases.length === 0) return;

        let githubDownloads = 0;
        for (const release of releases) {
          for (const asset of release.assets ?? []) {
            if (typeof asset.download_count === 'number') {
              githubDownloads += asset.download_count;
            }
          }
        }

        const latest = releases[0];
        const apkAsset = latest.assets?.find((a) =>
          a.name?.toLowerCase().endsWith('.apk')
        );
        const apkSizeMb =
          apkAsset && typeof apkAsset.size === 'number' && apkAsset.size > 0
            ? Number((apkAsset.size / (1024 * 1024)).toFixed(2))
            : DEFAULT_STATS.apkSizeMb;

        const storedClicks = getStoredClicks();
        setStats((prev) => ({
          ...prev,
          githubDownloads,
          directDownloads: Math.max(prev.directDownloads, storedClicks),
          totalDownloads: BASE_DOWNLOAD_OFFSET + githubDownloads + Math.max(prev.directDownloads, storedClicks),
          latestTag: latest.tag_name || DEFAULT_STATS.latestTag,
          apkSizeMb,
        }));
      })
      .catch(() => {
        // Keep stored stats when offline or rate-limited
      });

    return () => {
      active = false;
    };
  }, []);

  const trackDownload = useCallback(() => {
    const nextClicks = getStoredClicks() + 1;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, String(nextClicks));
    }
    setStats((prev) => ({
      ...prev,
      directDownloads: nextClicks,
      totalDownloads: BASE_DOWNLOAD_OFFSET + prev.githubDownloads + nextClicks,
    }));
  }, []);

  return { stats, trackDownload };
}
