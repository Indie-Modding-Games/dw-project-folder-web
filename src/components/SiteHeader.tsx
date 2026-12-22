import { useEffect } from 'react'
import logo from '../assets/hero/logo-small.webp'
import { docsUrl, links } from '../content/links'
import { sections } from '../content/navigation'
import { project } from '../content/project'
import { useActiveSection } from '../hooks/useActiveSection'
import { useI18n } from '../i18n/context'
import { useUi } from '../state/ui'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { NewTabMark } from '../ui/NewTabMark'
import { LangHint } from './LangHint'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

const SECTION_IDS = sections.map((section) => section.id)

/** Brand, sections, language and theme. Below the desktop width everything but the brand is a full panel. */
export function SiteHeader() {
  const { t, lang } = useI18n()
  const menuOpen = useUi((s) => s.menuOpen)
  const toggleMenu = useUi((s) => s.toggleMenu)
  const closeMenu = useUi((s) => s.closeMenu)
  const active = useUi((s) => s.activeSection)
  const showDownload = useUi((s) => s.showDownloadShortcut)
  useActiveSection(SECTION_IDS)

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen)
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && closeMenu()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, closeMenu])

  return (
    <header className={`site-header${menuOpen ? ' is-open' : ''}`}>
      <a className="skip-link" href="#content">
        {t('ui.skip')}
      </a>
      <div className="container header-row">
        <a className="brand" href="#top" onClick={closeMenu}>
          <img src={logo} alt={project.name} width={88} height={42} />
        </a>
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-label={t('ui.menu')}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={toggleMenu}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>
        <div id="site-menu" className="site-menu">
          <nav className="site-nav" aria-label={t('ui.sections')}>
            {sections.map(({ id, labelKey }) => (
              <a
                key={id}
                href={`#${id}`}
                className="nav-link"
                aria-current={active === id ? 'location' : undefined}
                onClick={closeMenu}
              >
                {t(labelKey)}
              </a>
            ))}
            <a href={docsUrl(lang)} target="_blank" rel="noopener noreferrer" className="nav-link">
              {t('nav.docs')}
              <NewTabMark />
            </a>
          </nav>
          <div className="header-utils">
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={t('nav.github')}>
              <Icon name="github" size={20} />
            </a>
            <LanguageSwitcher />
            <ThemeToggle />
            <div className="header-download" data-shown={showDownload}>
              <Button href="#downloads" size="sm" icon="download">
                {t('downloads.download')}
              </Button>
            </div>
          </div>
        </div>
      </div>
      <LangHint />
    </header>
  )
}
