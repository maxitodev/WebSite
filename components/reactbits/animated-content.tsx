"use client"

import { ReactNode, useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * AnimatedContent (inspirado en React Bits AnimatedContent) — entrada suave sincronizada
 * con ScrollTrigger (GSAP) respetando prefers-reduced-motion.
 */
export function AnimatedContent({
  children,
  distance = 26,
  direction = "vertical",
  delay = 0,
  duration = 0.65,
  scale = 0.98,
  className = "",
}: {
  children: ReactNode
  distance?: number
  direction?: "vertical" | "horizontal"
  delay?: number
  duration?: number
  scale?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          x: direction === "horizontal" ? distance : 0,
          y: direction === "vertical" ? distance : 0,
          scale,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [delay, direction, distance, duration, scale])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
