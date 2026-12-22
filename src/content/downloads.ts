import type { ListKey, TextKey } from '../i18n/types'
import type { IconName } from '../ui/icons'

export type PlatformId = 'linux' | 'windows' | 'macos' | 'android'

/** One download of a platform (AppImage, .deb, .dmg…). */
export interface DownloadFormat {
  /** Technical name of the format; not translated. */
  label: string
  /** Matched against the release's file names. A format the release lacks is not shown. */
  pattern: RegExp
}

export interface Platform {
  id: PlatformId
  name: string
  icon: IconName
  /** First match is the main button, the rest are alternatives. */
  formats: DownloadFormat[]
  /** What to do the first time it opens. */
  firstRunKey: TextKey
  requirementsKey: ListKey
}

export const platforms: Platform[] = [
  {
    id: 'linux',
    name: 'Linux',
    icon: 'linux',
    formats: [
      { label: 'AppImage', pattern: /\.AppImage$/i },
      { label: '.deb', pattern: /\.deb$/i },
    ],
    firstRunKey: 'downloads.linuxFirstRun',
    requirementsKey: 'downloads.linuxReqs',
  },
  {
    id: 'windows',
    name: 'Windows',
    icon: 'windows',
    formats: [
      { label: '.exe', pattern: /-setup\.exe$/i },
      { label: '.zip', pattern: /win.*\.zip$/i },
    ],
    firstRunKey: 'downloads.windowsFirstRun',
    requirementsKey: 'downloads.windowsReqs',
  },
  {
    id: 'macos',
    name: 'macOS',
    icon: 'apple',
    formats: [
      { label: '.dmg', pattern: /\.dmg$/i },
      { label: '.pkg', pattern: /\.pkg$/i },
      { label: '.app.tar.gz', pattern: /\.app\.tar\.gz$/i },
    ],
    firstRunKey: 'downloads.macosFirstRun',
    requirementsKey: 'downloads.macosReqs',
  },
  {
    id: 'android',
    name: 'Android',
    icon: 'android',
    formats: [
      { label: '.apk', pattern: /android-arm64\.apk$/i },
      { label: '.apk x86_64', pattern: /android-x86_64\.apk$/i },
    ],
    firstRunKey: 'downloads.androidFirstRun',
    requirementsKey: 'downloads.androidReqs',
  },
]

export const steps: { titleKey: TextKey; bodyKey: TextKey }[] = [
  { titleKey: 'downloads.step1Title', bodyKey: 'downloads.step1Body' },
  { titleKey: 'downloads.step2Title', bodyKey: 'downloads.step2Body' },
  { titleKey: 'downloads.step3Title', bodyKey: 'downloads.step3Body' },
]
