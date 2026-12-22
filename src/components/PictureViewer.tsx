import { useEffect, useRef, type KeyboardEvent, type SyntheticEvent } from 'react'
import { useI18n } from '../i18n/context'
import { useUi } from '../state/ui'
import { Icon } from '../ui/Icon'
import { PictureImage } from '../ui/PictureImage'
import { StatusBadge } from './StatusBadge'

/** Full-size viewer of the whole page. The native dialog closes with Esc and gives the focus back. */
export function PictureViewer() {
  const { t } = useI18n()
  const viewer = useUi((s) => s.viewer)
  const index = useUi((s) => s.viewerIndex)
  const step = useUi((s) => s.stepViewer)
  const close = useUi((s) => s.closeViewer)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (viewer) dialog.current?.showModal()
    else dialog.current?.close()
  }, [viewer])

  const picture = viewer?.pictures[index]
  const isSeries = (viewer?.pictures.length ?? 0) > 1

  const onKeyDown = (event: KeyboardEvent) => {
    if (!isSeries) return
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  // On a phone held upright the picture is wider than the screen: start in its middle.
  const centre = ({ currentTarget }: SyntheticEvent<HTMLElement>) => {
    const stage = currentTarget.querySelector('img')?.parentElement
    if (stage) stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2
  }

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-labelledby="viewer-title"
      onClose={close}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === dialog.current && close()}
    >
      {viewer && picture ? (
        <div className="viewer-body">
          <div className="viewer-bar">
            <h2 id="viewer-title">{viewer.title}</h2>
            {viewer.status ? <StatusBadge status={viewer.status} /> : null}
            <button type="button" className="icon-btn" aria-label={t('ui.close')} onClick={close}>
              <Icon name="close" size={22} />
            </button>
          </div>
          <div className="viewer-stage" onLoadCapture={centre} key={picture.altKey} data-bleed>
            <PictureImage picture={picture} sizes="(min-width: 700px) 92vw, 1280px" />
          </div>
          <div className="viewer-foot">
            <p>{t(picture.altKey)}</p>
            {isSeries ? (
              <div className="viewer-steps">
                <button type="button" className="icon-btn" aria-label={t('ui.previous')} onClick={() => step(-1)}>
                  <Icon name="prev" size={22} />
                </button>
                <span>
                  {index + 1} / {viewer.pictures.length}
                </span>
                <button type="button" className="icon-btn" aria-label={t('ui.following')} onClick={() => step(1)}>
                  <Icon name="next" size={22} />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
