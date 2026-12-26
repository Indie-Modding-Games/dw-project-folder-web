import { DownloadPlatformCard } from '../components/DownloadPlatformCard'
import { platforms, steps } from '../content/downloads'
import { useLatestRelease } from '../hooks/useLatestRelease'
import { usePlatform } from '../hooks/usePlatform'
import { useI18n } from '../i18n/context'
import { CopyButton } from '../ui/CopyButton'
import { ExternalLink } from '../ui/ExternalLink'
import { Icon } from '../ui/Icon'
import { SectionTitle } from '../ui/SectionTitle'

/** The visitor's system first; without a known system the four cards weigh the same. */
export function DownloadsSection() {
  const { t } = useI18n()
  const { launcher, version, isStable, testing, downloads } = useLatestRelease()
  const visitor = usePlatform()
  const own = platforms.find((platform) => platform.id === visitor)
  const others = platforms.filter((platform) => platform !== own)

  return (
    <section className="section section-alt" id="downloads">
      <div className="container">
        <SectionTitle title={t('downloads.title')} subtitle={t('downloads.subtitle')}>
          {launcher ? (
            <p className="downloads-version">
              <Icon name="check" size={18} />
              Launcher {launcher}
            </p>
          ) : null}
        </SectionTitle>

        <div className="downloads-disc">
          <Icon name="disc" size={44} />
          <div>
            <h3>{t('downloads.discTitle')}</h3>
            <p>{t('downloads.discBody')}</p>
          </div>
        </div>

        {visitor === 'unsupported' ? (
          <div className="downloads-phone">
            <div>
              <h3>{t('downloads.phoneTitle')}</h3>
              <p>{t('downloads.phoneBody')}</p>
            </div>
            <CopyButton text={window.location.href.split('#')[0]} label={t('downloads.copyLink')} labelled />
          </div>
        ) : null}

        {own ? (
          <>
            <DownloadPlatformCard platform={own} formats={downloads[own.id]} version={launcher} featured />
            <h3 className="downloads-others">{t('downloads.otherSystems')}</h3>
          </>
        ) : null}
        <div className={`downloads-grid${own ? '' : ' is-even'}`}>
          {others.map((platform) => (
            <DownloadPlatformCard key={platform.id} platform={platform} formats={downloads[platform.id]} version={launcher} />
          ))}
        </div>

        <ol className="steps">
          {steps.map(({ titleKey, bodyKey }) => (
            <li key={titleKey}>
              <h3>{t(titleKey)}</h3>
              <p>{t(bodyKey)}</p>
            </li>
          ))}
        </ol>

        <div className="downloads-foot">
          <p>{t('downloads.note')}</p>
          {version ? <p>{t(isStable ? 'downloads.stable' : 'downloads.testingOnly', { version })}</p> : null}
          {testing ? (
            <p>
              <strong>{t('downloads.testingTitle')}</strong> {t('downloads.testingBody')}{' '}
              <ExternalLink href={testing.url}>{t('downloads.testingCta', { version: testing.version })}</ExternalLink>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
