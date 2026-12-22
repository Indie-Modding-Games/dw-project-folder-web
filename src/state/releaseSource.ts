import { links } from '../content/links.ts'

/**
 * Which engine releases the site offers. The build script (scripts/sync-release.mjs, plain Node)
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
  /** Launcher installers only: the launcher downloads the game itself. */
  assets: ReleaseAsset[]
}

export interface ReleaseSet {
  stable: ReleaseSnapshot | null
  /** Newest test build, only when it is newer than the stable release. */
  testing: ReleaseSnapshot | null
}

interface GhRelease {
  tag_name: string
  html_url: string
  draft: boolean
  prerelease: boolean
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

/** `/latest` is the newest release that is not a prerelease, or 404 while there is none. */
async function getJson<T>(path: string, headers: Record<string, string>): Promise<T | null> {
  const res = await fetch(links.releaseApi + path, {
    headers: { Accept: 'application/vnd.github+json', ...headers },
  })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)
  return (await res.json()) as T
}

export async function fetchReleases(headers: Record<string, string> = {}): Promise<ReleaseSet> {
  const [latest, recent] = await Promise.all([
    getJson<GhRelease>('/latest', headers),
    getJson<GhRelease[]>('?per_page=5', headers),
  ])
  const stable = latest ? toSnapshot(latest) : null
  const testing = (recent ?? [])
    .filter((r) => r.prerelease && !r.draft)
    .map(toSnapshot)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))[0]
  const isNewer = testing && (!stable || Date.parse(testing.publishedAt) > Date.parse(stable.publishedAt))
  return { stable, testing: isNewer ? testing : null }
}

/** What the download buttons offer: the stable release or, until there is one, the newest test build. */
export const recommended = ({ stable, testing }: ReleaseSet): ReleaseSnapshot | null => stable ?? testing

/** `v0.9.0-preview.1210` → `0.9.0.1210`, the number the launcher shows. */
export function formatVersion(tag: string): string {
  const match = /^v?(\d+\.\d+\.\d+)-[a-z]+\.(\d+)$/i.exec(tag)
  return match ? `${match[1]}.${match[2]}` : tag.replace(/^v/, '')
}
