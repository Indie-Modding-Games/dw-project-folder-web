import { useContext, useEffect, useRef } from 'react'
import { LANGUAGES, langFromPath, langPath, loadCatalog, siteRoot, translate } from '../i18n/types'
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
    document.documentElement.lang = LANGUAGES[lang].tag
    document.title = translate(lang, 'meta.title')
    document.querySelector('meta[name="description"]')?.setAttribute('content', translate(lang, 'meta.description'))

    const { pathname, protocol } = window.location
    const path = langPath(lang, siteRoot(pathname))
    // A page opened from the disk cannot rewrite its address; the text changes in place.
    if (protocol !== 'file:' && pathname.replace(/index\.html$/, '') !== path) {
      const url = path + window.location.hash
      if (firstRun.current) history.replaceState(null, '', url)
      else history.pushState(null, '', url)
    }
    firstRun.current = false
  }, [lang])

  useEffect(() => {
    const onPop = () => {
      const lang = langFromPath(window.location.pathname)
      void loadCatalog(lang).then(() => store?.setState({ lang }))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [store])

  return null
}
