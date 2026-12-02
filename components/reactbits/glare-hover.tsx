"use client"

import { ReactNode } from "react"

/**
 * GlareHover (inspirado en React Bits GlareHover) — destello diagonal especular suave al pasar el puntero.
 */
export function GlareHover({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`group/glare relative overflow-hidden ${className}`}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 -translate-x-[130%] skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-all duration-700 ease-out group-hover/glare:translate-x-[130%] group-hover/glare:opacity-100 motion-reduce:hidden"
      />
    </div>
  )
}
