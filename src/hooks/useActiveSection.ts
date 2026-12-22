import { useEffect } from 'react'
import { useUi } from '../state/ui'

/** Keeps in the store the section crossing the middle of the window; none while the hero is there. */
export function useActiveSection(ids: readonly string[]) {
  const setActiveSection = useUi((s) => s.setActiveSection)

  useEffect(() => {
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    const crossing = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) crossing.add(target.id)
          else crossing.delete(target.id)
        }
        setActiveSection(ids.find((id) => crossing.has(id)) ?? null)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, setActiveSection])
}
