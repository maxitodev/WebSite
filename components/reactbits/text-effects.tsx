"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * BlurText (estilo React Bits) — revela palabra por palabra desde desenfoque a foco nítido al entrar en pantalla.
 */
export function BlurText({
  text,
  as: Tag = "h2",
  className = "",
}: {
  text: string
  as?: "h1" | "h2" | "h3" | "p"
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const words = text.split(" ")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-blur-word]"),
        { opacity: 0, y: 14, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.045,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [text])

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-blur-word
          className="mr-[0.26em] inline-block will-change-transform"
        >
          {word}
        </span>
      ))}
    </Tag>
  )
}

/**
 * ShinyText (estilo React Bits) — barrido de brillo metálico suave sobre etiquetas destacadas.
 */
export function ShinyText({
  text,
  className = "",
}: {
  text: string
  className?: string
}) {
  return (
    <span
      className={`inline-block bg-[linear-gradient(115deg,#a1a7b8_35%,#ffffff_50%,#ff4b5c_58%,#a1a7b8_72%)] bg-[length:240%_100%] bg-clip-text text-transparent animate-[shine_3.8s_linear_infinite] ${className}`}
    >
      {text}
    </span>
  )
}

/**
 * CountUp (estilo React Bits) — conteo animado fluido de métricas reales al entrar en pantalla.
 */
export function CountUp({
  to,
  decimals = 0,
  suffix = "",
  separator = "",
}: {
  to: number
  decimals?: number
  suffix?: string
  separator?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState<string>(() => {
    const fixed = to.toFixed(decimals)
    return separator
      ? fixed.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
      : fixed
  })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const obj = { n: 0 }
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: to,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
        onUpdate: () => {
          const fixed = obj.n.toFixed(decimals)
          setVal(
            separator
              ? fixed.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
              : fixed
          )
        },
      })
    }, el)

    return () => ctx.revert()
  }, [to, decimals, separator])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}
