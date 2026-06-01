import { useState, useEffect } from 'react'

/**
 * useScrollY — tracks window.scrollY and returns it reactively
 * @returns {number} current scrollY value
 */
export function useScrollY() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollY
}
