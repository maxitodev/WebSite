"use client"

import { ReactNode } from "react"

/**
 * ElectricBorder (inspirado en React Bits ElectricBorder) — borde animado de energía carmesí
 * con haz giratorio de alta suavidad y brillo perimetral controlado.
 */
export function ElectricBorder({
  children,
  className = "",
  innerClassName = "",
  radiusClass = "rounded-3xl",
  speed = "6s",
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
  radiusClass?: string
  speed?: string
}) {
  return (
    <div
      className={`group/eb relative overflow-hidden p-[1.5px] ${radiusClass} ${className}`}
    >
      {/* Dual rotating crimson energy conic beams */}
      <div
        aria-hidden="true"
        style={{
          animationDuration: speed,
          background:
            "conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(225,29,46,0.18) 45deg, #FF3B4E 88deg, #FFFFFF 94deg, #E11D2E 104deg, transparent 150deg, transparent 210deg, rgba(225,29,46,0.22) 265deg, #FF3B4E 282deg, transparent 330deg)",
        }}
        className="pointer-events-none absolute -inset-[120%] animate-spin opacity-80 transition-opacity duration-500 group-hover/eb:opacity-100 motion-reduce:animate-none"
      />
      {/* Static subtle base hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border border-white/10 ${radiusClass}`}
      />
      {/* Inner surface */}
      <div
        className={`relative z-10 h-full w-full overflow-hidden bg-carbon-elevated ${radiusClass} ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  )
}
