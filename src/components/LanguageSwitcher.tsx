import { useI18n } from '../i18n/context'
import { LANGS, type Lang } from '../i18n/types'
import { Icon } from '../ui/Icon'

/** Each language written in itself. */
const NAMES: Record<Lang, string> = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
  ja: '日本語',
  zh: '中文',
  id: 'Bahasa Indonesia',
  ko: '한국어',
}

/** Globe and name over a native select. */
export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  return (
    <label className="lang-switcher">
      <Icon name="globe" size={20} />
      <span className="lang-name" aria-hidden="true">
        {NAMES[lang]}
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
            {NAMES[code]}
          </option>
        ))}
      </select>
    </label>
  )
}
