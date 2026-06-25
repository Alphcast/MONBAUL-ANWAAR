"use client"

import { useEffect, useState, useRef } from "react"

interface CountUpProps {
  end: number
  duration?: number
  suffix?: string
}

export default function CountUp({ end, duration = 2 }: CountUpProps) {
  const [count, setCount] = useState(0)
  const startTime = useRef<number | null>(null)
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    if (end === 0) return

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp
      const progress = Math.min((timestamp - startTime.current) / (duration * 1000), 1)
      const current = Math.floor(progress * end)

      setCount(current)

      if (progress < 1) {
        rafId.current = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    rafId.current = requestAnimationFrame(animate)

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [end, duration])

  return <>{count.toLocaleString()}</>
}
