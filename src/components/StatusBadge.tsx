import { statuses, type Status } from '../content/status'
import { useI18n } from '../i18n/context'
import { Icon } from '../ui/Icon'

export interface StatusBadgeProps {
  status: Status
  /** Solid background, to be read over a picture. */
  overlay?: boolean
}

/** State of a feature: icon, word and border say it, colour only helps. */
export function StatusBadge({ status, overlay }: StatusBadgeProps) {
  const { t } = useI18n()
  const { icon, labelKey } = statuses[status]
  return (
    <span className={`status status-${status}${overlay ? ' is-overlay' : ''}`}>
      <Icon name={icon} size={15} />
      {t(labelKey)}
    </span>
  )
}
