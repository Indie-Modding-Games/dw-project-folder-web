import type { Picture } from '../content/pictures'
import { useI18n } from '../i18n/context'
import { useUi, type ViewerContent } from '../state/ui'
import { Icon } from '../ui/Icon'
import { IllustrationLabel } from '../ui/IllustrationLabel'
import { PictureImage } from '../ui/PictureImage'

export interface PictureButtonProps {
  picture: Picture
  sizes: string
  /** What the viewer opens, starting at `index`. */
  content: ViewerContent
  index?: number
  className?: string
}

/** A picture that opens larger. */
export function PictureButton({ picture, sizes, content, index = 0, className = '' }: PictureButtonProps) {
  const { t } = useI18n()
  const openViewer = useUi((s) => s.openViewer)
  return (
    <button
      type="button"
      className={`picture-button ${className}`.trim()}
      aria-haspopup="dialog"
      onClick={() => openViewer(content, index)}
    >
      <PictureImage picture={picture} sizes={sizes} />
      {picture.illustration ? <IllustrationLabel /> : null}
      <span className="picture-zoom" title={t('ui.enlarge')}>
        <Icon name="zoom" size={16} />
      </span>
    </button>
  )
}
