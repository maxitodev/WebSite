"use client"

import { ReactNode } from "react"

/**
 * GradientText (inspirado en React Bits GradientText) — tipografía con gradiente fluido animado.
 */
export function GradientText({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-block bg-[linear-gradient(110deg,#FF3B4E_0%,#FFFFFF_38%,#FF6B78_62%,#E11D2E_100%)] bg-[length:220%_100%] bg-clip-text text-transparent animate-shine motion-reduce:animate-none ${className}`}
    >
      {children}
    </span>
  )
}
