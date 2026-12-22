import logo from '../assets/hero/logo.webp'
import logoSmall from '../assets/hero/logo-640.webp'
import { ClosingScene } from '../components/ClosingScene'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { ThemeToggle } from '../components/ThemeToggle'
import { platforms } from '../content/downloads'
import { footerGroups, socialLinks } from '../content/footer'
import { LOGO_SIZES } from '../content/hero'
import { links } from '../content/links'
import { project } from '../content/project'
import { useLatestRelease } from '../hooks/useLatestRelease'
import { usePlatform } from '../hooks/usePlatform'
import { useI18n } from '../i18n/context'
import { Button } from '../ui/Button'
import { ExternalLink } from '../ui/ExternalLink'
import { Icon } from '../ui/Icon'

/** Last scene of the page: the island at night over the sea, and the links on the water. */
export function SiteFooter() {
  const { t, lang } = useI18n()
  return (
    <footer className="site-footer" id="site-footer">
      <ClosingScene />
      <div className="container">
        <ClosingCopy />
        <div className="footer-map">
          {footerGroups.map(({ titleKey, links: items }) => (
            <nav key={titleKey} aria-label={t(titleKey)}>
              <h3>{t(titleKey)}</h3>
              <ul>
                {items.map(({ labelKey, href }) => {
                  const url = typeof href === 'string' ? href : href(lang)
                  return (
                    <li key={labelKey}>
                      {url.startsWith('#') ? (
                        <a href={url}>{t(labelKey)}</a>
                      ) : (
                        <ExternalLink href={url}>{t(labelKey)}</ExternalLink>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>
          ))}
        </div>
        <ul className="footer-social" aria-label={t('nav.community')}>
          {socialLinks.map(({ icon, name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon name={icon} size={20} />
                {name}
                <span className="visually-hidden"> ({t('ui.external')})</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="footer-bar">
          <div className="footer-tools">
            <LanguageSwitcher />
            <ThemeToggle />
            <a className="footer-up" href="#top">
              <Icon name="up" size={20} />
              {t('footer.backToTop')}
            </a>
          </div>
          <div className="footer-legal">
            <p>{t('footer.disclaimer')}</p>
            <p>{t('footer.byod')}</p>
            <p>
              © {project.year} Indie Modding Games. {t('footer.license')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function ClosingCopy() {
  const { t } = useI18n()
  const { version, isStable, downloads } = useLatestRelease()
  const visitor = usePlatform()
  const own = platforms.find((platform) => platform.id === visitor)
  const file = own ? downloads[own.id][0] : undefined
  return (
    <div className="closing-copy">
      <img
        src={logo}
        srcSet={`${logoSmall} 640w, ${logo} 1040w`}
        sizes={LOGO_SIZES}
        width={1040}
        height={495}
        alt={project.name}
        loading="lazy"
        decoding="async"
      />
      <h2>{t('footer.closing')}</h2>
      <div className="closing-actions">
        <Button href={file?.url ?? '#downloads'} icon="download">
          {own && file ? t('hero.ctaDownloadFor', { os: own.name }) : t('downloads.download')}
        </Button>
        {visitor === 'unsupported' ? (
          <p>{t('downloads.phoneTitle')}</p>
        ) : version ? (
          <p>{t(isStable ? 'downloads.stable' : 'downloads.testingOnly', { version })}</p>
        ) : null}
        <Button href={links.discord} external variant="ghost" icon="discord">
          {t('community.discordCta')}
        </Button>
      </div>
    </div>
  )
}
