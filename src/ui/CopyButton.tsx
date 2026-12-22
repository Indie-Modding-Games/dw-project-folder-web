import { useCopy } from '../hooks/useCopy'
import { useI18n } from '../i18n/context'
import { Icon } from './Icon'

export interface CopyButtonProps {
  text: string
  label: string
  /** Full button with its label; the compact one shows only the icon. */
  labelled?: boolean
}

export function CopyButton({ text, label, labelled }: CopyButtonProps) {
  const { t } = useI18n()
  const { state, copy } = useCopy()
  const copied = state === 'copied'
  return (
    <button
      type="button"
      className={labelled ? 'btn btn-primary' : 'icon-btn'}
      aria-label={labelled ? undefined : label}
      onClick={() => void copy(text)}
    >
      <Icon name={copied ? 'check' : 'copy'} size={18} />
      {labelled ? <span>{copied ? t('downloads.copied') : label}</span> : null}
      <span className="visually-hidden" role="status">
        {copied ? t('downloads.copied') : ''}
      </span>
    </button>
  )
}
