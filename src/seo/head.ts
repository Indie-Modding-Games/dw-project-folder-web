import heroLogo from '../assets/hero.webp'
import { faq } from '../content/faq'
import { links } from '../content/links'
import { latestRelease } from '../content/release.generated'
import { HREFLANG, LANGS, OG_LOCALE, langPath, translate, type Lang } from '../i18n/types'

export const SITE_ORIGIN = 'https://indie-modding-games.github.io'

const BANNER = { path: 'banner.jpg', width: 1920, height: 640 }

const abs = (path: string) => SITE_ORIGIN + path
export const pageUrl = (lang: Lang) => abs(langPath(lang))

const attr = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function jsonLd(lang: Lang): string {
  const t = (key: string) => translate(lang, key)
  const home = pageUrl('es')
  const org = `${home}#org`
  const graph = [
    {
      '@type': 'Organization',
      '@id': org,
      name: 'Indie Modding Games',
      url: home,
      logo: abs(`${import.meta.env.BASE_URL}favicon.svg`),
      sameAs: [links.github, links.youtube, links.discord, links.kofi, links.patreon],
    },
    {
      '@type': 'WebSite',
      '@id': `${home}#website`,
      url: pageUrl(lang),
      name: 'Digimon Project Folder',
      alternateName: ['Digimon World Project Folder', 'Project Folder'],
      inLanguage: HREFLANG[lang],
      description: t('meta.description'),
      publisher: { '@id': org },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${home}#launcher`,
      name: 'Digimon Project Folder Launcher',
      applicationCategory: 'GameApplication',
      operatingSystem: 'Linux, macOS, Windows',
      url: pageUrl(lang),
      downloadUrl: latestRelease?.url ?? links.releases,
      ...(latestRelease ? { softwareVersion: latestRelease.tag.replace(/^v/, '') } : {}),
      isAccessibleForFree: true,
      description: t('meta.description'),
      image: abs(`${import.meta.env.BASE_URL}${BANNER.path}`),
      author: { '@id': org },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl(lang)}#faq`,
      inLanguage: HREFLANG[lang],
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: t(item.q),
        acceptedAnswer: { '@type': 'Answer', text: t(item.a) },
      })),
    },
  ]
  // `<` escapado: el JSON va dentro de un <script>.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

/** <head> SEO completo de una página de idioma (lo inserta scripts/prerender.mjs). */
export function renderHead(lang: Lang): string {
  const t = (key: string) => attr(translate(lang, key))
  const url = pageUrl(lang)
  const image = abs(`${import.meta.env.BASE_URL}${BANNER.path}`)
  const alternates = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="${pageUrl(l)}" />`,
  )
  const localeAlternates = LANGS.filter((l) => l !== lang).map(
    (l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`,
  )
  return [
    `<title>${t('meta.title')}</title>`,
    `<meta name="description" content="${t('meta.description')}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    `<link rel="alternate" hreflang="x-default" href="${pageUrl('es')}" />`,
    `<link rel="alternate" type="text/plain" href="${abs(`${import.meta.env.BASE_URL}llms.txt`)}" title="LLM notes" />`,
    `<link rel="preload" as="image" href="${heroLogo}" fetchpriority="high" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Digimon Project Folder" />`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
    ...localeAlternates,
    `<meta property="og:title" content="${t('meta.title')}" />`,
    `<meta property="og:description" content="${t('meta.description')}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${BANNER.width}" />`,
    `<meta property="og:image:height" content="${BANNER.height}" />`,
    `<meta property="og:image:alt" content="${t('meta.imageAlt')}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t('meta.title')}" />`,
    `<meta name="twitter:description" content="${t('meta.description')}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${t('meta.imageAlt')}" />`,
    `<script type="application/ld+json">${jsonLd(lang)}</script>`,
  ].join('\n    ')
}

/** sitemap.xml con las alternativas hreflang de cada página. */
export function renderSitemap(lastmod: string): string {
  const alternates = LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${pageUrl(l)}" />`,
  ).join('\n')
  const urls = LANGS.map(
    (lang) => `  <url>
    <loc>${pageUrl(lang)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${lang === 'es' ? '1.0' : '0.9'}</priority>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl('es')}" />
  </url>`,
  ).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
}
