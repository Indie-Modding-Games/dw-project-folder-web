/**
 * Which of the site's languages a visitor gets. head.ts copies `matchLang` and `COUNTRY_LANG` into the page, where
 * the inline script of index.html uses them before paint, so the function has to stand on its own.
 */

/** First language of the browser's list that the site has, or null. */
export function matchLang(tags: readonly string[], langs: readonly string[]): string | null {
  for (const tag of tags) {
    const [base, ...rest] = tag.toLowerCase().split('-')
    let lang = base
    if (base === 'zh' && rest.some((part) => ['hant', 'tw', 'hk', 'mo'].includes(part)) && !rest.includes('hans')) lang = 'zh-hant'
    else if (base === 'pt' && rest.length > 0 && !rest.includes('br')) lang = 'pt-pt'
    else if (base === 'no' || base === 'nn') lang = 'nb'
    else if (base === 'tl') lang = 'fil'
    if (langs.includes(lang)) return lang
  }
  return null
}

/** Language to countries (ISO 3166). Any other country reads the site in English. */
const COUNTRIES = {
  es: 'ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY PR GQ',
  pt: 'BR',
  'pt-pt': 'PT AO MZ CV GW ST TL',
  ja: 'JP',
  zh: 'CN',
  'zh-hant': 'TW HK MO',
  ko: 'KR',
  id: 'ID',
  ms: 'MY BN',
  fil: 'PH',
  vi: 'VN',
  fr: 'FR MC LU MA DZ TN SN CI ML BF NE TG BJ CM CD CG GA GN MG HT',
  de: 'DE AT CH LI',
  it: 'IT SM VA',
  ca: 'AD',
  nl: 'NL BE SR',
  pl: 'PL',
  ru: 'RU BY KZ KG',
  uk: 'UA',
  sr: 'RS ME BA',
  el: 'GR CY',
  tr: 'TR',
  sv: 'SE',
  da: 'DK GL FO',
  nb: 'NO',
  fi: 'FI',
}

export const COUNTRY_LANG: Record<string, string> = Object.fromEntries(
  Object.entries(COUNTRIES).flatMap(([lang, codes]) => codes.split(' ').map((code) => [code, lang])),
)
