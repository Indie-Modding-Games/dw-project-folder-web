import { faq } from '../content/faq'
import { useI18n } from '../i18n/context'
import { SectionTitle } from '../ui/SectionTitle'

/** Preguntas frecuentes: el prerender genera el FAQPage (JSON-LD) desde estas mismas claves. */
export function FaqSection() {
  const { t } = useI18n()
  return (
    <section className="section" id="faq">
      <div className="container faq-layout">
        <SectionTitle
          id="faq"
          eyebrow={t('faq.eyebrow')}
          title={t('faq.title')}
          subtitle={t('faq.subtitle')}
        />
        <div className="faq-list">
          {faq.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>
                <h3>{t(item.q)}</h3>
              </summary>
              <p>{t(item.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
