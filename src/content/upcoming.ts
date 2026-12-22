import type { TextKey } from '../i18n/types'
import { illustration, picture, type Picture } from './pictures'
import type { Status } from './status'
import type { PictureOption } from './today'

/** Nothing in this file is in a stable release, so it is never `available`. */
export type UpcomingStatus = Exclude<Status, 'available'>

export interface UpcomingItem {
  titleKey: TextKey
  bodyKey: TextKey
  status: UpcomingStatus
}

export interface Expansion extends UpcomingItem {
  /** Anchor of its block; the strip under the hero links to it. */
  id: string
  /** The first one is the cover. */
  gallery: Picture[]
}

export const expansions: Expansion[] = [
  {
    id: 'expansion-cards',
    titleKey: 'next.cardsTitle',
    bodyKey: 'next.cardsBody',
    status: 'building',
    gallery: [
      illustration('cards-table', 'pictures.cardsTable'),
      illustration('cards-library', 'pictures.cardsLibrary'),
      illustration('cards-lava', 'pictures.cardsLava'),
      illustration('cards-garden', 'pictures.cardsGarden'),
    ],
  },
  {
    id: 'expansion-dungeons',
    titleKey: 'next.dungeonsTitle',
    bodyKey: 'next.dungeonsBody',
    status: 'design',
    gallery: [
      illustration('dungeon-room', 'pictures.dungeonRoom'),
      illustration('dungeon-toys', 'pictures.dungeonToys', 775, 436),
      illustration('dungeon-furnace', 'pictures.dungeonFurnace', 775, 436),
      illustration('dungeon-carpet', 'pictures.dungeonCarpet', 775, 436),
      illustration('dungeon-sand', 'pictures.dungeonSand', 775, 436),
      illustration('dungeon-roots', 'pictures.dungeonRoots', 775, 436),
      illustration('dungeon-clockwork', 'pictures.dungeonClockwork', 775, 436),
    ],
  },
  {
    id: 'expansion-continent',
    titleKey: 'next.continentTitle',
    bodyKey: 'next.continentBody',
    status: 'design',
    gallery: [
      illustration('continent-map', 'pictures.continentMap'),
      illustration('continent-flower-village', 'pictures.flowerVillage'),
      illustration('continent-harbour', 'pictures.harbour'),
      illustration('continent-observatory', 'pictures.observatory'),
      illustration('continent-drum-circle', 'pictures.drumCircle'),
      illustration('continent-windmill', 'pictures.windmill'),
      illustration('continent-pipe-organ', 'pictures.pipeOrgan'),
    ],
  },
]

/** The same town of the new continent at three hours. */
export const townHours: PictureOption[] = [
  { labelKey: 'hours.day', icon: 'sun', picture: illustration('continent-water-village-day', 'pictures.waterVillageDay') },
  { labelKey: 'hours.sunset', icon: 'sunset', picture: illustration('continent-water-village-dusk', 'pictures.waterVillageDusk') },
  { labelKey: 'hours.night', icon: 'moon', picture: illustration('continent-water-village-night', 'pictures.waterVillageNight') },
]

export const titleHours: PictureOption[] = [
  { labelKey: 'hours.dawn', icon: 'sunrise', picture: illustration('title-dawn', 'pictures.titleDawn') },
  { labelKey: 'hours.day', icon: 'sun', picture: illustration('title-day', 'pictures.titleDay') },
  { labelKey: 'hours.sunset', icon: 'sunset', picture: illustration('title-sunset', 'pictures.titleSunset') },
  { labelKey: 'hours.night', icon: 'moon', picture: illustration('title-night', 'pictures.titleNight') },
]

export const worldMap = {
  titleKey: 'next.mapTitle',
  bodyKey: 'next.mapBody',
  status: 'building',
  picture: illustration('world-map', 'pictures.worldMap', 1600, 1000, 960),
} as const

export const titleScreen: UpcomingItem = { titleKey: 'next.hoursTitle', bodyKey: 'next.hoursBody', status: 'building' }

export const looks: (UpcomingItem & { picture: Picture })[] = [
  {
    titleKey: 'next.iconsTitle',
    bodyKey: 'next.iconsBody',
    status: 'building',
    picture: picture('icons', 'pictures.icons', 604, 340),
  },
  {
    titleKey: 'next.launcherTitle',
    bodyKey: 'next.launcherBody',
    status: 'building',
    picture: picture('launcher-new', 'pictures.launcherNew', 960, 540),
  },
]

export const smallerItems: UpcomingItem[] = [
  { titleKey: 'next.motionTitle', bodyKey: 'next.motionBody', status: 'testing' },
  { titleKey: 'next.techniquesTitle', bodyKey: 'next.techniquesBody', status: 'testing' },
  { titleKey: 'next.classicTitle', bodyKey: 'next.classicBody', status: 'building' },
  { titleKey: 'next.togetherTitle', bodyKey: 'next.togetherBody', status: 'building' },
  { titleKey: 'next.baseMapsTitle', bodyKey: 'next.baseMapsBody', status: 'design' },
]
