import type { TextKey } from '../i18n/types'
import type { IconName } from '../ui/icons'
import { docsUrl, links } from './links'

export interface FooterLink {
  labelKey: TextKey
  /** Anchor of this page, or the address in the reader's language. */
  href: string | ((lang: string) => string)
}

export const footerGroups: { titleKey: TextKey; links: FooterLink[] }[] = [
  {
    titleKey: 'footer.gameTitle',
    links: [
      { labelKey: 'nav.today', href: '#today' },
      { labelKey: 'nav.next', href: '#next' },
      { labelKey: 'footer.roadmap', href: '#roadmap' },
      { labelKey: 'nav.downloads', href: '#downloads' },
    ],
  },
  {
    titleKey: 'footer.helpTitle',
    links: [
      { labelKey: 'nav.faq', href: '#faq' },
      { labelKey: 'nav.docs', href: (lang) => docsUrl(lang) },
      { labelKey: 'footer.report', href: links.issues },
      { labelKey: 'footer.releases', href: links.releases },
    ],
  },
  {
    titleKey: 'footer.projectTitle',
    links: [
      { labelKey: 'footer.source', href: links.github },
      { labelKey: 'footer.licence', href: links.licence },
      { labelKey: 'footer.assetsPolicy', href: (lang) => docsUrl(lang, 'legal/assets') },
      { labelKey: 'footer.contribute', href: (lang) => docsUrl(lang, 'contributing') },
    ],
  },
]

export const socialLinks: { icon: IconName; name: string; href: string }[] = [
  { icon: 'discord', name: 'Discord', href: links.discord },
  { icon: 'youtube', name: 'YouTube', href: links.youtube },
  { icon: 'github', name: 'GitHub', href: links.organization },
  { icon: 'kofi', name: 'Ko-fi', href: links.kofi },
  { icon: 'patreon', name: 'Patreon', href: links.patreon },
]
