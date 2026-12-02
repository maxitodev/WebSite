"use client"

import { useEffect, useRef } from "react"

/**
 * AuroraBackdrop (inspirado en React Bits Aurora) — ondas suaves carmesí-obsidiana en Canvas 2D
 * sin sobrecarga WebGL, pausadas automáticamente si prefers-reduced-motion está activo.
 */
export function AuroraBackdrop({
  className = "",
  intensity = 0.22,
}: {
  className?: string
  intensity?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let rafId = 0
    let w = 0
    let h = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = parent.clientWidth
      h = parent.clientHeight
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize, { passive: true })

    let t = 0
    const render = () => {
      ctx.clearRect(0, 0, w, h)

      const blobs = [
        {
          x: w * (0.22 + Math.sin(t * 0.5) * 0.14),
          y: h * (0.18 + Math.cos(t * 0.4) * 0.1),
          r: Math.max(w, h) * 0.46,
          color: `rgba(225, 29, 46, ${intensity})`,
        },
        {
          x: w * (0.78 + Math.cos(t * 0.45) * 0.14),
          y: h * (0.24 + Math.sin(t * 0.35) * 0.12),
          r: Math.max(w, h) * 0.42,
          color: `rgba(255, 59, 78, ${intensity * 0.72})`,
        },
        {
          x: w * (0.5 + Math.sin(t * 0.3 + 1.2) * 0.18),
          y: h * (0.72 + Math.cos(t * 0.38) * 0.08),
          r: Math.max(w, h) * 0.38,
          color: `rgba(110, 18, 34, ${intensity * 0.85})`,
        },
      ]

      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r)
        g.addColorStop(0, b.color)
        g.addColorStop(0.55, "rgba(225, 29, 46, 0.03)")
        g.addColorStop(1, "rgba(7, 7, 10, 0)")
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      if (!reduced) {
        t += 0.008
        rafId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
    }
  }, [intensity])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
