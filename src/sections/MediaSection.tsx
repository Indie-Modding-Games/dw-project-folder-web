import { useRef, useState } from 'react'
import { VideoPlayer } from '../components/VideoPlayer'
import { VideoThumb } from '../components/VideoThumb'
import { links } from '../content/links'
import { videos } from '../content/videos'
import { useI18n } from '../i18n/context'
import { Button } from '../ui/Button'
import { SectionTitle } from '../ui/SectionTitle'

export function MediaSection() {
  const { t } = useI18n()
  const player = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(videos[0])
  const [playing, setPlaying] = useState(false)

  const play = (video: (typeof videos)[number]) => {
    setCurrent(video)
    setPlaying(true)
    player.current?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <section className="section" id="media">
      <div className="container">
        <SectionTitle title={t('media.title')} subtitle={t('media.subtitle')} />
        <div className="media">
          {current ? (
            <div ref={player} className="media-player">
              <VideoPlayer video={current} playing={playing} onPlay={() => setPlaying(true)} />
            </div>
          ) : null}
          <div className="media-list">
            {videos.map((video) => (
              <VideoThumb key={video.id} video={video} active={video === current} onSelect={() => play(video)} />
            ))}
            <Button href={links.youtube} external variant="ghost" icon="youtube">
              {t('media.subscribe')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
