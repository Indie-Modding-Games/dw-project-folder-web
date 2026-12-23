import { useEffect, useState } from 'react'
import { matchLang } from '../i18n/detect'
import { LANGS, LANGUAGES, loadCatalog, translate, type Lang } from '../i18n/types'
import { usePrefs } from '../state/prefs'
import { Icon } from '../ui/Icon'

/**
 * On a page of another language, offers the one the visitor picked before or, without a choice, the browser's.
 * Only the root page redirects (index.html), so shared links open as they are. Closing it keeps this page's language.
 */
export function LangHint() {
  const lang = usePrefs((s) => s.lang)
  const preferredLang = usePrefs((s) => s.preferredLang)
  const setLang = usePrefs((s) => s.setLang)
  const keepLang = usePrefs((s) => s.keepLang)
  // Only after the saved preferences load: the prerendered page never carries it.
  const hydrated = usePrefs((s) => s.hydrated)

  const suggested = hydrated ? (preferredLang ?? (matchLang(navigator.languages, LANGS) as Lang | null)) : null
  const offered = suggested === lang ? null : suggested
  const [ready, setReady] = useState<Lang | null>(null)
  useEffect(() => {
    if (offered) void loadCatalog(offered).then(() => setReady(offered))
  }, [offered])
  if (!offered || ready !== offered) return null

  return (
    <div className="lang-hint" lang={LANGUAGES[offered].tag}>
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
