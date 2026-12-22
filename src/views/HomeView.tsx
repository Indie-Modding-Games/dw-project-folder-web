import { DownloadBar } from '../components/DownloadBar'
import { PictureViewer } from '../components/PictureViewer'
import { SiteHeader } from '../components/SiteHeader'
import { useDownloadShortcut } from '../hooks/useDownloadShortcut'
import { CommunitySection } from '../sections/CommunitySection'
import { DownloadsSection } from '../sections/DownloadsSection'
import { ExpansionStrip } from '../sections/ExpansionStrip'
import { FaqSection } from '../sections/FaqSection'
import { HeroSection } from '../sections/HeroSection'
import { MediaSection } from '../sections/MediaSection'
import { NextSection } from '../sections/NextSection'
import { RoadmapSection } from '../sections/RoadmapSection'
import { SiteFooter } from '../sections/SiteFooter'
import { TodaySection } from '../sections/TodaySection'

/** The page: what is on it and in which order. */
export function HomeView() {
  useDownloadShortcut('hero-download', 'downloads', 'site-footer')
  return (
    <>
      <SiteHeader />
      <main id="content">
        <HeroSection />
        <ExpansionStrip />
        <TodaySection />
        <NextSection />
        <RoadmapSection />
        <DownloadsSection />
        <MediaSection />
        <FaqSection />
        <CommunitySection />
      </main>
      <SiteFooter />
      <DownloadBar />
      <PictureViewer />
    </>
  )
}
