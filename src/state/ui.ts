import { create } from 'zustand'
import type { Picture } from '../content/pictures'
import type { Status } from '../content/status'

/** What the full-size viewer shows. */
export interface ViewerContent {
  title: string
  status?: Status
  pictures: Picture[]
}

interface UiState {
  /** Navigation panel of small screens. */
  menuOpen: boolean
  /** Section currently in view, for the header highlight. */
  activeSection: string | null
  /** True while neither the hero button nor the downloads are on screen. */
  showDownloadShortcut: boolean
  viewer: ViewerContent | null
  viewerIndex: number
  toggleMenu: () => void
  closeMenu: () => void
  setActiveSection: (id: string | null) => void
  setDownloadShortcut: (show: boolean) => void
  openViewer: (content: ViewerContent, index?: number) => void
  stepViewer: (step: 1 | -1) => void
  closeViewer: () => void
}

export const useUi = create<UiState>()((set) => ({
  menuOpen: false,
  activeSection: null,
  showDownloadShortcut: false,
  viewer: null,
  viewerIndex: 0,
  toggleMenu: () => set((s) => ({ menuOpen: !s.menuOpen })),
  closeMenu: () => set({ menuOpen: false }),
  setActiveSection: (id) => set({ activeSection: id }),
  setDownloadShortcut: (show) => set({ showDownloadShortcut: show }),
  openViewer: (viewer, viewerIndex = 0) => set({ viewer, viewerIndex }),
  stepViewer: (step) =>
    set((s) => {
      const count = s.viewer?.pictures.length ?? 1
      return { viewerIndex: (s.viewerIndex + step + count) % count }
    }),
  closeViewer: () => set({ viewer: null }),
}))
