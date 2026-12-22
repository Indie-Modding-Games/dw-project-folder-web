import { StatusBadge } from '../components/StatusBadge'
import { expansions } from '../content/upcoming'
import { useI18n } from '../i18n/context'
import { PictureImage } from '../ui/PictureImage'

/** First thing under the hero: the three expansions as pictures, each one a link to its block. */
export function ExpansionStrip() {
  const { t } = useI18n()
  return (
    <nav className="strip" aria-label={t('next.title')}>
      <div className="strip-track" data-bleed>
        {expansions.map(({ id, titleKey, status, gallery }) => (
          <a key={id} className="strip-item" href={`#${id}`}>
            <PictureImage picture={gallery[0]} sizes="(min-width: 760px) 32vw, 78vw" decorative />
            <span className="strip-label">
              <strong>{t(titleKey)}</strong>
              <StatusBadge status={status} overlay />
            </span>
          </a>
        ))}
      </div>
    </nav>
  )
}
