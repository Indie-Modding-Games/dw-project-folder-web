import { readFile, writeFile } from 'node:fs/promises'

/**
 * Sincroniza los vídeos públicos del canal con la web.
 * Usa el feed Atom público de YouTube: no necesita API key ni credenciales.
 * El canal se identifica por ID para que el handle (@...) pueda cambiar sin romper el feed.
 * ID extraído de https://www.youtube.com/@DigimonWorldProjectFolder (UCg2wtrmrCxfFe9Mkqs7AFjw).
 */
const CHANNEL_ID = 'UCg2wtrmrCxfFe9Mkqs7AFjw'
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`
const OUTPUT = new URL('../src/content/channelVideos.generated.ts', import.meta.url)
const MAX_VIDEOS = 12

/** Entidades XML → texto legible (los títulos del canal pueden traer &amp; y similares). */
function decodeXml(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .trim()
}

/** Primer texto de una etiqueta dentro de un <entry>; devuelve '' si no existe. */
function tagValue(entry, tag) {
  const match = entry.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))
  return match ? decodeXml(match[1]) : ''
}

async function fetchVideos() {
  const response = await fetch(FEED_URL, {
    headers: { 'user-agent': 'dw-project-folder-web/1.0 (video sync)' },
  })
  if (!response.ok) throw new Error(`YouTube RSS devolvió ${response.status}`)

  const xml = await response.text()
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((match) => match[1])

  const videos = entries
    .map((entry) => ({
      id: tagValue(entry, 'yt:videoId'),
      title: tagValue(entry, 'title'),
      publishedAt: tagValue(entry, 'published'),
    }))
    .filter((video) => /^[A-Za-z0-9_-]{11}$/.test(video.id) && video.title.length > 0)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, MAX_VIDEOS)

  if (videos.length === 0) throw new Error('El feed del canal no contenía vídeos')
  return videos
}

function render(videos) {
  return `/** Generado por scripts/sync-videos.mjs desde el canal de YouTube. No editar a mano. */
export interface ChannelVideo {
  id: string
  title: string
  publishedAt: string
}

/** Últimos vídeos públicos del canal (más recientes primero). */
export const channelVideos: ChannelVideo[] = ${JSON.stringify(videos, null, 2)}
`
}

let videos
try {
  videos = await fetchVideos()
} catch (error) {
  // Un fallo de red no debe romper el deploy: se conserva el último snapshot conocido.
  const previous = await readFile(OUTPUT, 'utf8').catch(() => '')
  if (previous) {
    console.warn(`Aviso: no se pudo actualizar el feed (${error.message}); se conserva el snapshot anterior.`)
    process.exit(0)
  }
  console.warn(`Aviso: no se pudo leer el feed (${error.message}); se genera una lista vacía.`)
  videos = []
}

await writeFile(OUTPUT, render(videos), 'utf8')
console.log(`Vídeos sincronizados: ${videos.length}${videos[0] ? ` (último: ${videos[0].title})` : ''}`)
