"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { SITE_INFO } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { getCopy } from "@/lib/translations"
import { OfficialLogo } from "@/components/tech-icons"
import {
  BrandCodeBrackets,
  BrandMailIcon,
  BrandWebSaasIcon,
} from "@/components/brand-icons"

interface DockItem {
  id: string
  label: string
  href: string
  external?: boolean
  renderIcon: () => React.ReactNode
}

/**
 * FloatingDock (estilo React Bits Dock) — barra flotante inferior con magnificación elástica al puntero.
 */
export function FloatingDock() {
  const { lang } = useLanguage()
  const t = getCopy(lang).dock
  const [visible, setVisible] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  const dockItems: DockItem[] = [
    {
      id: "home",
      label: t.home,
      href: "/#inicio",
      renderIcon: () => (
        <Image
          src="/brand/md-logo-crimson.webp"
          alt="MaxitoDev"
          width={26}
          height={14}
          unoptimized
          className="h-[14px] w-auto object-contain"
        />
      ),
    },
    {
      id: "projects",
      label: t.projects,
      href: "/#proyectos",
      renderIcon: () => <BrandWebSaasIcon className="h-4 w-4 text-white" />,
    },
    {
      id: "stack",
      label: t.stack,
      href: "/#stack",
      renderIcon: () => <BrandCodeBrackets className="h-4 w-4 text-white" />,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: SITE_INFO.links.whatsapp,
      external: true,
      renderIcon: () => <OfficialLogo iconKey="whatsapp" className="h-4 w-4" />,
    },
    {
      id: "fiverr",
      label: "Fiverr 5.0★",
      href: SITE_INFO.links.fiverr,
      external: true,
      renderIcon: () => <OfficialLogo iconKey="fiverr" className="h-4 w-4" />,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: SITE_INFO.links.linkedin,
      external: true,
      renderIcon: () => <OfficialLogo iconKey="linkedin" className="h-4 w-4" />,
    },
    {
      id: "github",
      label: "GitHub",
      href: SITE_INFO.links.github,
      external: true,
      renderIcon: () => <OfficialLogo iconKey="github" className="h-4 w-4" />,
    },
    {
      id: "quote",
      label: t.quote,
      href: "/#contacto",
      renderIcon: () => <BrandMailIcon className="h-4 w-4 text-white" />,
    },
  ]

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      aria-label={lang === "en" ? "Floating quick links" : "Accesos rápidos flotantes"}
      onMouseLeave={() => setHoveredIdx(null)}
      className={`fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-end gap-1.5 rounded-2xl border border-white/15 bg-void/85 px-3 py-2 shadow-[0_18px_50px_rgba(0,0,0,0.75),0_0_24px_rgba(225,29,46,0.18)] backdrop-blur-xl transition-all duration-300 md:flex ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-10 opacity-0"
      }`}
    >
      {dockItems.map((item, idx) => {
        const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx)
        const scale =
          dist === 0 ? 1.32 : dist === 1 ? 1.14 : dist === 2 ? 1.05 : 1
        const lift = dist === 0 ? -8 : dist === 1 ? -3 : 0

        const inner = (
          <span
            onMouseEnter={() => setHoveredIdx(idx)}
            style={{
              transform: `translateY(${lift}px) scale(${scale})`,
            }}
            className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-carbon-card transition-all duration-200 ease-out hover:border-crimson/70 hover:bg-carbon-elevated"
          >
            {item.renderIcon()}
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-void px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
              {item.label}
            </span>
          </span>
        )

        if (item.external) {
          return (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
            >
              {inner}
            </a>
          )
        }

        return (
          <Link key={item.id} href={item.href} aria-label={item.label}>
            {inner}
          </Link>
        )
      })}
    </nav>
  )
}
