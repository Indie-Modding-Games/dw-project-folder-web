import { createContext, useContext } from 'react'
import { useStore } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createStore } from 'zustand/vanilla'
import { loadCatalog, type Lang } from '../i18n/types'

export type Theme = 'dark' | 'light'

export interface PrefsState {
  /** Language of the page being shown; the URL decides it (/, /en/, /pt/…). */
  lang: Lang
  theme: Theme
  /** Language the visitor picked; null until they choose one. Sends `/` to that page. */
  preferredLang: Lang | null
  /** True once saved prefs were read (client only, after hydration). */
  hydrated: boolean
  setLang: (lang: Lang) => void
  /** Keeps the current language as the choice (dismisses the language hint). */
  keepLang: () => void
  toggleTheme: () => void
}

/** Read before paint by the inline script in index.html. Keep both in sync. */
export const PREFS_KEY = 'dwe-prefs'

/**
 * One store per page render: the prerender builds one per language and the client builds
 * one from the URL, so server and client agree during hydration. Saved prefs load after it.
 */
export function createPrefsStore(lang: Lang) {
  const store = createStore<PrefsState>()(
    persist(
      (set, get) => ({
        lang,
        theme: 'dark',
        preferredLang: null,
        hydrated: false,
        setLang: (next) => void loadCatalog(next).then(() => set({ lang: next, preferredLang: next })),
        keepLang: () => set({ preferredLang: get().lang }),
        toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
      }),
      {
        name: PREFS_KEY,
        storage: createJSONStorage(() => localStorage),
        partialize: ({ theme, preferredLang }) => ({ theme, preferredLang }),
        skipHydration: true,
        onRehydrateStorage: () => () => store.setState({ hydrated: true }),
      },
    ),
  )
  return store
}

export type PrefsStore = ReturnType<typeof createPrefsStore>

export const PrefsContext = createContext<PrefsStore | null>(null)

export function usePrefs<T>(selector: (state: PrefsState) => T): T {
  const store = useContext(PrefsContext)
  if (!store) throw new Error('usePrefs needs a PrefsContext provider')
  return useStore(store, selector)
}
