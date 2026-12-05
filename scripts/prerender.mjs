import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'

/**
 * Turns the client build into one static page per language (/, /en/, /pt/…): full HTML for
 * crawlers and link previews, then React hydrates it. Also writes sitemap.xml and agents.txt.
 */
const dist = new URL('../dist/', import.meta.url)
const ssrDir = new URL('../dist-ssr/', import.meta.url)
const ssr = await import(new URL('entry-server.js', ssrDir).href)

const template = await readFile(new URL('index.html', dist), 'utf8')
if (!template.includes('<!--seo:start-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html lost the prerender markers')
}

for (const lang of ssr.LANGS) {
  // Replacer functions: the rendered markup may contain `$` sequences.
  const html = template
    .replace(/<html lang="[^"]*"/, () => `<html lang="${ssr.HREFLANG[lang]}"`)
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => ssr.renderHead(lang))
    .replace('<div id="root"></div>', () => `<div id="root">${ssr.render(lang)}</div>`)
  const dir = lang === 'es' ? dist : new URL(`${lang}/`, dist)
  await mkdir(dir, { recursive: true })
  await writeFile(new URL('index.html', dir), html)
}

await writeFile(new URL('sitemap.xml', dist), ssr.renderSitemap(new Date().toISOString().slice(0, 10)))
// agents.txt predates the llms.txt convention; both serve the same notes.
await copyFile(new URL('llms.txt', dist), new URL('agents.txt', dist))
await rm(ssrDir, { recursive: true, force: true })

console.log(`Prerendered ${ssr.LANGS.length} pages: ${ssr.LANGS.map((l) => ssr.langPath(l)).join(' ')}`)
