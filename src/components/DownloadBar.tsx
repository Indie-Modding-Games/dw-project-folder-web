import { useI18n } from '../i18n/context'
import { useUi } from '../state/ui'
import { Button } from '../ui/Button'

/** Download button at the bottom of small screens, within reach of the thumb. */
export function DownloadBar() {
  const { t } = useI18n()
  const shown = useUi((s) => s.showDownloadShortcut && !s.menuOpen)
  return (
    <div className="download-bar" data-shown={shown} inert={!shown}>
      <Button href="#downloads" icon="download">
        {t('downloads.download')}
      </Button>
    </div>
  )
}
