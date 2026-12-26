import type { TextKey } from '../i18n/types'
import type { IconName } from '../ui/icons'
import { illustration, picture, type Picture } from './pictures'

/** What the game already does. Move an item here only once it is in a published version. */
export const storyPicture = illustration('island', 'pictures.island', 960, 540)
export const launcherPicture = picture('launcher-new', 'pictures.launcherNew', 960, 540)

/** One picture to pick among several of the same thing. */
export interface PictureOption {
  labelKey: TextKey
  picture: Picture
  icon?: IconName
}

const skin = (name: string, labelKey: TextKey, altKey: TextKey): PictureOption => ({
  labelKey,
  picture: picture(`skin-${name}`, altKey, 1060, 700),
})

/** The fourth style, the original one, is left out: its panel lets the disc's map show through. */
export const skins: PictureOption[] = [
  skin('pixel', 'today.skinPixel', 'pictures.skinPixel'),
  skin('modern', 'today.skinModern', 'pictures.skinModern'),
  skin('devvago', 'today.skinDevvago', 'pictures.skinDevvago'),
]

export const titleHours: PictureOption[] = [
  { labelKey: 'hours.dawn', icon: 'sunrise', picture: illustration('title-dawn', 'pictures.titleDawn') },
  { labelKey: 'hours.day', icon: 'sun', picture: illustration('title-day', 'pictures.titleDay') },
  { labelKey: 'hours.sunset', icon: 'sunset', picture: illustration('title-sunset', 'pictures.titleSunset') },
  { labelKey: 'hours.night', icon: 'moon', picture: illustration('title-night', 'pictures.titleNight') },
]

export const worldMapPicture = illustration('world-map', 'pictures.worldMap', 1600, 1000, 960)
export const iconsPicture = picture('icons', 'pictures.icons', 604, 340)

export const todayFeatures: { icon: IconName; titleKey: TextKey; bodyKey: TextKey }[] = [
  { icon: 'users', titleKey: 'today.onlineTitle', bodyKey: 'today.onlineBody' },
  { icon: 'gamepad', titleKey: 'today.controlsTitle', bodyKey: 'today.controlsBody' },
  { icon: 'sliders', titleKey: 'today.optionsTitle', bodyKey: 'today.optionsBody' },
  { icon: 'check', titleKey: 'today.fixesTitle', bodyKey: 'today.fixesBody' },
  { icon: 'puzzle', titleKey: 'today.modsTitle', bodyKey: 'today.modsBody' },
  { icon: 'plus', titleKey: 'today.speciesTitle', bodyKey: 'today.speciesBody' },
  { icon: 'play', titleKey: 'today.motionTitle', bodyKey: 'today.motionBody' },
  { icon: 'flask', titleKey: 'today.techniquesTitle', bodyKey: 'today.techniquesBody' },
  { icon: 'folder', titleKey: 'today.classicTitle', bodyKey: 'today.classicBody' },
]
