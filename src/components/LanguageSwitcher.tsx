import { useI18n } from '../i18n/context'
import { LANGS, type Lang } from '../i18n/types'
import { Icon } from '../ui/Icon'

/** Nombre de cada idioma escrito en sí mismo (estándar en selectores). */
const NAMES: Record<Lang, string> = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
  ja: '日本語',
  zh: '中文',
  id: 'Bahasa Indonesia',
  ko: '한국어',
}

/** Selector de idioma compacto: globo + dropdown nativo accesible. */
export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  return (
    <label className="switcher lang-switcher">
      <Icon name="globe" size={16} />
      <span className="lang-code" aria-hidden="true">
        {lang.toUpperCase()}
      </span>
      <select
        className="lang-select"
        aria-label={t('ui.language')}
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
      >
        {LANGS.map((code) => (
          <option key={code} value={code}>
            {NAMES[code]}
          </option>
        ))}
      </select>
    </label>
  )
}
