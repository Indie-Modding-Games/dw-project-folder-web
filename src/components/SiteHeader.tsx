import { useEffect } from 'react'
import logo from '../assets/logo.svg'
import { links } from '../content/links'
import { project } from '../content/project'
import { useActiveSection } from '../hooks/useActiveSection'
import { useI18n } from '../i18n/context'
import { useUi } from '../state/ui'
import { Badge } from '../ui/Badge'
import { Icon } from '../ui/Icon'
import { LangHint } from './LangHint'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

const NAV = [
  { id: 'downloads', key: 'nav.downloads' },
  { id: 'improvements', key: 'nav.improvements' },
  { id: 'media', key: 'nav.media' },
  { id: 'community', key: 'nav.community' },
  { id: 'donate', key: 'nav.donate' },
  { id: 'faq', key: 'nav.faq' },
] as const

const SECTION_IDS = NAV.map((item) => item.id)

/** Barra superior fija: marca, anclas, utilidades y, en móvil, el menú desplegable. */
export function SiteHeader() {
  const { t } = useI18n()
  const menuOpen = useUi((s) => s.menuOpen)
  const toggleMenu = useUi((s) => s.toggleMenu)
  const closeMenu = useUi((s) => s.closeMenu)
  const active = useUi((s) => s.activeSection)
  useActiveSection(SECTION_IDS)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, closeMenu])

  return (
    <header className={`site-header${menuOpen ? ' is-open' : ''}`}>
      <div className="container header-row">
        <a className="brand" href="#top" onClick={closeMenu}>
          <img className="brand-logo" src={logo} alt="" width={30} height={30} />
          <span className="brand-name">{project.name}</span>
          <Badge tone="warn">{t('brand.beta')}</Badge>
        </a>
        <nav id="site-nav" className="site-nav" aria-label={t('ui.sections')}>
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${active === item.id ? ' is-active' : ''}`}
              aria-current={active === item.id ? 'location' : undefined}
              onClick={closeMenu}
            >
              {t(item.key)}
            </a>
          ))}
          <a href={links.docs} target="_blank" rel="noopener noreferrer" className="nav-link">
            {t('nav.docs')}
            <Icon name="external" size={13} />
          </a>
        </nav>
        <div className="header-utils">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="switcher-item icon-btn header-github"
            aria-label={t('nav.github')}
          >
            <Icon name="github" size={17} />
          </a>
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="switcher-item icon-btn menu-btn"
            aria-label={t('ui.menu')}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={toggleMenu}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </div>
      <LangHint />
    </header>
  )
}
