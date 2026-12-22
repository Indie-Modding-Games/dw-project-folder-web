import type { TextKey } from '../i18n/types'

/** Sections in page order: header, footer and the scroll highlight read this list. */
export const sections: { id: string; labelKey: TextKey }[] = [
  { id: 'today', labelKey: 'nav.today' },
  { id: 'next', labelKey: 'nav.next' },
  { id: 'roadmap', labelKey: 'nav.roadmap' },
  { id: 'downloads', labelKey: 'nav.downloads' },
  { id: 'media', labelKey: 'nav.media' },
  { id: 'faq', labelKey: 'nav.faq' },
  { id: 'community', labelKey: 'nav.community' },
]
