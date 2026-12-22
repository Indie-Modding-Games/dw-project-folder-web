import { useEffect } from 'react'
import { useUi } from '../state/ui'

/** Offers the compact download button only while the big ones are out of sight. */
export function useDownloadShortcut(...ids: string[]) {
  const setDownloadShortcut = useUi((s) => s.setDownloadShortcut)
  const key = ids.join(' ')

  useEffect(() => {
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      setDownloadShortcut(visible.size === 0)
    })
    for (const id of key.split(' ')) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [key, setDownloadShortcut])
}
