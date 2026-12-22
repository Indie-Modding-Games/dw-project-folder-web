import type { TextKey } from '../i18n/types'
import type { IconName } from '../ui/icons'
import { illustration, picture, type Picture } from './pictures'

/** What the stable release already does. Move an item here only once a stable release has it. */
export const storyPicture = illustration('island', 'pictures.island', 960, 540)
export const launcherPicture = picture('launcher', 'pictures.launcher', 960, 576)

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

export const todayFeatures: { icon: IconName; titleKey: TextKey; bodyKey: TextKey }[] = [
  { icon: 'users', titleKey: 'today.onlineTitle', bodyKey: 'today.onlineBody' },
  { icon: 'gamepad', titleKey: 'today.controlsTitle', bodyKey: 'today.controlsBody' },
  { icon: 'sliders', titleKey: 'today.optionsTitle', bodyKey: 'today.optionsBody' },
  { icon: 'check', titleKey: 'today.fixesTitle', bodyKey: 'today.fixesBody' },
  { icon: 'puzzle', titleKey: 'today.modsTitle', bodyKey: 'today.modsBody' },
  { icon: 'plus', titleKey: 'today.speciesTitle', bodyKey: 'today.speciesBody' },
]

/** Every language of the game, each written in itself with its BCP 47 tag. */
export const gameLanguages: { tag: string; name: string }[] = [
  { tag: 'es', name: 'Español' },
  { tag: 'en', name: 'English' },
  { tag: 'pt-BR', name: 'Português (Brasil)' },
  { tag: 'pt-PT', name: 'Português (Portugal)' },
  { tag: 'ja', name: '日本語' },
  { tag: 'zh-Hans', name: '简体中文' },
  { tag: 'zh-Hant', name: '繁體中文' },
  { tag: 'ko', name: '한국어' },
  { tag: 'id', name: 'Bahasa Indonesia' },
  { tag: 'ms', name: 'Bahasa Melayu' },
  { tag: 'fil', name: 'Filipino' },
  { tag: 'vi', name: 'Tiếng Việt' },
  { tag: 'fr', name: 'Français' },
  { tag: 'de', name: 'Deutsch' },
  { tag: 'it', name: 'Italiano' },
  { tag: 'ca', name: 'Català' },
  { tag: 'nl', name: 'Nederlands' },
  { tag: 'pl', name: 'Polski' },
  { tag: 'ru', name: 'Русский' },
  { tag: 'uk', name: 'Українська' },
  { tag: 'sr', name: 'Srpski' },
  { tag: 'el', name: 'Ελληνικά' },
  { tag: 'tr', name: 'Türkçe' },
  { tag: 'sv', name: 'Svenska' },
  { tag: 'da', name: 'Dansk' },
  { tag: 'nb', name: 'Norsk bokmål' },
  { tag: 'fi', name: 'Suomi' },
]
