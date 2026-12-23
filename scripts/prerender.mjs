import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'

/**
 * Turns the client build into one static page per language (/, /en/, /pt/…): full HTML for
 * crawlers and link previews, then React hydrates it. Also writes 404.html, sitemap.xml and agents.txt.
 */
const dist = new URL('../dist/', import.meta.url)
const ssrDir = new URL('../dist-ssr/', import.meta.url)
const ssr = await import(new URL('entry-server.js', ssrDir).href)
const isPortable = process.env.SITE_BASE === './'

// The page is readable without the script, so the hero picture goes first.
const template = (await readFile(new URL('index.html', dist), 'utf8')).replace(
  '<script type="module" crossorigin',
  '<script type="module" crossorigin fetchpriority="low"',
)
if (!template.includes('<!--seo:start-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html lost the prerender markers')
}

/** Portable copy: every path is relative to the page's own folder and the script is a classic one. */
function makePortable(html, depth) {
  const root = '../'.repeat(depth) || './'
  return html
    .replaceAll('/__site__/', root)
    .replaceAll('="./', `="${root}`)
    .replace('<script type="module" crossorigin', '<script defer')
    .replace('<link rel="stylesheet" crossorigin', '<link rel="stylesheet"')
}

for (const lang of ssr.LANGS) {
  // Replacer functions: the rendered markup may contain `$` sequences.
  const html = template
    .replace(/<html lang="[^"]*"/, () => `<html lang="${ssr.LANGUAGES[lang].tag}"`)
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => ssr.renderHead(lang))
    .replace('<div id="root"></div>', () => `<div id="root">${ssr.render(lang)}</div>`)
  const isRoot = lang === 'es'
  const dir = isRoot ? dist : new URL(`${lang}/`, dist)
  await mkdir(dir, { recursive: true })
  await writeFile(new URL('index.html', dir), isPortable ? makePortable(html, isRoot ? 0 : 1) : html)
}

// GitHub Pages serves this file for every address that does not exist.
if (!isPortable) await writeFile(new URL('404.html', dist), ssr.renderNotFound())
await writeFile(new URL('sitemap.xml', dist), ssr.renderSitemap(new Date().toISOString().slice(0, 10)))
// agents.txt predates the llms.txt convention; both serve the same notes.
await copyFile(new URL('llms.txt', dist), new URL('agents.txt', dist))
await rm(ssrDir, { recursive: true, force: true })

console.log(`Prerendered ${ssr.LANGS.length} pages: ${ssr.LANGS.join(' ')}`)
