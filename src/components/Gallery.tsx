import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useI18n } from '../i18n/context'
import type { ViewerContent } from '../state/ui'
import { Icon } from '../ui/Icon'
import { PictureImage } from '../ui/PictureImage'
import { PictureButton } from './PictureButton'

/** Swipe on phones; thumbnails, arrows and the arrow keys on wider screens. */
export function Gallery({ content }: { content: ViewerContent }) {
  const { t } = useI18n()
  const track = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const { pictures, title } = content

  useEffect(() => {
    const root = track.current
    if (!root) return
    const slides = [...root.children]
    const observer = new IntersectionObserver(
      (entries) => {
        const shown = entries.find((entry) => entry.isIntersecting)
        if (shown) setCurrent(slides.indexOf(shown.target))
      },
      { root, threshold: 0.6 },
    )
    slides.forEach((slide) => observer.observe(slide))
    return () => observer.disconnect()
  }, [])

  const show = (index: number) => {
    const slide = track.current?.children[(index + pictures.length) % pictures.length]
    if (slide instanceof HTMLElement) track.current?.scrollTo({ left: slide.offsetLeft })
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    show(current + step)
  }

  return (
    <div className="gallery" role="group" aria-label={title} onKeyDown={onKeyDown}>
      <div className="gallery-stage">
        <div className="gallery-track" ref={track} data-bleed>
          {pictures.map((picture, index) => (
            <PictureButton
              key={picture.altKey}
              className="gallery-slide"
              picture={picture}
              sizes="(min-width: 1000px) 700px, 88vw"
              content={content}
              index={index}
            />
          ))}
        </div>
        <button type="button" className="gallery-arrow is-prev" aria-label={t('ui.previous')} onClick={() => show(current - 1)}>
          <Icon name="prev" size={22} />
        </button>
        <button type="button" className="gallery-arrow is-next" aria-label={t('ui.following')} onClick={() => show(current + 1)}>
          <Icon name="next" size={22} />
        </button>
      </div>
      <div className="gallery-dots" aria-hidden="true">
        {pictures.map((picture, index) => (
          <span key={picture.altKey} className={index === current ? 'is-current' : undefined} />
        ))}
      </div>
      <div className="gallery-thumbs">
        {pictures.map((picture, index) => (
          <button
            key={picture.altKey}
            type="button"
            aria-label={t(picture.altKey)}
            aria-current={index === current}
            onClick={() => show(index)}
          >
            <PictureImage picture={picture} sizes="120px" decorative />
          </button>
        ))}
      </div>
    </div>
  )
}
