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
const GLOBAL_COUNTER_GET = 'https://abacus.jasoncameron.dev/get/anvesh-security/apk-downloads';
const GLOBAL_COUNTER_HIT = 'https://abacus.jasoncameron.dev/hit/anvesh-security/apk-downloads';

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

    Promise.all([
      fetch(GLOBAL_COUNTER_GET)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(GITHUB_RELEASES_URL, { headers: { Accept: 'application/vnd.github+json' } })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]).then(([counterData, releases]: [{ value?: number } | null, GitHubRelease[] | null]) => {
      if (!active) return;

      const directDownloads =
        counterData && typeof counterData.value === 'number' ? counterData.value : 0;

      let githubDownloads = 0;
      let latestTag = DEFAULT_STATS.latestTag;
      let apkSizeMb = DEFAULT_STATS.apkSizeMb;

      if (Array.isArray(releases) && releases.length > 0) {
        for (const release of releases) {
          for (const asset of release.assets ?? []) {
            if (typeof asset.download_count === 'number') {
              githubDownloads += asset.download_count;
            }
          }
        }
        const latest = releases[0];
        latestTag = latest.tag_name || latestTag;
        const apkAsset = latest.assets?.find((a) => a.name?.toLowerCase().endsWith('.apk'));
        if (apkAsset && typeof apkAsset.size === 'number' && apkAsset.size > 0) {
          apkSizeMb = Number((apkAsset.size / (1024 * 1024)).toFixed(2));
        }
      }

      setStats({
        githubDownloads,
        directDownloads,
        totalDownloads: BASE_DOWNLOAD_OFFSET + githubDownloads + directDownloads,
        latestTag,
        apkSizeMb,
      });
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

    fetch(GLOBAL_COUNTER_HIT, { keepalive: true })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { value?: number } | null) => {
        if (data && typeof data.value === 'number') {
          setStats((prev) => ({
            ...prev,
            directDownloads: data.value!,
            totalDownloads: BASE_DOWNLOAD_OFFSET + prev.githubDownloads + data.value!,
          }));
        }
      })
      .catch(() => {
        // non-fatal
      });
  }, []);

  return { stats, trackDownload };
}
