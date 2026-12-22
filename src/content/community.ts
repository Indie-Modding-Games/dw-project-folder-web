import type { TextKey } from '../i18n/types'
import type { IconName } from '../ui/icons'
import { links } from './links'

export const donations: { icon: IconName; bodyKey: TextKey; ctaKey: TextKey; href: string }[] = [
  { icon: 'kofi', bodyKey: 'community.kofiBody', ctaKey: 'community.kofiCta', href: links.kofi },
  { icon: 'patreon', bodyKey: 'community.patreonBody', ctaKey: 'community.patreonCta', href: links.patreon },
]

export const repositories: { name: string; bodyKey: TextKey; href: string }[] = [
  { name: 'dw-engine', bodyKey: 'community.repoEngine', href: links.github },
  { name: 'dw-launcher', bodyKey: 'community.repoLauncher', href: links.launcherRepo },
  { name: 'dw-ui-classic', bodyKey: 'community.repoUi', href: links.uiRepo },
  { name: 'dw-mapper', bodyKey: 'community.repoMapper', href: links.mapperRepo },
  { name: 'dw-android', bodyKey: 'community.repoAndroid', href: links.androidRepo },
]
