"use client"

import { ReactNode, useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

/**
 * SpotlightCard — inspirado en React Bits SpotlightCard.
 * Ilumina la tarjeta y su contorno en rojo carmesí siguiendo el puntero con cero re-renders.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(225, 29, 46, 0.22)",
}: {
  children: ReactNode
  className?: string
  spotlightColor?: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    const glow = glowRef.current
    if (!card || !glow) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    glow.style.opacity = "1"
    glow.style.background = `radial-gradient(420px circle at ${x}px ${y}px, ${spotlightColor}, transparent 65%)`
  }

  const handleLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = "0"
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-20 flex h-full flex-col">{children}</div>
    </div>
  )
}

/**
 * TiltedCard — inspirado en React Bits TiltedCard.
 * Inclinación 3D física suave con GSAP + reflejo especular carmesí al pasar el puntero.
 */
export function TiltedCard({
  children,
  className = "",
  maxTilt = 7,
}: {
  children: ReactNode
  className?: string
  maxTilt?: number
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const glareRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = wrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5

    gsap.to(el, {
      rotateY: px * maxTilt * 2,
      rotateX: -py * maxTilt * 2,
      transformPerspective: 1000,
      duration: 0.45,
      ease: "power3.out",
    })

    if (glareRef.current) {
      const gx = (px + 0.5) * 100
      const gy = (py + 0.5) * 100
      glareRef.current.style.opacity = "1"
      glareRef.current.style.background = `radial-gradient(360px circle at ${gx}% ${gy}%, rgba(255, 59, 78, 0.2), transparent 60%)`
    }
  }

  const handleLeave = () => {
    if (wrapRef.current) {
      gsap.to(wrapRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.7,
        ease: "power3.out",
      })
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0"
    }
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative will-change-transform ${className}`}
    >
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  )
}

/**
 * DecryptedText — inspirado en React Bits DecryptedText.
 * Efecto sutil de decodificación técnica una sola vez al montar (respetando reduced-motion).
 */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>"

export function DecryptedText({
  text,
  className = "",
}: {
  text: string
  className?: string
}) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const totalFrames = 18
    const interval = setInterval(() => {
      frame += 1
      const revealed = Math.floor((frame / totalFrames) * text.length)
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === "·" || idx < revealed) return ch
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        })
        .join("")
      setDisplay(next)
      if (frame >= totalFrames) {
        clearInterval(interval)
        setDisplay(text)
      }
    }, 34)

    return () => clearInterval(interval)
  }, [text])

  return <span className={className}>{display}</span>
}
