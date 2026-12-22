import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './app/App'
import { HREFLANG, LANGS, loadCatalog, type Lang } from './i18n/types'
import { createPrefsStore } from './state/prefs'

export { renderHead, renderSitemap } from './seo/head'
export { renderNotFound } from './seo/notFound'
export { HREFLANG, LANGS }

await Promise.all(LANGS.map(loadCatalog))

/** HTML of one language's page; the browser hydrates it with a store built from the URL. */
export function render(lang: Lang): string {
  return renderToString(
    <StrictMode>
      <App store={createPrefsStore(lang)} />
    </StrictMode>,
  )
}
