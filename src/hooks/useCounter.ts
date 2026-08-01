import { useState, useEffect, useRef } from 'react'

interface UseCounterOptions {
  start?: number
  end: number
  duration?: number
  delay?: number
  suffix?: string
  prefix?: string
  decimals?: number
}

export const useCounter = ({
  start = 0,
  end,
  duration = 2000,
  delay = 0,
  decimals = 0,
}: UseCounterOptions) => {
  const [count, setCount] = useState(start)
  const [isRunning, setIsRunning] = useState(false)
  const rafRef = useRef<number>()
  const startTimeRef = useRef<number>()

  const startCounter = () => {
    if (isRunning) return
    setIsRunning(true)

    const actualDelay = setTimeout(() => {
      const animate = (timestamp: number) => {
        if (!startTimeRef.current) startTimeRef.current = timestamp
        const elapsed = timestamp - startTimeRef.current
        const progress = Math.min(elapsed / duration, 1)

        // Easing function (easeOutExpo)
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        const current = start + (end - start) * eased

        setCount(parseFloat(current.toFixed(decimals)))

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(animate)
        } else {
          setCount(end)
          setIsRunning(false)
        }
      }

      rafRef.current = requestAnimationFrame(animate)
    }, delay)

    return actualDelay
  }

  const reset = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    startTimeRef.current = undefined
    setCount(start)
    setIsRunning(false)
  }

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return { count, startCounter, reset, isRunning }
}
