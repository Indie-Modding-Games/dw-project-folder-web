import { faqGroups } from '../content/faq'
import { useHashDetails } from '../hooks/useHashDetails'
import { useI18n } from '../i18n/context'
import { Icon } from '../ui/Icon'
import { SectionTitle } from '../ui/SectionTitle'

/** Questions in three groups. The prerender writes the FAQPage data from the same list. */
export function FaqSection() {
  const { t } = useI18n()
  useHashDetails()
  return (
    <section className="section section-alt" id="faq">
      <div className="container">
        <SectionTitle title={t('faq.title')} />
        <div className="faq">
          {faqGroups.map((group) => (
            <div key={group.titleKey}>
              <h3>{t(group.titleKey)}</h3>
              {group.items.map(({ id, q, a }) => (
                <details key={id} id={id}>
                  <summary>
                    <h4>{t(q)}</h4>
                  </summary>
                  <p>{t(a)}</p>
                  <a className="faq-link" href={`#${id}`}>
                    <Icon name="link" size={16} />
                    {t('faq.link')}
                  </a>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
