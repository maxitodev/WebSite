"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLanguage } from "@/lib/language-context"
import { getCopy } from "@/lib/translations"

gsap.registerPlugin(ScrollTrigger)

/**
 * ScrollVelocity (estilo React Bits) — doble banda tipográfica cinética que acelera
 * y cambia de dirección dinámicamente según la velocidad de la rueda del ratón.
 */
export function ScrollVelocityBanner({
  rows,
}: {
  rows?: [string, string]
}) {
  const { lang } = useLanguage()
  const activeRows = rows ?? getCopy(lang).velocityRows
  const containerRef = useRef<HTMLDivElement>(null)
  const track1Ref = useRef<HTMLDivElement>(null)
  const track2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const t1 = track1Ref.current
    const t2 = track2Ref.current
    if (!container || !t1 || !t2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let x1 = 0
    let x2 = -50
    let direction = 1
    let boost = 0

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const vel = self.getVelocity()
        if (Math.abs(vel) > 15) {
          direction = vel > 0 ? 1 : -1
          boost = Math.min(Math.abs(vel) / 420, 4.5)
        }
      },
    })

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 50) / 1000
      boost *= 0.92
      const baseSpeed = 2.4 + boost * 3.8

      x1 -= direction * baseSpeed * dt
      x2 += direction * baseSpeed * dt

      if (x1 <= -50) x1 += 50
      if (x1 > 0) x1 -= 50
      if (x2 >= 0) x2 -= 50
      if (x2 < -50) x2 += 50

      gsap.set(t1, { xPercent: x1 })
      gsap.set(t2, { xPercent: x2 })
    }

    gsap.ticker.add(tick)

    return () => {
      trigger.kill()
      gsap.ticker.remove(tick)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-carbon py-3.5 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-carbon to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-carbon to-transparent sm:w-28" />

      <div className="space-y-2">
        <div ref={track1Ref} className="flex w-max will-change-transform">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              className="pr-8 font-display text-2xl font-extrabold tracking-[-0.02em] text-white/90 sm:text-4xl"
            >
              {activeRows[0]} <span className="text-crimson-bright">◆</span>
            </span>
          ))}
        </div>

        <div ref={track2Ref} className="flex w-max will-change-transform">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              className="pr-8 font-display text-2xl font-extrabold tracking-[-0.02em] text-white/25 sm:text-4xl"
            >
              {activeRows[1]} <span className="text-crimson/70">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
