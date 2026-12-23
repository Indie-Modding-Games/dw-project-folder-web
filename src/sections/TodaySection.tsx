import { PictureButton } from '../components/PictureButton'
import { PictureSwitcher } from '../components/PictureSwitcher'
import { StatusBadge } from '../components/StatusBadge'
import { launcherPicture, skins, storyPicture, todayFeatures } from '../content/today'
import { useI18n } from '../i18n/context'
import { LANGUAGES } from '../i18n/types'
import { Icon } from '../ui/Icon'
import { IllustrationLabel } from '../ui/IllustrationLabel'
import { PictureImage } from '../ui/PictureImage'
import { SectionTitle } from '../ui/SectionTitle'

/** What the stable release does today. */
export function TodaySection() {
  const { t } = useI18n()
  return (
    <section className="section" id="today">
      <div className="container">
        <SectionTitle title={t('today.title')} subtitle={t('today.subtitle')}>
          <StatusBadge status="available" />
        </SectionTitle>
        <div className="mosaic">
          <article className="tile tile-story">
            <PictureImage picture={storyPicture} sizes="(min-width: 1000px) 720px, 94vw" />
            <IllustrationLabel />
            <div className="tile-text">
              <h3>{t('today.storyTitle')}</h3>
              <p>{t('today.storyBody')}</p>
            </div>
          </article>

          <article className="tile tile-languages">
            <h3>{t('today.languagesTitle')}</h3>
            <p>{t('today.languagesBody')}</p>
            <details className="fold">
              <summary>{t('today.languagesAll')}</summary>
              <ul className="language-list">
                {Object.values(LANGUAGES).map(({ tag, name }) => (
                  <li key={tag} lang={tag}>
                    {name}
                  </li>
                ))}
              </ul>
            </details>
          </article>

          <article className="tile tile-launcher">
            <PictureButton
              picture={launcherPicture}
              sizes="(min-width: 1000px) 560px, 94vw"
              content={{ title: t('today.launcherTitle'), status: 'available', pictures: [launcherPicture] }}
            />
            <div className="tile-text">
              <h3>{t('today.launcherTitle')}</h3>
              <p>{t('today.launcherBody')}</p>
            </div>
          </article>

          <article className="tile tile-skins">
            <PictureSwitcher
              title={t('today.skinsTitle')}
              status="available"
              options={skins}
              sizes="(min-width: 1000px) 560px, 94vw"
            />
            <div className="tile-text">
              <h3>{t('today.skinsTitle')}</h3>
              <p>{t('today.skinsBody')}</p>
            </div>
          </article>
        </div>
        <ul className="features">
          {todayFeatures.map(({ icon, titleKey, bodyKey }) => (
            <li key={titleKey}>
              <Icon name={icon} size={24} />
              <div>
                <h3>{t(titleKey)}</h3>
                <p>{t(bodyKey)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
