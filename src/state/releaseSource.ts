import { links } from '../content/links.ts'

/**
 * Which launcher the site offers and which game version it names. The build script (scripts/sync-release.mjs, plain Node)
 * and the page at runtime share this file, so it keeps to erasable TypeScript and full imports.
 */

export interface ReleaseAsset {
  name: string
  size: number
  url: string
  /** `sha256:<hex>` when GitHub computed it. */
  digest?: string
}

export interface ReleaseSnapshot {
  tag: string
  url: string
  publishedAt: string
  /** Launcher installers only. */
  assets: ReleaseAsset[]
}

export interface ReleaseSet {
  /** The newest launcher, what every download button gives. */
  launcher: ReleaseSnapshot | null
  /** The newest game, the one the launcher downloads. */
  game: ReleaseSnapshot | null
}

interface GhRelease {
  tag_name: string
  html_url: string
  draft: boolean
  published_at: string | null
  created_at: string
  assets: { name: string; size: number; browser_download_url: string; digest?: string | null }[]
}

const LAUNCHER_ASSET = /^dwe-launcher.*(?<!\.sig)$/

function toSnapshot(release: GhRelease): ReleaseSnapshot {
  return {
    tag: release.tag_name,
    url: release.html_url,
    publishedAt: release.published_at ?? release.created_at,
    assets: release.assets
      .filter((a) => LAUNCHER_ASSET.test(a.name))
      .map((a) => ({
        name: a.name,
        size: a.size,
        url: a.browser_download_url,
        ...(a.digest ? { digest: a.digest } : {}),
      })),
  }
}

/** `/latest` leaves out drafts and withdrawn versions (marked as prereleases); 404 while there is none. */
async function getJson<T>(url: string, headers: Record<string, string>): Promise<T | null> {
  const res = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json', ...headers },
  })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)
  return (await res.json()) as T
}

export async function fetchReleases(headers: Record<string, string> = {}): Promise<ReleaseSet> {
  const [launcher, game] = await Promise.all([
    getJson<GhRelease>(`${links.launcherApi}/latest`, headers),
    getJson<GhRelease>(`${links.releaseApi}/latest`, headers),
  ])
  return { launcher: launcher ? toSnapshot(launcher) : null, game: game ? toSnapshot(game) : null }
}

/** `v0.9.0-preview.1210` → `0.9.0.1210`, the number the launcher shows. */
export function formatVersion(tag: string): string {
  const match = /^v?(\d+\.\d+\.\d+)-[a-z]+\.(\d+)$/i.exec(tag)
  return match ? `${match[1]}.${match[2]}` : tag.replace(/^v/, '')
}
