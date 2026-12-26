import { useEffect, useMemo } from 'react'
import { platforms, type PlatformId } from '../content/downloads'
import { useRelease } from '../state/release'
import { formatVersion, recommended, type ReleaseAsset } from '../state/releaseSource.ts'

export interface ResolvedFormat {
  label: string
  url: string
  fileName: string
  size: string
  sha256: string | null
}

export interface LatestRelease {
  /** Number of the launcher the buttons give. */
  launcher: string | null
  /** Number of the game it installs. */
  version: string | null
  isStable: boolean
  /** Newest test build, when there is one newer than the stable release. */
  testing: { version: string; url: string } | null
  /** Formats of each platform found in the release; empty means the release page is the fallback. */
  downloads: Record<PlatformId, ResolvedFormat[]>
}

const SHA_PREFIX = 'sha256:'

const formatSize = (bytes: number) => `${Math.max(1, Math.round(bytes / (1024 * 1024)))} MB`

function resolve(assets: ReleaseAsset[]): Record<PlatformId, ResolvedFormat[]> {
  const entries = platforms.map(({ id, formats }) => {
    const found = formats.flatMap(({ label, pattern }) => {
      const asset = assets.find((a) => pattern.test(a.name))
      if (!asset) return []
      const sha256 = asset.digest?.startsWith(SHA_PREFIX) ? asset.digest.slice(SHA_PREFIX.length) : null
      return [{ label, url: asset.url, fileName: asset.name, size: formatSize(asset.size), sha256 }]
    })
    return [id, found] as const
  })
  return Object.fromEntries(entries) as Record<PlatformId, ResolvedFormat[]>
}

/** The newest launcher and the game versions: the build snapshot first, the live GitHub answer after. */
export function useLatestRelease(): LatestRelease {
  const releases = useRelease((s) => s.releases)
  const refresh = useRelease((s) => s.refresh)

  useEffect(() => {
    void refresh()
  }, [refresh])

  return useMemo(() => {
    const offered = recommended(releases)
    const { stable, testing } = releases
    return {
      launcher: releases.launcher ? formatVersion(releases.launcher.tag) : null,
      version: offered ? formatVersion(offered.tag) : null,
      isStable: stable !== null,
      testing: stable && testing ? { version: formatVersion(testing.tag), url: testing.url } : null,
      downloads: resolve(releases.launcher?.assets ?? []),
    }
  }, [releases])
}
