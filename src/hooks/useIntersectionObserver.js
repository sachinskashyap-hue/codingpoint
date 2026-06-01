import { useState, useEffect, useRef } from 'react'

/**
 * useIntersectionObserver — fires once when the returned ref enters the viewport
 * @param {object} options — IntersectionObserver options
 * @returns {{ ref, isVisible }}
 */
export function useIntersectionObserver(options = { threshold: 0.3 }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.disconnect() // fire once only
      }
    }, options)

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { ref, isVisible }
}
