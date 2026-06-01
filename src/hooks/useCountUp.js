import { useState, useEffect } from 'react'

/**
 * useCountUp — animates a number from 0 to the numeric part of `target`
 * @param {string} target  — e.g. "50,000+" or "94%"
 * @param {number} duration — animation duration in ms
 * @param {boolean} start  — triggers the animation when true
 * @returns {number} current count value
 */
export function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    const numTarget = parseInt(target.replace(/\D/g, ''), 10)
    if (isNaN(numTarget)) return

    let startTime = null
    let rafId

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * numTarget))
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [start, target, duration])

  return count
}
