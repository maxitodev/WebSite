"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"
import { SITE_INFO } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { getCopy } from "@/lib/translations"
import {
  BrandArrowIcon,
  BrandCloseIcon,
  BrandGlobeIcon,
  BrandMenuIcon,
} from "@/components/brand-icons"

export function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const { lang, setLang } = useLanguage()
  const t = getCopy(lang).nav

  const navLinks = [
    { label: t.projects, href: "#proyectos", id: "proyectos" },
    { label: t.services, href: "#servicios", id: "servicios" },
    { label: t.process, href: "#proceso", id: "proceso" },
    { label: t.reviews, href: "#resenas", id: "resenas" },
    { label: t.stack, href: "#stack", id: "stack" },
  ]

  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>("")
  const [menuOpen, setMenuOpen] = useState(false)
  const mobileDrawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ids = ["proyectos", "servicios", "proceso", "resenas", "stack"]
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      if (!isHome) return
      const offset = window.scrollY + window.innerHeight * 0.35
      let current = ""
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= offset) {
          current = id
        }
      }
      const contactoEl = document.getElementById("contacto")
      if (contactoEl && contactoEl.offsetTop <= offset) {
        current = "contacto"
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [isHome])

  useEffect(() => {
    if (!mobileDrawerRef.current) return
    if (menuOpen) {
      document.body.style.overflow = "hidden"
      gsap.fromTo(
        mobileDrawerRef.current.querySelectorAll("[data-mobile-item]"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power3.out",
        }
      )
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  const resolveHref = (hashHref: string) => (isHome ? hashHref : `/${hashHref}`)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "border border-white/12 bg-void/85 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              : "border border-white/5 bg-void/45 backdrop-blur-md"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="group inline-flex h-9 items-center gap-2.5 focus-visible:rounded-lg"
            aria-label="MaxitoDev"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-crimson/50 bg-void shadow-[0_0_18px_rgba(225,29,46,0.22)]">
              <Image
                src="/icon.webp"
                alt="Logo de MaxitoDev"
                width={36}
                height={36}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </span>
            <span className="font-display text-lg font-bold leading-none tracking-tight text-white translate-y-[1px]">
              Maxito<span className="text-crimson-bright">Dev</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={lang === "en" ? "Main navigation" : "Navegación principal"}
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((item) => {
              const isActive = isHome && activeId === item.id
              return (
                <Link
                  key={item.id}
                  href={resolveHref(item.href)}
                  className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-crimson/15 text-crimson-bright"
                      : "text-titanium-muted hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/cv"
              className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                pathname === "/cv"
                  ? "bg-crimson/15 text-crimson-bright"
                  : "text-titanium-muted hover:bg-white/5 hover:text-white"
              }`}
            >
              {t.cv}
            </Link>
          </nav>

          {/* Actions: International ES/EN Switcher + CTA */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={lang === "en" ? "Language selector" : "Selector de idioma"}
              className="inline-flex h-9 items-center rounded-xl border border-white/12 bg-carbon-elevated p-0.5 text-xs font-bold"
            >
              <span className="hidden pl-2 pr-1 text-titanium-muted sm:inline-flex">
                <BrandGlobeIcon className="h-3.5 w-3.5" />
              </span>
              <button
                type="button"
                onClick={() => setLang("es")}
                aria-pressed={lang === "es"}
                className={`inline-flex h-full items-center justify-center rounded-[10px] px-2.5 leading-none transition-colors ${
                  lang === "es"
                    ? "bg-crimson text-white"
                    : "text-titanium-muted hover:text-white"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`inline-flex h-full items-center justify-center rounded-[10px] px-2.5 leading-none transition-colors ${
                  lang === "en"
                    ? "bg-crimson text-white"
                    : "text-titanium-muted hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href={resolveHref("#contacto")}
              className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-crimson px-4 text-sm font-semibold leading-none text-white shadow-[0_0_24px_rgba(225,29,46,0.35)] transition-all duration-200 hover:bg-crimson-hover sm:inline-flex"
            >
              {t.cta}
              <BrandArrowIcon className="h-4 w-4 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-carbon text-white transition-colors hover:border-crimson/60 md:hidden"
            >
              {menuOpen ? (
                <BrandCloseIcon className="h-5 w-5" />
              ) : (
                <BrandMenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          ref={mobileDrawerRef}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-void px-6 pb-10 pt-24 text-white md:hidden"
        >
          <nav className="flex flex-col gap-2" aria-label="Menú móvil">
            {navLinks.map((item) => (
              <Link
                key={item.id}
                data-mobile-item
                href={resolveHref(item.href)}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-3 font-display text-3xl font-semibold tracking-tight text-white/90 transition-colors hover:text-crimson-bright"
              >
                {item.label}
              </Link>
            ))}
            <Link
              data-mobile-item
              href="/skills"
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/10 py-3 font-display text-3xl font-semibold tracking-tight text-white/90 transition-colors hover:text-crimson-bright"
            >
              {t.detailedStack}
            </Link>
            <Link
              data-mobile-item
              href="/cv"
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/10 py-3 font-display text-3xl font-semibold tracking-tight text-white/90 transition-colors hover:text-crimson-bright"
            >
              {t.cv}
            </Link>
          </nav>

          <div data-mobile-item className="space-y-4">
            <a
              href={SITE_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-crimson px-6 py-4 text-base font-semibold text-white"
            >
              {t.whatsappMobile}
              <BrandArrowIcon className="h-4 w-4" />
            </a>
            <p className="text-center text-xs text-titanium-muted">
              {SITE_INFO.email} · {t.remoteFooter}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
