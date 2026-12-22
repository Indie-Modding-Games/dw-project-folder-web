import type { TextKey } from '../i18n/types'

export interface FaqItem {
  /** Anchor of the question: /#faq-disc opens it. Keep it stable, people share it. */
  id: string
  q: TextKey
  a: TextKey
}

export const faqGroups: { titleKey: TextKey; items: FaqItem[] }[] = [
  {
    titleKey: 'faq.groupBefore',
    items: [
      { id: 'faq-disc', q: 'faq.discQ', a: 'faq.discA' },
      { id: 'faq-files', q: 'faq.filesQ', a: 'faq.filesA' },
      { id: 'faq-android', q: 'faq.androidQ', a: 'faq.androidA' },
      { id: 'faq-free', q: 'faq.freeQ', a: 'faq.freeA' },
    ],
  },
  {
    titleKey: 'faq.groupPlaying',
    items: [
      { id: 'faq-languages', q: 'faq.languagesQ', a: 'faq.languagesA' },
      { id: 'faq-online', q: 'faq.onlineQ', a: 'faq.onlineA' },
      { id: 'faq-mods', q: 'faq.modsQ', a: 'faq.modsA' },
      { id: 'faq-saves', q: 'faq.savesQ', a: 'faq.savesA' },
      { id: 'faq-report', q: 'faq.reportQ', a: 'faq.reportA' },
    ],
  },
  {
    titleKey: 'faq.groupProject',
    items: [
      { id: 'faq-what', q: 'faq.whatQ', a: 'faq.whatA' },
      { id: 'faq-emulator', q: 'faq.emulatorQ', a: 'faq.emulatorA' },
      { id: 'faq-channels', q: 'faq.channelsQ', a: 'faq.channelsA' },
      { id: 'faq-when', q: 'faq.whenQ', a: 'faq.whenA' },
    ],
  },
]

/** Every question in order; the FAQPage JSON-LD of the prerender reads it. */
export const faq = faqGroups.flatMap((group) => group.items)
