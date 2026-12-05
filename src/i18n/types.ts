import { es } from './es'
import { en } from './en'
import { pt } from './pt'
import { ja } from './ja'
import { zh } from './zh'
import { id } from './id'
import { ko } from './ko'

export const LANGS = ['es', 'en', 'pt', 'ja', 'zh', 'id', 'ko'] as const
export type Lang = (typeof LANGS)[number]
export type Catalog = typeof es

export const catalogs: Record<Lang, Catalog> = { es, en, pt, ja, zh, id, ko }

export interface I18n {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Texto por clave punteada ('hero.ctaDownload'); devuelve la clave si falta. */
  t: (key: string) => string
  /** Lista por clave punteada ('downloads.linuxReqs'); devuelve [] si falta. */
  tArr: (key: string) => string[]
}

/** Etiquetas hreflang y og:locale por idioma (el chino del catálogo es simplificado). */
export const HREFLANG: Record<Lang, string> = {
  es: 'es', en: 'en', pt: 'pt-BR', ja: 'ja', zh: 'zh-Hans', id: 'id', ko: 'ko',
}
export const OG_LOCALE: Record<Lang, string> = {
  es: 'es_ES', en: 'en_US', pt: 'pt_BR', ja: 'ja_JP', zh: 'zh_CN', id: 'id_ID', ko: 'ko_KR',
}

/** Español vive en la raíz; el resto en /<lang>/ bajo el `base` de Vite. */
export function langPath(lang: Lang, base: string = import.meta.env.BASE_URL): string {
  return lang === 'es' ? base : `${base}${lang}/`
}

export function langFromPath(pathname: string, base: string = import.meta.env.BASE_URL): Lang {
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '')
  const first = rest.split('/')[0]
  return (LANGS as readonly string[]).includes(first) ? (first as Lang) : 'es'
}

export function translate(lang: Lang, key: string): string {
  const v = lookup(catalogs[lang], key)
  return typeof v === 'string' ? v : key
}

export function lookup(source: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((cur, part) => {
    if (cur && typeof cur === 'object') return (cur as Record<string, unknown>)[part]
    return undefined
  }, source)
}
