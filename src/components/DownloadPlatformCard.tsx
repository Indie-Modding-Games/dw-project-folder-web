import type { Platform } from '../content/downloads'
import { links } from '../content/links'
import type { ResolvedFormat } from '../hooks/useLatestRelease'
import { useI18n } from '../i18n/context'
import { Button } from '../ui/Button'
import { CopyButton } from '../ui/CopyButton'
import { ExternalLink } from '../ui/ExternalLink'
import { Icon } from '../ui/Icon'

export interface DownloadPlatformCardProps {
  platform: Platform
  formats: ResolvedFormat[]
  version: string | null
  /** The visitor's own system: larger and with the only gold button. */
  featured?: boolean
}

/** One platform. Everything technical stays folded; a release without its files links to GitHub. */
export function DownloadPlatformCard({ platform, formats, version, featured }: DownloadPlatformCardProps) {
  const { t, tArr } = useI18n()
  const [main, ...others] = formats
  const firstRun = <p className="download-first">{t(platform.firstRunKey)}</p>
  return (
    <article className={`download${featured ? ' is-featured' : ''}`}>
      <header>
        <Icon name={platform.icon} size={featured ? 40 : 28} />
        <div>
          {featured ? <p className="download-yours">{t('downloads.yourSystem')}</p> : null}
          <h3>{platform.name}</h3>
          {main ? <p className="download-file">{[version, main.label, main.size].filter(Boolean).join(' · ')}</p> : null}
        </div>
      </header>
      {main ? (
        <a className={`btn ${featured ? 'btn-primary' : 'btn-ghost'}`} href={main.url}>
          <Icon name="download" size={18} />
          <span>{t('hero.ctaDownloadFor', { os: platform.name })}</span>
        </a>
      ) : (
        <Button href={links.launcherReleases} external variant="ghost">
          {t('downloads.allFiles')}
        </Button>
      )}
      {featured ? firstRun : null}
      <details>
        <summary>{t('downloads.details')}</summary>
        {featured ? null : firstRun}
        <h4>{t('downloads.requirements')}</h4>
        <ul>
          {tArr(platform.requirementsKey).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {others.map((format) => (
          <p key={format.url}>
            <a className="format-link" href={format.url}>
              <Icon name="download" size={16} />
              {format.label} · {format.size}
            </a>
          </p>
        ))}
        {main ? (
          <>
            <dl className="download-data">
              <dt>{t('downloads.file')}</dt>
              <dd className="mono">{main.fileName}</dd>
              {main.sha256 ? (
                <>
                  <dt>{t('downloads.sha')}</dt>
                  <dd className="mono download-sha">
                    <span>{main.sha256}</span>
                    <CopyButton text={main.sha256} label={t('downloads.sha')} />
                  </dd>
                </>
              ) : null}
            </dl>
            <p>
              <ExternalLink href={links.launcherReleases}>{t('downloads.allFiles')}</ExternalLink>
            </p>
          </>
        ) : null}
      </details>
    </article>
  )
}
