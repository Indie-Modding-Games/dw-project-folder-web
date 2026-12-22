import type { TextKey } from '../i18n/types'

export interface Picture {
  src: string
  srcSet: string
  width: number
  height: number
  altKey: TextKey
  /** Drawn for the page or for the design; it carries a visible label. Captures leave it out. */
  illustration?: boolean
}

const files = import.meta.glob<string>('../assets/art/*.webp', { eager: true, query: '?url', import: 'default' })

function url(name: string): string | undefined {
  return files[`../assets/art/${name}.webp`]
}

/** `assets/art/<name>.webp`, with the lighter `<name>-<small>.webp` for phones when it exists. */
export function picture(name: string, altKey: TextKey, width: number, height: number, small = 640): Picture {
  const src = url(name)
  if (!src) throw new Error(`Missing picture: ${name}`)
  const smaller = url(`${name}-${small}`)
  return { src, srcSet: `${smaller ? `${smaller} ${small}w, ` : ''}${src} ${width}w`, width, height, altKey }
}

export const illustration = (name: string, altKey: TextKey, width = 1280, height = 720, small?: number): Picture => ({
  ...picture(name, altKey, width, height, small),
  illustration: true,
})
