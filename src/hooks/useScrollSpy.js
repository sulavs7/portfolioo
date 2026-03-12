/**
 * useScrollSpy.js
 * Returns the id of the section currently in view.
 */
import { useState, useEffect } from 'react'

export default function useScrollSpy(sectionIds = [], offset = 120) {
  const [active, setActive] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY
      let current = sectionIds[0]
      sectionIds.forEach(id => {
        const el = document.getElementById(id)
        if (el && scrollY >= el.offsetTop - offset) current = id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [sectionIds, offset])

  return active
}
