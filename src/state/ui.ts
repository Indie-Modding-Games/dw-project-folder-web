import { create } from 'zustand'

interface UiState {
  /** Mobile navigation panel. */
  menuOpen: boolean
  /** Section currently in view, for the header highlight. */
  activeSection: string | null
  toggleMenu: () => void
  closeMenu: () => void
  setActiveSection: (id: string | null) => void
}

export const useUi = create<UiState>()((set) => ({
  menuOpen: false,
  activeSection: null,
  toggleMenu: () => set((s) => ({ menuOpen: !s.menuOpen })),
  closeMenu: () => set({ menuOpen: false }),
  setActiveSection: (id) => set({ activeSection: id }),
}))
