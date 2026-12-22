import logo from '../assets/hero/logo.webp'
import logoSmall from '../assets/hero/logo-640.webp'
import { LOGO_SIZES } from '../content/hero'
import { useHourChange } from '../hooks/useHourChange'
import { useI18n } from '../i18n/context'
import { Button } from '../ui/Button'

/** The island follows the visitor's hour: index.html sets `data-hour` before paint and the CSS picks the picture. */
export function HeroSection() {
  const { t } = useI18n()
  const { leaving, clear } = useHourChange()
  return (
    <section className="hero" id="top">
      <div className="hero-art" aria-hidden="true">
        {leaving ? <div key={leaving} className="hero-leaving" data-hour={leaving} onAnimationEnd={clear} /> : null}
        <div className="hero-bits">
          {Array.from({ length: 7 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
      </div>
      <div className="container hero-row">
        <img
          className="hero-logo"
          src={logo}
          srcSet={`${logoSmall} 640w, ${logo} 1040w`}
          sizes={LOGO_SIZES}
          width={1040}
          height={495}
          alt={t('hero.logoAlt')}
          fetchPriority="high"
        />
        <div className="hero-copy">
          <h1>
            <span className="visually-hidden">Digimon Project Folder: </span>
            {t('hero.title')}
          </h1>
          <div className="hero-actions">
            <Button id="hero-download" href="#downloads" icon="download">
              {t('hero.ctaDownload')}
            </Button>
            <Button href="#media" variant="ghost" icon="play" className="hero-watch">
              {t('hero.ctaWatch')}
            </Button>
          </div>
          <p className="hero-note">{t('hero.note')}</p>
        </div>
      </div>
    </section>
  )
}
