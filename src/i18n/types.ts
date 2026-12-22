import type { es } from './es'

export const LANGS = ['es', 'en', 'pt', 'ja', 'zh', 'id', 'ko'] as const
export type Lang = (typeof LANGS)[number]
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
  ja: () => import('./ja').then((m) => m.ja),
  zh: () => import('./zh').then((m) => m.zh),
  id: () => import('./id').then((m) => m.id),
  ko: () => import('./ko').then((m) => m.ko),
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

/** hreflang and og:locale of each language (the Chinese catalogue is simplified). */
export const HREFLANG: Record<Lang, string> = {
  es: 'es', en: 'en', pt: 'pt-BR', ja: 'ja', zh: 'zh-Hans', id: 'id', ko: 'ko',
}
export const OG_LOCALE: Record<Lang, string> = {
  es: 'es_ES', en: 'en_US', pt: 'pt_BR', ja: 'ja_JP', zh: 'zh_CN', id: 'id_ID', ko: 'ko_KR',
}

const isLang = (text: string): text is Lang => (LANGS as readonly string[]).includes(text)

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
