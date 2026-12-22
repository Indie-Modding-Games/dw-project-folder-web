import { useI18n } from '../i18n/context'
import { Icon } from './Icon'

/** Arrow plus hidden text on every link that leaves the page. */
export function NewTabMark() {
  const { t } = useI18n()
  return (
    <>
      <Icon name="external" size={14} className="new-tab" />
      <span className="visually-hidden"> ({t('ui.external')})</span>
    </>
  )
}
