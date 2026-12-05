import { useMemo } from 'react'
import { usePrefs } from '../state/prefs'
import { catalogs, lookup, translate, type I18n } from './types'

/** Textos del idioma activo; el idioma vive en el store de preferencias. */
export function useI18n(): I18n {
  const lang = usePrefs((s) => s.lang)
  const setLang = usePrefs((s) => s.setLang)
  return useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key) => translate(lang, key),
      tArr: (key) => {
        const v = lookup(catalogs[lang], key)
        return Array.isArray(v) ? v.map(String) : []
      },
    }),
    [lang, setLang],
  )
}
