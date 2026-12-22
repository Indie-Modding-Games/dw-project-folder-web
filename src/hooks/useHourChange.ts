import { useEffect, useState } from 'react'

type Hour = 'dawn' | 'day' | 'sunset' | 'night'

declare global {
  interface Window {
    /** Hour of the hero picture, by the visitor's clock. Defined in index.html, which needs it before paint. */
    hourNow: () => Hour
    /** Phone and desktop picture of each hour. Only in the built page. */
    heroPictures?: Record<Hour, [string, string]>
  }
}

const CHECK_EVERY = 30_000

/** Keeps `data-hour` right while the page stays open. Returns the hour that has just ended, to fade it out. */
export function useHourChange() {
  const [leaving, setLeaving] = useState<Hour | null>(null)

  useEffect(() => {
    const root = document.documentElement

    const check = async () => {
      const hour = window.hourNow()
      if (document.hidden || hour === root.dataset.hour) return
      await loadPicture(hour)
      if (hour === root.dataset.hour) return
      setLeaving(root.dataset.hour as Hour)
      root.dataset.hour = hour
    }

    const timer = setInterval(check, CHECK_EVERY)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])

  return { leaving, clear: () => setLeaving(null) }
}

/** The change waits for the new picture; without it the colours still change. */
async function loadPicture(hour: Hour) {
  const pictures = window.heroPictures?.[hour]
  if (!pictures) return
  const image = new Image()
  image.src = pictures[matchMedia('(min-width: 480px)').matches ? 1 : 0]
  await image.decode().catch(() => undefined)
}
