import type { es } from './es'

/** The languages of the game, in the order of the menus: folder, BCP 47 tag, own name and Open Graph locale. */
export const LANGUAGES = {
  es: { tag: 'es', name: 'Español', og: 'es_ES' },
  en: { tag: 'en', name: 'English', og: 'en_US' },
  pt: { tag: 'pt-BR', name: 'Português (Brasil)', og: 'pt_BR' },
  'pt-pt': { tag: 'pt-PT', name: 'Português (Portugal)', og: 'pt_PT' },
  ja: { tag: 'ja', name: '日本語', og: 'ja_JP' },
  zh: { tag: 'zh-Hans', name: '简体中文', og: 'zh_CN' },
  'zh-hant': { tag: 'zh-Hant', name: '繁體中文', og: 'zh_TW' },
  ko: { tag: 'ko', name: '한국어', og: 'ko_KR' },
  id: { tag: 'id', name: 'Bahasa Indonesia', og: 'id_ID' },
  ms: { tag: 'ms', name: 'Bahasa Melayu', og: 'ms_MY' },
  fil: { tag: 'fil', name: 'Filipino', og: 'tl_PH' },
  vi: { tag: 'vi', name: 'Tiếng Việt', og: 'vi_VN' },
  fr: { tag: 'fr', name: 'Français', og: 'fr_FR' },
  de: { tag: 'de', name: 'Deutsch', og: 'de_DE' },
  it: { tag: 'it', name: 'Italiano', og: 'it_IT' },
  ca: { tag: 'ca', name: 'Català', og: 'ca_ES' },
  nl: { tag: 'nl', name: 'Nederlands', og: 'nl_NL' },
  pl: { tag: 'pl', name: 'Polski', og: 'pl_PL' },
  ru: { tag: 'ru', name: 'Русский', og: 'ru_RU' },
  uk: { tag: 'uk', name: 'Українська', og: 'uk_UA' },
  sr: { tag: 'sr-Latn', name: 'Srpski', og: 'sr_RS' },
  el: { tag: 'el', name: 'Ελληνικά', og: 'el_GR' },
  tr: { tag: 'tr', name: 'Türkçe', og: 'tr_TR' },
  sv: { tag: 'sv', name: 'Svenska', og: 'sv_SE' },
  da: { tag: 'da', name: 'Dansk', og: 'da_DK' },
  nb: { tag: 'nb', name: 'Norsk bokmål', og: 'nb_NO' },
  fi: { tag: 'fi', name: 'Suomi', og: 'fi_FI' },
} as const
export type Lang = keyof typeof LANGUAGES
export const LANGS = Object.keys(LANGUAGES) as Lang[]
export type Catalog = typeof es

/** Dotted paths to the texts (string) or the lists (string[]) of a catalogue. */
type KeysOf<Node, Leaf, Prefix extends string = ''> = {
  [K in keyof Node & string]: Node[K] extends Leaf
    ? `${Prefix}${K}`
    : Node[K] extends string | string[]
      ? never
      : KeysOf<Node[K], Leaf, `${Prefix}${K}.`>
}[keyof Node & string]

export type TextKey = KeysOf<Catalog, string>
export type ListKey = KeysOf<Catalog, string[]>
/** Values for the `{name}` slots of a text. */
export type TextVars = Record<string, string>

/** One file per language, so a visitor only downloads the one being read. */
const loaders: Record<Lang, () => Promise<Catalog>> = {
  es: () => import('./es').then((m) => m.es),
  en: () => import('./en').then((m) => m.en),
  pt: () => import('./pt').then((m) => m.pt),
  'pt-pt': () => import('./pt-pt').then((m) => m.ptPt),
  ja: () => import('./ja').then((m) => m.ja),
  zh: () => import('./zh').then((m) => m.zh),
  'zh-hant': () => import('./zh-hant').then((m) => m.zhHant),
  ko: () => import('./ko').then((m) => m.ko),
  id: () => import('./id').then((m) => m.id),
  ms: () => import('./ms').then((m) => m.ms),
  fil: () => import('./fil').then((m) => m.fil),
  vi: () => import('./vi').then((m) => m.vi),
  fr: () => import('./fr').then((m) => m.fr),
  de: () => import('./de').then((m) => m.de),
  it: () => import('./it').then((m) => m.it),
  ca: () => import('./ca').then((m) => m.ca),
  nl: () => import('./nl').then((m) => m.nl),
  pl: () => import('./pl').then((m) => m.pl),
  ru: () => import('./ru').then((m) => m.ru),
  uk: () => import('./uk').then((m) => m.uk),
  sr: () => import('./sr').then((m) => m.sr),
  el: () => import('./el').then((m) => m.el),
  tr: () => import('./tr').then((m) => m.tr),
  sv: () => import('./sv').then((m) => m.sv),
  da: () => import('./da').then((m) => m.da),
  nb: () => import('./nb').then((m) => m.nb),
  fi: () => import('./fi').then((m) => m.fi),
}

const catalogs: Partial<Record<Lang, Catalog>> = {}

/** Has to finish before any text of that language is asked for. */
export async function loadCatalog(lang: Lang): Promise<void> {
  catalogs[lang] ??= await loaders[lang]()
}

export interface I18n {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TextKey, vars?: TextVars) => string
  tArr: (key: ListKey) => string[]
}


const isLang = (text: string): text is Lang => Object.hasOwn(LANGUAGES, text)

/** Folder of the page being shown, without the file name. */
const folderOf = (pathname: string) => pathname.replace(/[^/]*$/, '')

/**
 * Where the site hangs from. A build with a relative base (SITE_BASE=./) can live in any folder,
 * so there it is worked out from the page's own address.
 */
export function siteRoot(pathname: string, base: string = import.meta.env.BASE_URL): string {
  if (base.startsWith('/')) return base
  const folders = folderOf(pathname).split('/').slice(0, -1)
  if (isLang(folders.at(-1) ?? '')) folders.pop()
  return `${folders.join('/')}/`
}

/** Spanish lives at the root and every other language in its own folder. */
export const langPath = (lang: Lang, root: string) => (lang === 'es' ? root : `${root}${lang}/`)

export function langFromPath(pathname: string): Lang {
  const root = siteRoot(pathname)
  const [first] = (pathname.startsWith(root) ? pathname.slice(root.length) : '').split('/')
  return isLang(first) ? first : 'es'
}

export function translate(lang: Lang, key: TextKey, vars: TextVars = {}): string {
  const text = lookup(catalogs[lang], key) as string
  return text.replace(/\{(\w+)\}/g, (slot, name: string) => vars[name] ?? slot)
}

export const translateList = (lang: Lang, key: ListKey) => lookup(catalogs[lang], key) as string[]

function lookup(source: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], source)
}
