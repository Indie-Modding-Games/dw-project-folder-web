import dawn from '../assets/hero/dawn.webp'
import dawnWide from '../assets/hero/dawn-wide.webp'
import logo from '../assets/hero/logo-640.webp'
import { matchLang } from '../i18n/detect'
import { LANGS, LANGUAGES, langPath, translate } from '../i18n/types'

/**
 * 404.html: one file for every missing address, so it carries all the languages and shows the one of the
 * address, the saved choice or the browser. Self-contained; colours follow the dark palette of tokens.css.
 */
export function renderNotFound(): string {
  const blocks = LANGS.map((lang) => {
    const code = LANGUAGES[lang].tag
    return `<section lang="${code}" data-lang="${lang}"${lang === 'es' ? '' : ' hidden'}>
        <h1>${translate(lang, 'notFound.title')}</h1>
        <p>${translate(lang, 'notFound.text')}</p>
        <a href="${langPath(lang, '/')}">${translate(lang, 'notFound.home')}</a>
      </section>`
  }).join('\n      ')
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="#071633" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>404 · Digimon Project Folder</title>
    <style>
      * { box-sizing: border-box; margin: 0 }
      body {
        display: grid; align-content: end; min-height: 100vh; min-height: 100svh;
        padding: 24px max(20px, env(safe-area-inset-right)) max(40px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left));
        background: linear-gradient(transparent 35%, rgb(5 14 34 / .88) 72%), url("${dawn}") center / cover #071633;
        color: #f3f8ff; font: 1.0625rem/1.55 "Inter", "Segoe UI", system-ui, -apple-system, "Noto Sans", sans-serif;
        text-align: center;
      }
      main { display: grid; justify-items: center; gap: 20px }
      img { width: min(240px, 60vw); height: auto; filter: drop-shadow(0 6px 14px rgb(5 14 34 / .55)) }
      h1 { font-size: clamp(1.5rem, 1.1rem + 1.9vw, 2.5rem); line-height: 1.2; letter-spacing: -.02em; text-wrap: balance }
      p { max-width: 46ch; margin: 10px auto 22px; color: #d5e4f7; text-wrap: balance }
      a {
        display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; border-radius: 999px;
        background: #ffb52e; color: #1d1200; font-weight: 700; text-decoration: none;
      }
      a:hover { background: #ffc658 }
      a:focus-visible { outline: 3px solid #7ff0ff; outline-offset: 3px }
      [hidden] { display: none }
      @media (min-width: 480px) {
        body { background-image: linear-gradient(transparent 35%, rgb(5 14 34 / .88) 78%), url("${dawnWide}") }
      }
    </style>
  </head>
  <body>
    <main>
      <img src="${logo}" alt="Digimon Project Folder" width="640" height="305" />
      ${blocks}
    </main>
    <script>
      ;(function () {
        var blocks = [].slice.call(document.querySelectorAll('[data-lang]'))
        var saved
        try { saved = (JSON.parse(localStorage.getItem('dwe-prefs')).state || {}).preferredLang } catch (e) {}
        var matchLang = ${matchLang}
        var wanted = [location.pathname.split('/')[1], saved, matchLang(navigator.languages || [], ${JSON.stringify(LANGS)}), 'en']
        for (var i = 0; i < wanted.length; i++) {
          var found = blocks.filter(function (b) { return b.dataset.lang === wanted[i] })[0]
          if (!found) continue
          blocks.forEach(function (b) { b.hidden = b !== found })
          document.documentElement.lang = found.lang
          break
        }
      })()
    </script>
  </body>
</html>
`
}
