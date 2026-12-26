import { Gallery } from '../components/Gallery'
import { PictureSwitcher } from '../components/PictureSwitcher'
import { StatusBadge } from '../components/StatusBadge'
import { statuses, type Status } from '../content/status'
import { expansions, smallerItems, townHours } from '../content/upcoming'
import { useI18n } from '../i18n/context'
import { SectionTitle } from '../ui/SectionTitle'

const LEGEND: Status[] = ['building', 'design']

/** What is coming, told with pictures. Every item carries its real state. */
export function NextSection() {
  const { t } = useI18n()
  return (
    <section className="section section-alt" id="next">
      <div className="container">
        <SectionTitle title={t('next.title')} subtitle={t('next.subtitle')}>
          <details className="fold">
            <summary>{t('status.legend')}</summary>
            <dl className="legend">
              {LEGEND.map((status) => (
                <div key={status}>
                  <dt>
                    <StatusBadge status={status} />
                  </dt>
                  <dd>{t(statuses[status].meaningKey)}</dd>
                </div>
              ))}
            </dl>
          </details>
        </SectionTitle>

        {expansions.map(({ id, titleKey, bodyKey, status, gallery }) => (
          <article className="expansion" id={id} key={id}>
            <div className="expansion-text">
              <StatusBadge status={status} />
              <h3>{t(titleKey)}</h3>
              <p>{t(bodyKey)}</p>
            </div>
            <Gallery content={{ title: t(titleKey), status, pictures: gallery }} />
          </article>
        ))}

        <div className="town">
          <h3>{t('next.townTitle')}</h3>
          <PictureSwitcher
            title={t('next.townTitle')}
            status="design"
            options={townHours}
            sizes="(min-width: 1200px) 1140px, 94vw"
          />
          <p className="art-note">{t('next.artNote')}</p>
        </div>

        <h3 className="more-title">{t('next.moreTitle')}</h3>
        <ul className="more-list">
          {smallerItems.map(({ titleKey, bodyKey, status }) => (
            <li key={titleKey}>
              <StatusBadge status={status} />
              <h4>{t(titleKey)}</h4>
              <p>{t(bodyKey)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
