import { useI18n } from '../i18n/context'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'
import { SectionTitle } from '../ui/SectionTitle'

const IMPROVEMENTS = [
  'improvements.i1', 'improvements.i2', 'improvements.i3', 'improvements.i4', 'improvements.i5',
  'improvements.i6', 'improvements.i7', 'improvements.i8', 'improvements.i9', 'improvements.i10',
] as const

const CHANGES = ['improvements.c1', 'improvements.c2', 'improvements.c3', 'improvements.c4'] as const

function FeatureList({ keys, t, columns = 1 }: { keys: readonly string[]; t: (key: string) => string; columns?: 1 | 2 }) {
  return (
    <ul className={`feature-list${columns === 2 ? ' feature-list-2col' : ''}`}>
      {keys.map((key) => (
        <li key={key}>
          <Icon name="check" size={17} />
          <span>{t(key)}</span>
        </li>
      ))}
    </ul>
  )
}

/** Mejoras técnicas y cambios de diseño, en dos bloques hermanos. */
export function ImprovementsSection() {
  const { t } = useI18n()
  return (
    <section className="section" id="improvements">
      <div className="container">
        <SectionTitle
          id="improvements"
          eyebrow={t('improvements.eyebrow')}
          title={t('improvements.title')}
          subtitle={t('improvements.subtitle')}
        />
        <div className="grid improvements-grid">
          <Card title={t('improvements.improvementsTitle')}>
            <FeatureList keys={IMPROVEMENTS} t={t} columns={2} />
          </Card>
          <Card className="changes-card" title={t('improvements.changesTitle')}>
            <FeatureList keys={CHANGES} t={t} />
          </Card>
        </div>
        <p className="section-note">
          <Icon name="book" size={16} />
          <span>{t('improvements.note')}</span>
        </p>
      </div>
    </section>
  )
}
