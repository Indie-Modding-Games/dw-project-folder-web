import { useContext, useEffect, useRef } from 'react'
import { HREFLANG, langFromPath, langPath, translate } from '../i18n/types'
import { PrefsContext, usePrefs } from '../state/prefs'

/** Mirrors the prefs store onto <html>, the title, the description and the URL. */
export function DocumentSync() {
  const store = useContext(PrefsContext)
  const lang = usePrefs((s) => s.lang)
  const theme = usePrefs((s) => s.theme)
  const firstRun = useRef(true)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = HREFLANG[lang]
    document.title = translate(lang, 'meta.title')
    document.querySelector('meta[name="description"]')?.setAttribute('content', translate(lang, 'meta.description'))

    const path = langPath(lang)
    if (window.location.pathname !== path) {
      const url = path + window.location.hash
      if (firstRun.current) history.replaceState(null, '', url)
      else history.pushState(null, '', url)
    }
    firstRun.current = false
  }, [lang])

  useEffect(() => {
    const onPop = () => store?.setState({ lang: langFromPath(window.location.pathname) })
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [store])

  return null
}
