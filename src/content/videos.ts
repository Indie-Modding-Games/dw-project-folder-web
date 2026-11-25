import { channelVideos } from './channelVideos.generated'

export interface VideoRef {
  id: string
  /** Título real del vídeo (feed del canal) o clave i18n (destacados de reserva). */
  title?: string
  titleKey?: string
}

/** Reserva: solo se usa si el feed del canal está vacío o no se pudo sincronizar. */
const FALLBACK: VideoRef[] = [
  { id: 'E-UZVcreybA', titleKey: 'media.v1' },
  { id: 'QtiojuiHawQ', titleKey: 'media.v2' },
  { id: '', titleKey: 'media.v3' },
  { id: '', titleKey: 'media.v4' },
]

const MAX_VIDEOS = 4

/**
 * Últimos vídeos públicos del canal, ordenados por fecha de publicación.
 * La lista se genera en el build desde el feed Atom de YouTube (ver scripts/sync-videos.mjs).
 */
export const videos: VideoRef[] =
  channelVideos.length > 0
    ? channelVideos.slice(0, MAX_VIDEOS).map(({ id, title }) => ({ id, title }))
    : FALLBACK
