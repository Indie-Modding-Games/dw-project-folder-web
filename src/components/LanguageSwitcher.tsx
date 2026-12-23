import { useI18n } from '../i18n/context'
import { LANGS, LANGUAGES, type Lang } from '../i18n/types'
import { Icon } from '../ui/Icon'

/** Globe and name over a native select. */
export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  return (
    <label className="lang-switcher">
      <Icon name="globe" size={20} />
      <span className="lang-name" aria-hidden="true">
        {LANGUAGES[lang].name}
      </span>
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
            {LANGUAGES[code].name}
          </option>
        ))}
      </select>
    </label>
  )
}
