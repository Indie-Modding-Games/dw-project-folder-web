import { useMemo } from 'react'
import { usePrefs } from '../state/prefs'
import { translate, translateList, type I18n } from './types'

/** Textos del idioma activo; el idioma vive en el store de preferencias. */
export function useI18n(): I18n {
  const lang = usePrefs((s) => s.lang)
  const setLang = usePrefs((s) => s.setLang)
  return useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => translate(lang, key, vars),
      tArr: (key) => translateList(lang, key),
    }),
    [lang, setLang],
  )
}
