import dawn from '../assets/hero/dawn.webp'
import dawnWide from '../assets/hero/dawn-wide.webp'
import day from '../assets/hero/day.webp'
import dayWide from '../assets/hero/day-wide.webp'
import night from '../assets/hero/night.webp'
import nightWide from '../assets/hero/night-wide.webp'
import sunset from '../assets/hero/sunset.webp'
import sunsetWide from '../assets/hero/sunset-wide.webp'
import logo from '../assets/hero/logo.webp'
import logoSmall from '../assets/hero/logo-640.webp'
import { faq } from '../content/faq'
import { LOGO_SIZES } from '../content/hero'
import { links } from '../content/links'
import { releaseSnapshot } from '../content/release.generated'
import { COUNTRY_LANG, matchLang } from '../i18n/detect'
import { LANGS, LANGUAGES, langPath, translate, type Lang, type TextKey } from '../i18n/types'
import { formatVersion, recommended } from '../state/releaseSource.ts'

/** Public address. Canonical, hreflang, social and sitemap links always point here, wherever the copy is. */
const SITE_BASE = '/'
const SITE_URL = `https://project-folder.com${SITE_BASE}`

const PREVIEW = { path: 'og.jpg', width: 1200, height: 630 }

/** Phone and desktop picture of each hour; the inline script in index.html preloads the right one. */
const heroPictures = {
  dawn: [dawn, dawnWide],
  day: [day, dayWide],
  sunset: [sunset, sunsetWide],
  night: [night, nightWide],
}

/** A copy served from another place (a preview) stays out of the search engines. */
const isPublic = import.meta.env.BASE_URL === SITE_BASE

/** What the inline script of index.html needs to send a visitor of the root page to their language. */
const languageData = `window.siteLangs = ${JSON.stringify(LANGS)}; window.countryLang = ${JSON.stringify(COUNTRY_LANG)}; window.matchLang = ${matchLang}`

const release = recommended(releaseSnapshot)

export const pageUrl = (lang: Lang) => langPath(lang, SITE_URL)

const attr = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function jsonLd(lang: Lang): string {
  const t = (key: TextKey) => translate(lang, key)
  const home = pageUrl('es')
  const org = `${home}#org`
  const graph = [
    {
      '@type': 'Organization',
      '@id': org,
      name: 'Indie Modding Games',
      url: home,
      logo: `${SITE_URL}icon-512.png`,
      sameAs: [links.github, links.youtube, links.discord, links.kofi, links.patreon],
    },
    {
      '@type': 'WebSite',
      '@id': `${home}#website`,
      url: pageUrl(lang),
      name: 'Digimon Project Folder',
      alternateName: ['Digimon World Project Folder', 'Project Folder'],
      inLanguage: LANGUAGES[lang].tag,
      description: t('meta.description'),
      publisher: { '@id': org },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${home}#launcher`,
      name: 'Digimon Project Folder Launcher',
      applicationCategory: 'GameApplication',
      operatingSystem: 'Linux, Windows, macOS, Android',
      url: pageUrl(lang),
      downloadUrl: release?.url ?? links.releases,
      ...(release ? { softwareVersion: formatVersion(release.tag) } : {}),
      isAccessibleForFree: true,
      description: t('meta.description'),
      image: SITE_URL + PREVIEW.path,
      author: { '@id': org },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl(lang)}#faq`,
      inLanguage: LANGUAGES[lang].tag,
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: t(item.q),
        acceptedAnswer: { '@type': 'Answer', text: t(item.a) },
      })),
    },
  ]
  // The JSON goes inside a <script>, so `<` is escaped.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

/** SEO part of a language page's <head>; scripts/prerender.mjs puts it in. */
export function renderHead(lang: Lang): string {
  const t = (key: TextKey) => attr(translate(lang, key))
  const url = pageUrl(lang)
  const image = SITE_URL + PREVIEW.path
  const alternates = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${LANGUAGES[l].tag}" href="${pageUrl(l)}" />`,
  )
  const localeAlternates = LANGS.filter((l) => l !== lang).map(
    (l) => `<meta property="og:locale:alternate" content="${LANGUAGES[l].og}" />`,
  )
  return [
    `<title>${t('meta.title')}</title>`,
    `<meta name="description" content="${t('meta.description')}" />`,
    `<meta name="robots" content="${isPublic ? 'index, follow, max-image-preview:large' : 'noindex'}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    `<link rel="alternate" hreflang="x-default" href="${pageUrl('es')}" />`,
    `<link rel="alternate" type="text/plain" href="${SITE_URL}llms.txt" title="LLM notes" />`,
    `<script>window.heroPictures = ${JSON.stringify(heroPictures)}</script>`,
    ...(lang === 'es' ? [`<script>${languageData}</script>`] : []),
    `<link rel="preload" as="image" href="${logo}" imagesrcset="${logoSmall} 640w, ${logo} 1040w" imagesizes="${LOGO_SIZES}" fetchpriority="high" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Digimon Project Folder" />`,
    `<meta property="og:locale" content="${LANGUAGES[lang].og}" />`,
    ...localeAlternates,
    `<meta property="og:title" content="${t('meta.title')}" />`,
    `<meta property="og:description" content="${t('meta.description')}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${PREVIEW.width}" />`,
    `<meta property="og:image:height" content="${PREVIEW.height}" />`,
    `<meta property="og:image:alt" content="${t('meta.imageAlt')}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t('meta.title')}" />`,
    `<meta name="twitter:description" content="${t('meta.description')}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${t('meta.imageAlt')}" />`,
    `<script type="application/ld+json">${jsonLd(lang)}</script>`,
  ].join('\n    ')
}

/** sitemap.xml with the hreflang alternatives of each page. */
export function renderSitemap(lastmod: string): string {
  const alternates = LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${LANGUAGES[l].tag}" href="${pageUrl(l)}" />`,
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
