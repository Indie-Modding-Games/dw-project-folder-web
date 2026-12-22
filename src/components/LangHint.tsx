import { useEffect, useState } from 'react'
import { LANGS, loadCatalog, translate, type Lang } from '../i18n/types'
import { usePrefs } from '../state/prefs'
import { Icon } from '../ui/Icon'

function browserLang(): Lang | null {
  const code = navigator.language.slice(0, 2).toLowerCase()
  return (LANGS as readonly string[]).includes(code) ? (code as Lang) : null
}

/**
 * Offers the browser's language without redirecting (automatic redirects confuse search engines).
 * It goes away for good once the visitor picks a language or closes it.
 */
export function LangHint() {
  const lang = usePrefs((s) => s.lang)
  const preferredLang = usePrefs((s) => s.preferredLang)
  const setLang = usePrefs((s) => s.setLang)
  const keepLang = usePrefs((s) => s.keepLang)
  // Only after the saved preferences load: the prerendered page never carries it.
  const hydrated = usePrefs((s) => s.hydrated)

  const suggested = hydrated && !preferredLang ? browserLang() : null
  const offered = suggested === lang ? null : suggested
  const [ready, setReady] = useState<Lang | null>(null)
  useEffect(() => {
    if (offered) void loadCatalog(offered).then(() => setReady(offered))
  }, [offered])
  if (!offered || ready !== offered) return null

  return (
    <div className="lang-hint" lang={offered}>
      <div className="container lang-hint-row">
        <Icon name="globe" size={16} />
        <span>{translate(offered, 'ui.langHintText')}</span>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setLang(offered)}>
          {translate(offered, 'ui.langHintSwitch')}
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={keepLang}
          aria-label={translate(offered, 'ui.langHintDismiss')}
        >
          <Icon name="close" size={18} />
        </button>
      </div>
    </div>
  )
}
