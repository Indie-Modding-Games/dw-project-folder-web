import { useEffect, useMemo } from 'react'
import { releases, type PlatformId } from '../content/downloads'
import { useRelease, type ReleaseAsset, type ReleaseSnapshot } from '../state/release'

/** Una descarga resuelta para un formato concreto. */
export interface ResolvedFormat {
  label: string
  url: string
  fileName: string
  sizeLabel: string
  /** SHA-256 en hex, si GitHub lo publicó. */
  sha256: string | null
}

/** Resolución de una plataforma: versión del release + todas sus opciones disponibles. */
export interface PlatformResolution {
  versionLabel: string
  formats: ResolvedFormat[]
}

export interface LatestReleaseState {
  /** Sin snapshot ni API: las tarjetas enlazan a la página de releases. */
  resolved: boolean
  releaseUrl: string | null
  byPlatform: Partial<Record<PlatformId, PlatformResolution>>
}

/** Bytes → etiqueta legible en MB (1 MB = 1024² bytes), sin decimales largos. */
function formatSize(bytes: number): string {
  const mb = bytes / (1024 * 1024)
  if (mb >= 100) return `~${Math.round(mb)} MB`
  return `~${mb.toFixed(1)} MB`
}

/** Primera coincidencia entre `patterns` y los assets del release (case-insensitive). */
function matchAsset(assets: ReleaseAsset[], patterns: string[]): ReleaseAsset | undefined {
  for (const source of patterns) {
    const re = new RegExp(source, 'i')
    const asset = assets.find((a) => re.test(a.name))
    if (asset) return asset
  }
  return undefined
}

function resolve(release: ReleaseSnapshot): LatestReleaseState['byPlatform'] {
  const byPlatform: LatestReleaseState['byPlatform'] = {}
  for (const platform of releases) {
    const formats: ResolvedFormat[] = []
    for (const format of platform.formats) {
      const hit = matchAsset(release.assets, format.patterns)
      if (hit) {
        formats.push({
          label: format.label,
          url: hit.url,
          fileName: hit.name,
          sizeLabel: formatSize(hit.size),
          sha256: hit.digest?.startsWith('sha256:') ? hit.digest.slice(7) : null,
        })
      }
    }
    byPlatform[platform.id] = { versionLabel: release.tag, formats }
  }
  return byPlatform
}

/**
 * Resuelve las opciones de launcher de cada plataforma desde el store del release
 * (snapshot del build, refrescado con la API). Sin `if` de SO en la UI.
 */
export function useLatestRelease(): LatestReleaseState {
  const release = useRelease((s) => s.release)
  const refresh = useRelease((s) => s.refresh)

  useEffect(() => {
    void refresh()
  }, [refresh])

  return useMemo(
    () =>
      release
        ? { resolved: true, releaseUrl: release.url, byPlatform: resolve(release) }
        : { resolved: false, releaseUrl: null, byPlatform: {} },
    [release],
  )
}
