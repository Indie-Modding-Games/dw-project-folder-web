import { useI18n } from '../i18n/context'
import { usePrefs } from '../state/prefs'
import { Icon } from '../ui/Icon'

/** Light or dark; the choice is kept and picks the CSS tokens. */
export function ThemeToggle() {
  const { t } = useI18n()
  const theme = usePrefs((s) => s.theme)
  const toggle = usePrefs((s) => s.toggleTheme)
  const label = t(theme === 'dark' ? 'ui.themeLight' : 'ui.themeDark')
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
    </button>
  )
}
