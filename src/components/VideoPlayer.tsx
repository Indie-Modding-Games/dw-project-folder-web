import type { ChannelVideo } from '../content/channelVideos.generated'
import { useI18n } from '../i18n/context'
import { ExternalLink } from '../ui/ExternalLink'
import { Icon } from '../ui/Icon'

export interface VideoPlayerProps {
  video: ChannelVideo
  playing: boolean
  onPlay: () => void
}

/** A thumbnail until someone presses play; only then YouTube loads, without its cookies. */
export function VideoPlayer({ video, playing, onPlay }: VideoPlayerProps) {
  const { t } = useI18n()
  const id = encodeURIComponent(video.id)
  return (
    <div className="player">
      <div className="player-frame">
        {playing ? (
          <iframe
            key={id}
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={video.title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="player-poster" onClick={onPlay} aria-label={t('media.play', { title: video.title })}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} />
            <span className="player-button">
              <Icon name="play" size={34} />
            </span>
          </button>
        )}
      </div>
      <p className="player-title" lang="es">
        {video.title}
      </p>
      <ExternalLink href={`https://www.youtube.com/watch?v=${id}`}>{t('media.openOnYoutube')}</ExternalLink>
    </div>
  )
}
