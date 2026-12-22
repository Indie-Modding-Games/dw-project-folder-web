import type { ChannelVideo } from '../content/channelVideos.generated'
import { useI18n } from '../i18n/context'
import { Icon } from '../ui/Icon'

export interface VideoThumbProps {
  video: ChannelVideo
  active: boolean
  onSelect: () => void
}

export function VideoThumb({ video, active, onSelect }: VideoThumbProps) {
  const { t } = useI18n()
  return (
    <button
      type="button"
      className="video-thumb"
      onClick={onSelect}
      aria-current={active}
      aria-label={t('media.play', { title: video.title })}
    >
      <span className="video-thumb-picture">
        <img
          src={`https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/mqdefault.jpg`}
          alt=""
          loading="lazy"
          width={320}
          height={180}
        />
        <Icon name="play" size={20} />
      </span>
      <span lang="es">{video.title}</span>
    </button>
  )
}
