/** Links externos. Única fuente: componentes y secciones nunca escriben URLs. */
export const links = {
  github: 'https://github.com/indie-modding-games/dw-engine',
  organization: 'https://github.com/Indie-Modding-Games',
  licence: 'https://github.com/Indie-Modding-Games/dw-engine/blob/main/LICENSE',
  releases: 'https://github.com/indie-modding-games/dw-engine/releases',
  launcherReleases: 'https://github.com/Indie-Modding-Games/dw-launcher/releases',
  issues: 'https://github.com/indie-modding-games/dw-engine/issues',
  // Se lee con /latest (la versión más nueva que no se ha retirado); ver state/releaseSource.ts.
  releaseApi: 'https://api.github.com/repos/Indie-Modding-Games/dw-engine/releases',
  launcherApi: 'https://api.github.com/repos/Indie-Modding-Games/dw-launcher/releases',
  docs: 'https://docs.project-folder.com/',
  docsEs: 'https://docs.project-folder.com/es/',
  launcherRepo: 'https://github.com/Indie-Modding-Games/dw-launcher',
  uiRepo: 'https://github.com/Indie-Modding-Games/dw-ui-classic',
  mapperRepo: 'https://github.com/Indie-Modding-Games/dw-mapper',
  androidRepo: 'https://github.com/Indie-Modding-Games/dw-android',
  discord: 'https://discord.gg/MyJ2tMvZym',
  youtube: 'https://www.youtube.com/@DigimonWorldProjectFolder',
  kofi: 'https://ko-fi.com/indiemoddinggames',
  patreon: 'https://www.patreon.com/cw/IndieModdingGames',
} as const

/** La documentación está en inglés y en español; el resto de idiomas lee la inglesa. */
export const docsUrl = (lang: string, page = '') => (lang === 'es' ? links.docsEs : links.docs) + page
