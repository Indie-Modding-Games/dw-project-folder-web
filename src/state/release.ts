import { create } from 'zustand'
import { releaseSnapshot } from '../content/release.generated'
import { fetchReleases, type ReleaseSet } from './releaseSource.ts'

export type ReleaseStatus = 'idle' | 'loading' | 'ready' | 'error'

interface ReleaseState {
  /** Build-time snapshot first, replaced by the live API answer once it arrives. */
  releases: ReleaseSet
  status: ReleaseStatus
  refresh: () => Promise<void>
}

export const useRelease = create<ReleaseState>()((set, get) => ({
  releases: releaseSnapshot,
  status: 'idle',
  refresh: async () => {
    // Once per page load; a failure leaves the snapshot in place and allows a retry.
    if (get().status === 'loading' || get().status === 'ready') return
    set({ status: 'loading' })
    try {
      const live = await fetchReleases()
      set((s) => ({ releases: live.stable || live.testing ? live : s.releases, status: 'ready' }))
    } catch {
      set({ status: 'error' })
    }
  },
}))
