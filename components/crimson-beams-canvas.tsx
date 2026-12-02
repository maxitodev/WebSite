"use client"

import { useEffect, useRef } from "react"

/**
 * Fondo tecnológico animado en negro y rojo carmesí inspirado en React Bits (Beams + Interactive Grid).
 * Dibuja haces de luz carmesí fluidos, cuadrícula técnica reactiva al puntero y pulsos de datos a 60fps.
 */
export function CrimsonBeamsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

    interface Pulse {
      vertical: boolean
      lineIndex: number
      pos: number
      speed: number
      length: number
      alpha: number
    }

    const GRID = 56
    const pulses: Pulse[] = []

    const seedPulses = () => {
      pulses.length = 0
      const cols = Math.max(8, Math.ceil(width / GRID))
      const rows = Math.max(6, Math.ceil(height / GRID))
      for (let i = 0; i < 16; i++) {
        const vertical = i % 2 === 0
        pulses.push({
          vertical,
          lineIndex: Math.floor(Math.random() * (vertical ? cols : rows)),
          pos: Math.random() * (vertical ? height : width),
          speed: 0.9 + Math.random() * 1.4,
          length: 90 + Math.random() * 140,
          alpha: 0.25 + Math.random() * 0.45,
        })
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seedPulses()
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = e.clientX - rect.left
      pointer.ty = e.clientY - rect.top
    }

    const onMouseLeave = () => {
      pointer.tx = -9999
      pointer.ty = -9999
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", onMouseMove, { passive: true })
    window.addEventListener("mouseleave", onMouseLeave)

    const drawFrame = (time: number) => {
      const t = time * 0.00055
      pointer.x += (pointer.tx - pointer.x) * 0.08
      pointer.y += (pointer.ty - pointer.y) * 0.08

      ctx.clearRect(0, 0, width, height)

      // 1. Flowing crimson architectural beams (diagonal glossy ribbons)
      ctx.save()
      for (let b = 0; b < 5; b++) {
        const offset = (b - 2) * (width * 0.19)
        const sway = Math.sin(t * (1.1 + b * 0.18) + b * 1.4) * 70
        const x0 = width * 0.58 + offset + sway
        const y0 = -120
        const x1 = x0 - height * 0.42
        const y1 = height + 140
        const beamW = 85 + b * 24

        const grad = ctx.createLinearGradient(x0 - beamW, y0, x0 + beamW, y1)
        grad.addColorStop(0, "rgba(225, 29, 46, 0)")
        grad.addColorStop(0.35, `rgba(225, 29, 46, ${0.06 + (b % 2) * 0.04})`)
        grad.addColorStop(0.5, `rgba(255, 59, 78, ${0.12 + (b % 2) * 0.05})`)
        grad.addColorStop(0.65, `rgba(180, 18, 34, ${0.05})`)
        grad.addColorStop(1, "rgba(225, 29, 46, 0)")

        ctx.strokeStyle = grad
        ctx.lineWidth = beamW
        ctx.beginPath()
        ctx.moveTo(x0, y0)
        ctx.bezierCurveTo(
          x0 - 80 + Math.cos(t + b) * 45,
          height * 0.35,
          x1 + 90 + Math.sin(t + b) * 45,
          height * 0.68,
          x1,
          y1
        )
        ctx.stroke()
      }
      ctx.restore()

      // 2. Precision carbon grid illuminated near cursor
      ctx.save()
      ctx.lineWidth = 1
      const cols = Math.ceil(width / GRID)
      const rows = Math.ceil(height / GRID)

      for (let c = 0; c <= cols; c++) {
        const x = c * GRID
        const dist = Math.abs(x - pointer.x)
        const boost = dist < 240 ? (1 - dist / 240) * 0.18 : 0
        ctx.strokeStyle =
          boost > 0
            ? `rgba(225, 29, 46, ${0.05 + boost})`
            : "rgba(255, 255, 255, 0.038)"
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }

      for (let r = 0; r <= rows; r++) {
        const y = r * GRID
        const dist = Math.abs(y - pointer.y)
        const boost = dist < 240 ? (1 - dist / 240) * 0.18 : 0
        ctx.strokeStyle =
          boost > 0
            ? `rgba(225, 29, 46, ${0.05 + boost})`
            : "rgba(255, 255, 255, 0.038)"
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // 3. Pointer-tracked crimson core radial illumination
      if (pointer.x > -200 && pointer.y > -200) {
        const radial = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          300
        )
        radial.addColorStop(0, "rgba(225, 29, 46, 0.18)")
        radial.addColorStop(0.45, "rgba(225, 29, 46, 0.05)")
        radial.addColorStop(1, "rgba(225, 29, 46, 0)")
        ctx.fillStyle = radial
        ctx.fillRect(pointer.x - 300, pointer.y - 300, 600, 600)
      }

      // 4. Traveling crimson data pulses along grid tracks
      if (!reducedMotion) {
        for (const p of pulses) {
          p.pos += p.speed
          if (p.vertical) {
            if (p.pos - p.length > height) {
              p.pos = -20
              p.lineIndex = Math.floor(Math.random() * Math.max(1, cols))
            }
            const x = p.lineIndex * GRID
            const g = ctx.createLinearGradient(x, p.pos - p.length, x, p.pos)
            g.addColorStop(0, "rgba(225, 29, 46, 0)")
            g.addColorStop(1, `rgba(255, 59, 78, ${p.alpha})`)
            ctx.strokeStyle = g
            ctx.lineWidth = 1.6
            ctx.beginPath()
            ctx.moveTo(x, p.pos - p.length)
            ctx.lineTo(x, p.pos)
            ctx.stroke()

            ctx.fillStyle = `rgba(255, 110, 125, ${p.alpha + 0.2})`
            ctx.fillRect(x - 1.5, p.pos - 1.5, 3, 3)
          } else {
            if (p.pos - p.length > width) {
              p.pos = -20
              p.lineIndex = Math.floor(Math.random() * Math.max(1, rows))
            }
            const y = p.lineIndex * GRID
            const g = ctx.createLinearGradient(p.pos - p.length, y, p.pos, y)
            g.addColorStop(0, "rgba(225, 29, 46, 0)")
            g.addColorStop(1, `rgba(255, 59, 78, ${p.alpha})`)
            ctx.strokeStyle = g
            ctx.lineWidth = 1.6
            ctx.beginPath()
            ctx.moveTo(p.pos - p.length, y)
            ctx.lineTo(p.pos, y)
            ctx.stroke()

            ctx.fillStyle = `rgba(255, 110, 125, ${p.alpha + 0.2})`
            ctx.fillRect(p.pos - 1.5, y - 1.5, 3, 3)
          }
        }
      }
      ctx.restore()

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    rafId = requestAnimationFrame(drawFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
