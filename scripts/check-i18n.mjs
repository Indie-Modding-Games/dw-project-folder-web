import { readdir } from 'node:fs/promises'

/**
 * Compares every catalogue with the English one: keys, list lengths, `{slots}` and texts left in English.
 * `node scripts/check-i18n.mjs` checks all of them, `… it ca` only those.
 */
const dir = new URL('../src/i18n/', import.meta.url)
const load = async (lang) => Object.values(await import(new URL(`${lang}.ts`, dir).href))[0]
const flat = (node, path = '') =>
  typeof node === 'string' ? [[path, node]] : Object.entries(node).flatMap(([k, v]) => flat(v, path ? `${path}.${k}` : k))
const slots = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join(' ')

const files = (await readdir(dir)).map((f) => f.replace(/\.ts$/, ''))
const notCatalogues = ['context', 'detect', 'types', 'en']
const langs = process.argv.length > 2 ? process.argv.slice(2) : files.filter((f) => !notCatalogues.includes(f))
const english = new Map(flat(await load('en')))
let problems = 0
const report = (...parts) => { problems++; console.log(...parts) }

for (const lang of langs) {
  const texts = new Map(flat(await load(lang)))
  for (const [key, source] of english) {
    const text = texts.get(key)
    if (!text?.trim()) report(lang, key, 'missing')
    else if (slots(text) !== slots(source)) report(lang, key, 'slots differ:', text)
    else if (text === source && source.split(' ').length > 3) report(lang, key, 'still in English')
    else if (text.normalize('NFC') !== text) report(lang, key, 'not NFC')
  }
  for (const key of texts.keys()) if (!english.has(key)) report(lang, key, 'not in English')
}
console.log(`${langs.length} catalogues, ${problems} problems`)
process.exitCode = problems ? 1 : 0
