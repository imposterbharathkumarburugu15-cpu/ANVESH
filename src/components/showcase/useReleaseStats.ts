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

const DEFAULT_STATS: ReleaseStats = {
  totalDownloads: BASE_DOWNLOAD_OFFSET,
  githubDownloads: 0,
  directDownloads: 0,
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

        setStats((prev) => ({
          ...prev,
          githubDownloads,
          totalDownloads: BASE_DOWNLOAD_OFFSET + githubDownloads + prev.directDownloads,
          latestTag: latest.tag_name || DEFAULT_STATS.latestTag,
          apkSizeMb,
        }));
      })
      .catch(() => {
        // Keep default stats when offline or rate-limited
      });

    return () => {
      active = false;
    };
  }, []);

  const trackDownload = useCallback(() => {
    setStats((prev) => ({
      ...prev,
      directDownloads: prev.directDownloads + 1,
      totalDownloads: prev.totalDownloads + 1,
    }));
  }, []);

  return { stats, trackDownload };
}
