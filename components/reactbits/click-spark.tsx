"use client"

import { ReactNode, useEffect, useRef } from "react"

interface Spark {
  x: number
  y: number
  angle: number
  startTime: number
}

/**
 * ClickSpark (estilo React Bits) — genera un destello radial carmesí en el punto exacto de cada clic.
 */
export function ClickSpark({
  children,
  sparkColor = "#FF3B4E",
  sparkSize = 11,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 420,
}: {
  children: ReactNode
  sparkColor?: string
  sparkSize?: number
  sparkRadius?: number
  sparkCount?: number
  duration?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sparksRef = useRef<Spark[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (reducedMotion) return

    let rafId = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointerDown = (e: PointerEvent) => {
      const now = performance.now()
      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (2 * Math.PI * i) / sparkCount + (Math.random() - 0.5) * 0.2,
          startTime: now,
        })
      }
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.startTime
        if (elapsed >= duration) return false

        const progress = elapsed / duration
        const eased = 1 - Math.pow(1 - progress, 3)
        const distance = eased * sparkRadius
        const lineLength = sparkSize * (1 - eased)

        const x1 = spark.x + distance * Math.cos(spark.angle)
        const y1 = spark.y + distance * Math.sin(spark.angle)
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle)
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle)

        ctx.strokeStyle = sparkColor
        ctx.globalAlpha = 1 - progress
        ctx.lineWidth = 2
        ctx.lineCap = "round"
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
        return true
      })

      ctx.globalAlpha = 1
      rafId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointerdown", onPointerDown)
    }
  }, [sparkColor, sparkSize, sparkRadius, sparkCount, duration])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[95] h-full w-full"
      />
      {children}
    </>
  )
}
