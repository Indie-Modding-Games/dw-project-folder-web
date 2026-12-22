import { roadmap, versionParts } from '../content/roadmap'
import { useI18n } from '../i18n/context'
import { Icon } from '../ui/Icon'
import { SectionTitle } from '../ui/SectionTitle'

/** Closed steps, the current one and what follows, plus how to read a version number. */
export function RoadmapSection() {
  const { t } = useI18n()
  return (
    <section className="section" id="roadmap">
      <div className="container">
        <SectionTitle title={t('roadmap.title')} subtitle={t('roadmap.subtitle')} />
        <ol className="road">
          {roadmap.map(({ state, whenKey, titleKey, bodyKey }) => (
            <li key={titleKey} data-state={state} aria-current={state === 'now' ? 'step' : undefined}>
              <span className="road-mark" aria-hidden="true">
                {state === 'done' ? <Icon name="check" size={16} /> : null}
              </span>
              <p className="road-when">{t(whenKey)}</p>
              <h3>{t(titleKey)}</h3>
              <p>{t(bodyKey)}</p>
            </li>
          ))}
        </ol>
        <div className="version">
          <h3>{t('roadmap.versionTitle')}</h3>
          <dl className="version-parts" aria-label={t('roadmap.versionExample')}>
            {versionParts.map(({ value, nameKey, meaningKey }) => (
              <div key={nameKey}>
                <dt>
                  <span className="version-number">{value}</span> {t(nameKey)}
                </dt>
                <dd>{t(meaningKey)}</dd>
              </div>
            ))}
          </dl>
          <p className="version-note">{t('roadmap.versionNote')}</p>
        </div>
      </div>
    </section>
  )
}
