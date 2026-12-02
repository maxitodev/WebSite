"use client"

import { useEffect, useRef } from "react"

/**
 * SquaresGrid (inspirado en React Bits Squares) — cuadrícula geométrica animada que deriva
 * diagonalmente y enciende las celdas en rojo carmesí al pasar el puntero.
 */
export function SquaresGrid({
  squareSize = 44,
  speed = 0.25,
  className = "",
}: {
  squareSize?: number
  speed?: number
  className?: string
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
    let offset = 0
    const mouse = { x: -9999, y: -9999 }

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

    const parentEl = canvas.parentElement
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    parentEl?.addEventListener("mousemove", onMove, { passive: true })
    parentEl?.addEventListener("mouseleave", onLeave, { passive: true })

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const shift = offset % squareSize

      for (let x = -squareSize; x < w + squareSize; x += squareSize) {
        for (let y = -squareSize; y < h + squareSize; y += squareSize) {
          const sx = x + shift
          const sy = y + shift

          const cx = sx + squareSize / 2
          const cy = sy + squareSize / 2
          const dist = Math.hypot(cx - mouse.x, cy - mouse.y)

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.24
            ctx.fillStyle = `rgba(225, 29, 46, ${alpha})`
            ctx.fillRect(sx + 1, sy + 1, squareSize - 2, squareSize - 2)
          }

          ctx.strokeStyle =
            dist < 130
              ? `rgba(255, 59, 78, ${0.08 + (1 - dist / 130) * 0.28})`
              : "rgba(255, 255, 255, 0.035)"
          ctx.lineWidth = 1
          ctx.strokeRect(sx, sy, squareSize, squareSize)
        }
      }

      // Soft radial vignette mask
      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        Math.min(w, h) * 0.2,
        w / 2,
        h / 2,
        Math.max(w, h) * 0.72
      )
      grad.addColorStop(0, "rgba(15, 16, 22, 0)")
      grad.addColorStop(1, "rgba(15, 16, 22, 0.88)")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      if (!reduced) {
        offset += speed
        rafId = requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
      parentEl?.removeEventListener("mousemove", onMove)
      parentEl?.removeEventListener("mouseleave", onLeave)
    }
  }, [squareSize, speed])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
