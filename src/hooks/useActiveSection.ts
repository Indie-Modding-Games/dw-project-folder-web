import { useEffect } from 'react'
import { useUi } from '../state/ui'

/** Marca en el store la sección visible (banda central del viewport) para resaltar el menú. */
export function useActiveSection(ids: readonly string[]) {
  const setActiveSection = useUi((s) => s.setActiveSection)

  useEffect(() => {
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (targets.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActiveSection(hit.target.id)
        else if (window.scrollY < 200) setActiveSection(null)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, setActiveSection])
}
