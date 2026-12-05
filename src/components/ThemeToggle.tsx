import { useI18n } from '../i18n/context'
import { usePrefs } from '../state/prefs'
import { Icon } from '../ui/Icon'

/** Conmutador claro/oscuro (persistido; selecciona los tokens CSS). */
export function ThemeToggle() {
  const { t } = useI18n()
  const theme = usePrefs((s) => s.theme)
  const toggle = usePrefs((s) => s.toggleTheme)
  const label = t(theme === 'dark' ? 'ui.themeLight' : 'ui.themeDark')
  return (
    <button type="button" className="switcher-item icon-btn" onClick={toggle} aria-label={label} title={label}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
    </button>
  )
}
