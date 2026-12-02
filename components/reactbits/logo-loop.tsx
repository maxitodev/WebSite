"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { OfficialLogo, type TechIconKey } from "@/components/tech-icons"

const ROW_TOP: Array<{ name: string; key: TechIconKey }> = [
  { name: "Next.js", key: "nextjs" },
  { name: "React", key: "react" },
  { name: "TypeScript", key: "typescript" },
  { name: "Expo", key: "expo" },
  { name: "Tailwind CSS", key: "tailwind" },
  { name: "GSAP", key: "gsap" },
  { name: "Figma", key: "figma" },
  { name: "Supabase", key: "supabase" },
  { name: "PostgreSQL", key: "postgresql" },
  { name: "Sanity CMS", key: "sanity" },
]

const ROW_BOTTOM: Array<{ name: string; key: TechIconKey }> = [
  { name: "OpenAI", key: "openai" },
  { name: "Claude", key: "claude" },
  { name: "LangChain", key: "langchain" },
  { name: "n8n", key: "n8n" },
  { name: "WhatsApp API", key: "whatsapp" },
  { name: "Stripe", key: "stripe" },
  { name: "MercadoPago", key: "mercadopago" },
  { name: "Python", key: "python" },
  { name: "FastAPI", key: "fastapi" },
  { name: "Vercel", key: "vercel" },
  { name: "AWS", key: "aws" },
  { name: "Docker", key: "docker" },
]

/**
 * DualLogoLoop (inspirado en React Bits LogoLoop) — doble carrusel opuesto de logotipos
 * oficiales con desaceleración suave al pasar el puntero y realce individual.
 */
export function DualLogoLoop() {
  const topRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const tweensRef = useRef<gsap.core.Tween[]>([])

  useEffect(() => {
    const top = topRef.current
    const bottom = bottomRef.current
    if (!top || !bottom) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      const t1 = gsap.fromTo(
        top,
        { xPercent: 0 },
        { xPercent: -50, duration: 34, ease: "none", repeat: -1 }
      )
      const t2 = gsap.fromTo(
        bottom,
        { xPercent: -50 },
        { xPercent: 0, duration: 38, ease: "none", repeat: -1 }
      )
      tweensRef.current = [t1, t2]
    })

    return () => {
      tweensRef.current = []
      ctx.revert()
    }
  }, [])

  const setSpeed = (scale: number) => {
    tweensRef.current.forEach((tw) => {
      gsap.to(tw, { timeScale: scale, duration: 0.45 })
    })
  }

  return (
    <div
      onMouseEnter={() => setSpeed(0.18)}
      onMouseLeave={() => setSpeed(1)}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-carbon/80 py-3.5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-carbon to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-carbon to-transparent sm:w-24"
      />

      <div className="space-y-2.5">
        <div
          ref={topRef}
          className="flex w-max items-center gap-2.5 will-change-transform"
        >
          {[...ROW_TOP, ...ROW_TOP].map((item, idx) => (
            <div
              key={`top-${item.key}-${idx}`}
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-carbon-elevated px-3.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson/60 hover:bg-carbon-card"
            >
              <OfficialLogo
                iconKey={item.key}
                className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
              />
              <span className="whitespace-nowrap text-xs font-semibold text-titanium">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        <div
          ref={bottomRef}
          className="flex w-max items-center gap-2.5 will-change-transform"
        >
          {[...ROW_BOTTOM, ...ROW_BOTTOM].map((item, idx) => (
            <div
              key={`bot-${item.key}-${idx}`}
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-carbon-elevated px-3.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson/60 hover:bg-carbon-card"
            >
              <OfficialLogo
                iconKey={item.key}
                className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
              />
              <span className="whitespace-nowrap text-xs font-semibold text-titanium">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
