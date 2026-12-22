import { Gallery } from '../components/Gallery'
import { PictureButton } from '../components/PictureButton'
import { PictureSwitcher } from '../components/PictureSwitcher'
import { StatusBadge } from '../components/StatusBadge'
import { statuses, type Status } from '../content/status'
import { expansions, looks, smallerItems, titleHours, titleScreen, townHours, worldMap } from '../content/upcoming'
import { useI18n } from '../i18n/context'
import { SectionTitle } from '../ui/SectionTitle'

const LEGEND: Status[] = ['testing', 'building', 'design']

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
      </div>

      <article className="world-map">
        <PictureButton
          className="world-map-picture"
          picture={worldMap.picture}
          sizes="(min-width: 700px) 100vw, 640px"
          content={{ title: t(worldMap.titleKey), status: worldMap.status, pictures: [worldMap.picture] }}
        />
        <div className="container world-map-text">
          <StatusBadge status={worldMap.status} />
          <h3>{t(worldMap.titleKey)}</h3>
          <p>{t(worldMap.bodyKey)}</p>
          <p className="world-map-hint">{t('next.mapPan')}</p>
        </div>
      </article>

      <div className="container">
        <div className="looks">
          <article className="look look-title">
            <PictureSwitcher
              title={t(titleScreen.titleKey)}
              status={titleScreen.status}
              options={titleHours}
              sizes="(min-width: 1000px) 640px, 94vw"
            />
            <div className="look-text">
              <StatusBadge status={titleScreen.status} />
              <h3>{t(titleScreen.titleKey)}</h3>
              <p>{t(titleScreen.bodyKey)}</p>
            </div>
          </article>
          {looks.map(({ titleKey, bodyKey, status, picture }) => (
            <article className="look" key={titleKey}>
              <PictureButton
                picture={picture}
                sizes="(min-width: 1000px) 460px, 94vw"
                content={{ title: t(titleKey), status, pictures: [picture] }}
              />
              <div className="look-text">
                <StatusBadge status={status} />
                <h3>{t(titleKey)}</h3>
                <p>{t(bodyKey)}</p>
              </div>
            </article>
          ))}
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
