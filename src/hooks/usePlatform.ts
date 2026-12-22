import { useSyncExternalStore } from 'react'
import type { PlatformId } from '../content/downloads'

/** `unsupported` is a phone or tablet the game has no version for. */
export type VisitorPlatform = PlatformId | 'unsupported' | null

function detect(): VisitorPlatform {
  const { userAgent: ua, maxTouchPoints } = navigator
  if (/Android/i.test(ua)) return 'android'
  // iPadOS says it is a Mac; only the touch screen gives it away.
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && maxTouchPoints > 1)) return 'unsupported'
  if (/Windows/i.test(ua)) return 'windows'
  if (/Macintosh/i.test(ua)) return 'macos'
  if (/Linux/i.test(ua)) return 'linux'
  return null
}

const neverChanges = () => () => {}

/** System of the visitor; null in the prerendered page and when it cannot be told. */
export const usePlatform = (): VisitorPlatform => useSyncExternalStore(neverChanges, detect, () => null)
