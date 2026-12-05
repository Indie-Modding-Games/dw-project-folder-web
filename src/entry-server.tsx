import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './app/App'
import { HREFLANG, LANGS, langPath, type Lang } from './i18n/types'
import { createPrefsStore } from './state/prefs'

export { renderHead, renderSitemap } from './seo/head'
export { HREFLANG, LANGS, langPath }

/** HTML de la página de un idioma; el cliente lo hidrata con un store creado desde la URL. */
export function render(lang: Lang): string {
  return renderToString(
    <StrictMode>
      <App store={createPrefsStore(lang)} />
    </StrictMode>,
  )
}
