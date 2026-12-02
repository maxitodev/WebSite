"use client"

import { ReactNode, useRef } from "react"
import { gsap } from "gsap"

/**
 * Magnet (estilo React Bits) — atrae suavemente botones o elementos hacia el puntero.
 */
export function Magnet({
  children,
  strength = 0.28,
  className = "inline-block",
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength

    gsap.to(el, {
      x: dx,
      y: dy,
      duration: 0.35,
      ease: "power3.out",
    })
  }

  const handleLeave = () => {
    if (!ref.current) return
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: "elastic.out(1, 0.45)",
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}

/**
 * StarBorder (estilo React Bits) — borde luminoso giratorio en carmesí para CTAs clave.
 */
export function StarBorder({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`group relative inline-flex overflow-hidden rounded-2xl p-[1.5px] ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-150%] animate-[spin_4.2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#E11D2E_20%,#FF5A6A_30%,transparent_48%,transparent_100%)] opacity-90"
      />
      <div className="relative z-10 flex w-full items-center justify-center rounded-[calc(1rem-1.5px)]">
        {children}
      </div>
    </div>
  )
}
