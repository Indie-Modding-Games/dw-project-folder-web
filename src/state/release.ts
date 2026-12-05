import { create } from 'zustand'
import { latestRelease } from '../content/release.generated'
import { links } from '../content/links'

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
  assets: ReleaseAsset[]
}

interface GhRelease {
  tag_name: string
  html_url: string
  draft: boolean
  published_at: string | null
  created_at: string
  assets: { name: string; size: number; browser_download_url: string; digest?: string | null }[]
}

export type ReleaseStatus = 'idle' | 'loading' | 'ready' | 'error'

interface ReleaseState {
  /** Build-time snapshot first, replaced by the live API answer once it arrives. */
  release: ReleaseSnapshot | null
  status: ReleaseStatus
  refresh: () => Promise<void>
}

function toSnapshot(list: GhRelease[]): ReleaseSnapshot | null {
  const latest = list
    .filter((r) => !r.draft)
    .sort((a, b) => Date.parse(b.published_at ?? b.created_at) - Date.parse(a.published_at ?? a.created_at))[0]
  if (!latest) return null
  return {
    tag: latest.tag_name,
    url: latest.html_url,
    publishedAt: latest.published_at ?? latest.created_at,
    assets: latest.assets
      .filter((a) => !a.name.endsWith('.sig'))
      .map((a) => ({ name: a.name, size: a.size, url: a.browser_download_url, digest: a.digest ?? undefined })),
  }
}

export const useRelease = create<ReleaseState>()((set, get) => ({
  release: latestRelease,
  status: 'idle',
  refresh: async () => {
    // One request per page load; a failure leaves the snapshot in place and allows a retry.
    if (get().status === 'loading' || get().status === 'ready') return
    set({ status: 'loading' })
    try {
      const res = await fetch(`${links.releaseApi}?per_page=10`, {
        headers: { Accept: 'application/vnd.github+json' },
      })
      if (!res.ok) throw new Error(`GitHub API ${res.status}`)
      const live = toSnapshot((await res.json()) as GhRelease[])
      set((s) => ({ release: live ?? s.release, status: 'ready' }))
    } catch {
      set({ status: 'error' })
    }
  },
}))
