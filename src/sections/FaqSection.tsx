import { useI18n } from '../i18n/context'
import { SectionTitle } from '../ui/SectionTitle'

const QUESTIONS = [
  { q: 'faq.q1', a: 'faq.a1' },
  { q: 'faq.q2', a: 'faq.a2' },
  { q: 'faq.q3', a: 'faq.a3' },
  { q: 'faq.q4', a: 'faq.a4' },
] as const

/** Preguntas frecuentes: mismo contenido que el bloque FAQPage de index.html. */
export function FaqSection() {
  const { t } = useI18n()
  return (
    <section className="section" id="faq">
      <div className="container">
        <SectionTitle
          id="faq"
          eyebrow={t('faq.eyebrow')}
          title={t('faq.title')}
          subtitle={t('faq.subtitle')}
        />
        <div className="faq-list">
          {QUESTIONS.map((item) => (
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
