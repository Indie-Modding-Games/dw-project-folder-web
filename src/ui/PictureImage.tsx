import type { Picture } from '../content/pictures'
import { useI18n } from '../i18n/context'

export interface PictureImageProps {
  picture: Picture
  /** Width it takes on screen, so phones pick the light file. */
  sizes: string
  className?: string
  /** Set when a nearby text already says what the picture shows. */
  decorative?: boolean
}

export function PictureImage({ picture, sizes, className, decorative }: PictureImageProps) {
  const { t } = useI18n()
  return (
    <img
      className={className}
      src={picture.src}
      srcSet={picture.srcSet}
      sizes={sizes}
      width={picture.width}
      height={picture.height}
      alt={decorative ? '' : t(picture.altKey)}
      loading="lazy"
      decoding="async"
    />
  )
}
