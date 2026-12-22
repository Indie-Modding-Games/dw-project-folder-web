import { StatusBadge } from '../components/StatusBadge'
import { links } from '../content/links'
import { statuses, type Status } from '../content/status'
import { useI18n } from '../i18n/context'
import { Button } from '../ui/Button'
import { CopyButton } from '../ui/CopyButton'
import { ExternalLink } from '../ui/ExternalLink'
import { Icon } from '../ui/Icon'
import { ICONS, type IconName } from '../ui/icons'
import { SectionTitle } from '../ui/SectionTitle'

/** Development page (/dev/catalog) with every atom, to look here before making a new one. */
export function CatalogView() {
  const { t } = useI18n()
  return (
    <div className="container section catalog">
      <SectionTitle title={t('catalog.title')} subtitle={t('catalog.note')} />
      <h3>Button</h3>
      <p>
        <Button href="#top">primary</Button> <Button href={links.github} external variant="ghost">ghost</Button>{' '}
        <Button size="sm" icon="download">sm</Button> <Button disabled>disabled</Button>
      </p>
      <h3>StatusBadge</h3>
      <p>
        {(Object.keys(statuses) as Status[]).map((status) => (
          <StatusBadge key={status} status={status} />
        ))}
      </p>
      <h3>ExternalLink, CopyButton</h3>
      <p>
        <ExternalLink href={links.docs}>docs</ExternalLink> <CopyButton text="copy" label="copy" />
      </p>
      <h3>Icon</h3>
      <ul className="icon-wall">
        {(Object.keys(ICONS) as IconName[]).map((name) => (
          <li key={name}>
            <Icon name={name} size={24} /> {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
