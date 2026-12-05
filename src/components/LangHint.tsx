import { LANGS, translate, type Lang } from '../i18n/types'
import { usePrefs } from '../state/prefs'
import { Icon } from '../ui/Icon'

function browserLang(): Lang | null {
  const code = navigator.language.slice(0, 2).toLowerCase()
  return (LANGS as readonly string[]).includes(code) ? (code as Lang) : null
}

/**
 * Ofrece el idioma del navegador sin redirigir (las redirecciones automáticas por idioma
 * confunden a los buscadores). Desaparece al elegir o cerrar, y no vuelve.
 */
export function LangHint() {
  const lang = usePrefs((s) => s.lang)
  const preferredLang = usePrefs((s) => s.preferredLang)
  const setLang = usePrefs((s) => s.setLang)
  const keepLang = usePrefs((s) => s.keepLang)
  // Solo tras cargar las preferencias guardadas: el HTML prerenderizado no la lleva.
  const hydrated = usePrefs((s) => s.hydrated)

  const suggested = hydrated && !preferredLang ? browserLang() : null
  if (!suggested || suggested === lang) return null

  return (
    <div className="lang-hint" lang={suggested}>
      <div className="container lang-hint-row">
        <Icon name="globe" size={16} />
        <span>{translate(suggested, 'ui.langHintText')}</span>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setLang(suggested)}>
          {translate(suggested, 'ui.langHintSwitch')}
        </button>
        <button
          type="button"
          className="icon-btn lang-hint-close"
          onClick={keepLang}
          aria-label={translate(suggested, 'ui.langHintDismiss')}
        >
          <Icon name="close" size={16} />
        </button>
      </div>
    </div>
  )
}
