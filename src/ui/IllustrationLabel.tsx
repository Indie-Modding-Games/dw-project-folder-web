import { useI18n } from '../i18n/context'

/** Says that a picture is drawn, so nobody takes it for a capture of the game. */
export function IllustrationLabel() {
  const { t } = useI18n()
  return <span className="illustration-label">{t('ui.illustration')}</span>
}
