"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { OfficialLogo, type TechIconKey } from "@/components/tech-icons"

const MARQUEE_TECHS: Array<{ name: string; key: TechIconKey }> = [
  { name: "Next.js", key: "nextjs" },
  { name: "React", key: "react" },
  { name: "TypeScript", key: "typescript" },
  { name: "Expo", key: "expo" },
  { name: "Supabase", key: "supabase" },
  { name: "PostgreSQL", key: "postgresql" },
  { name: "OpenAI", key: "openai" },
  { name: "Claude", key: "claude" },
  { name: "LangChain", key: "langchain" },
  { name: "n8n", key: "n8n" },
  { name: "WhatsApp API", key: "whatsapp" },
  { name: "Zoho CRM", key: "zoho" },
  { name: "Stripe", key: "stripe" },
  { name: "MercadoPago", key: "mercadopago" },
  { name: "Tailwind CSS", key: "tailwind" },
  { name: "GSAP", key: "gsap" },
  { name: "Node.js", key: "nodejs" },
  { name: "Python", key: "python" },
  { name: "FastAPI", key: "fastapi" },
  { name: "Sanity CMS", key: "sanity" },
  { name: "Vercel", key: "vercel" },
  { name: "Google Cloud", key: "googlecloud" },
  { name: "AWS", key: "aws" },
  { name: "Docker", key: "docker" },
]

export function TechMarquee() {
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        duration: 42,
        ease: "none",
        repeat: -1,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div
      aria-label="Tecnologías oficiales utilizadas por MaxitoDev"
      onMouseEnter={() => {
        if (tweenRef.current)
          gsap.to(tweenRef.current, { timeScale: 0.15, duration: 0.4 })
      }}
      onMouseLeave={() => {
        if (tweenRef.current)
          gsap.to(tweenRef.current, { timeScale: 1, duration: 0.4 })
      }}
      className="relative overflow-hidden border-y border-white/10 bg-carbon py-2.5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-carbon to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-carbon to-transparent sm:w-28"
      />

      <div
        ref={trackRef}
        className="flex w-max items-center gap-3 will-change-transform"
      >
        {[...MARQUEE_TECHS, ...MARQUEE_TECHS].map((tech, index) => (
          <div
            key={`${tech.key}-${index}`}
            className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/10 bg-carbon-card px-3.5 py-2 transition-colors hover:border-crimson/55"
          >
            <OfficialLogo iconKey={tech.key} className="h-4 w-4" />
            <span className="whitespace-nowrap text-xs font-semibold text-titanium sm:text-sm">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
