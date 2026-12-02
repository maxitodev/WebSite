"use client"

import { ReactNode, useRef } from "react"

/**
 * MagicBentoGrid (estilo React Bits Magic Bento) — ilumina los bordes de tarjetas cercanas
 * simultáneamente mediante coordenadas CSS compartidas (--mx, --my).
 */
export function MagicBentoGrid({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const gridRef = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current
    if (!grid) return
    const cards = grid.querySelectorAll<HTMLElement>("[data-bento-card]")
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`)
      card.style.setProperty("--my", `${e.clientY - rect.top}px`)
      card.style.setProperty("--glow-op", "1")
    })
  }

  const onLeave = () => {
    const grid = gridRef.current
    if (!grid) return
    const cards = grid.querySelectorAll<HTMLElement>("[data-bento-card]")
    cards.forEach((card) => {
      card.style.setProperty("--glow-op", "0")
    })
  }

  return (
    <div
      ref={gridRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
    >
      {children}
    </div>
  )
}

export function MagicBentoCard({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      data-bento-card
      style={
        {
          "--mx": "50%",
          "--my": "50%",
          "--glow-op": 0,
        } as React.CSSProperties
      }
      className={`group relative overflow-hidden rounded-2xl p-[1px] ${className}`}
    >
      {/* Border proximity spotlight */}
      <div
        aria-hidden="true"
        style={{
          opacity: "var(--glow-op)",
          background:
            "radial-gradient(280px circle at var(--mx) var(--my), rgba(255, 59, 78, 0.85), rgba(225, 29, 46, 0.15) 45%, transparent 72%)",
        }}
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
      />
      {/* Static base border fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10"
      />
      {/* Inner card surface + soft internal glow */}
      <div className="relative z-10 h-full rounded-[calc(1rem-1px)] bg-carbon-elevated p-4">
        <div
          aria-hidden="true"
          style={{
            opacity: "var(--glow-op)",
            background:
              "radial-gradient(240px circle at var(--mx) var(--my), rgba(225, 29, 46, 0.14), transparent 70%)",
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  )
}
