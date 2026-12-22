import { useState } from 'react'
import type { Status } from '../content/status'
import type { PictureOption } from '../content/today'
import { useI18n } from '../i18n/context'
import { useUi } from '../state/ui'
import { Icon } from '../ui/Icon'
import { IllustrationLabel } from '../ui/IllustrationLabel'
import { PictureImage } from '../ui/PictureImage'

export interface PictureSwitcherProps {
  /** Names the group and titles the viewer. */
  title: string
  status?: Status
  options: PictureOption[]
  sizes: string
}

/** One frame and a button per picture. Only the pictures someone asks for are downloaded. */
export function PictureSwitcher({ title, status, options, sizes }: PictureSwitcherProps) {
  const { t } = useI18n()
  const openViewer = useUi((s) => s.openViewer)
  const [current, setCurrent] = useState(0)
  const [wanted, setWanted] = useState<ReadonlySet<number>>(new Set([0]))
  const want = (index: number) => setWanted((all) => (all.has(index) ? all : new Set(all).add(index)))

  return (
    <div className="switcher-block">
      <button
        type="button"
        className="picture-button switcher-stage"
        aria-haspopup="dialog"
        onClick={() => openViewer({ title, status, pictures: options.map((o) => o.picture) }, current)}
      >
        {options.map((option, index) =>
          wanted.has(index) ? (
            <span key={option.labelKey} className="switcher-layer" data-current={index === current} aria-hidden={index !== current}>
              <PictureImage picture={option.picture} sizes={sizes} />
            </span>
          ) : null,
        )}
        {options[current].picture.illustration ? <IllustrationLabel /> : null}
        <span className="picture-zoom" title={t('ui.enlarge')}>
          <Icon name="zoom" size={16} />
        </span>
      </button>
      <div className="segmented" role="group" aria-label={title}>
        {options.map((option, index) => (
          <button
            key={option.labelKey}
            type="button"
            aria-pressed={index === current}
            onPointerEnter={() => want(index)}
            onFocus={() => want(index)}
            onClick={() => {
              want(index)
              setCurrent(index)
            }}
          >
            {option.icon ? <Icon name={option.icon} size={18} /> : null}
            {t(option.labelKey)}
          </button>
        ))}
      </div>
    </div>
  )
}
