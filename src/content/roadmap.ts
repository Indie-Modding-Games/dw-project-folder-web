import type { TextKey } from '../i18n/types'

/** Road to 1.0. Closed steps carry the date the engine roadmap gives; future ones never do. */
export const roadmap: { state: 'done' | 'now' | 'later'; whenKey: TextKey; titleKey: TextKey; bodyKey: TextKey }[] = [
  { state: 'done', whenKey: 'roadmap.baseWhen', titleKey: 'roadmap.baseTitle', bodyKey: 'roadmap.baseBody' },
  { state: 'done', whenKey: 'roadmap.coreWhen', titleKey: 'roadmap.coreTitle', bodyKey: 'roadmap.coreBody' },
  { state: 'done', whenKey: 'roadmap.storyWhen', titleKey: 'roadmap.storyTitle', bodyKey: 'roadmap.storyBody' },
  { state: 'now', whenKey: 'roadmap.nowWhen', titleKey: 'roadmap.nowTitle', bodyKey: 'roadmap.nowBody' },
  { state: 'later', whenKey: 'roadmap.finalWhen', titleKey: 'roadmap.finalTitle', bodyKey: 'roadmap.finalBody' },
]

/** The four numbers of a version, with the example the page explains. */
export const versionParts: { value: string; nameKey: TextKey; meaningKey: TextKey }[] = [
  { value: '0', nameKey: 'roadmap.major', meaningKey: 'roadmap.majorMeaning' },
  { value: '9', nameKey: 'roadmap.minor', meaningKey: 'roadmap.minorMeaning' },
  { value: '0', nameKey: 'roadmap.patch', meaningKey: 'roadmap.patchMeaning' },
  { value: '1210', nameKey: 'roadmap.build', meaningKey: 'roadmap.buildMeaning' },
]
