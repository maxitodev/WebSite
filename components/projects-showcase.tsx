"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { PROJECTS, type ProjectCategory } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { EN_PROJECTS, getCopy } from "@/lib/translations"
import {
  BrandArrowIcon,
  BrandCheckIcon,
  BrandChevronLeftIcon,
  BrandChevronRightIcon,
  BrandCloseIcon,
  BrandScrollHintIcon,
} from "@/components/brand-icons"
import { SpotlightCard, TiltedCard } from "@/components/interactive-primitives"
import { OfficialLogo, TechPill } from "@/components/tech-icons"
import { BlurText } from "@/components/reactbits/text-effects"
import { Magnet } from "@/components/reactbits/magnet"
import { ElectricBorder } from "@/components/reactbits/electric-border"
import { GlareHover } from "@/components/reactbits/glare-hover"
import { GradientText } from "@/components/reactbits/gradient-text"
import { AuroraBackdrop } from "@/components/reactbits/aurora-canvas"

const FILTERS: Array<"Todos" | ProjectCategory> = [
  "Todos",
  "Plataforma Web",
  "App Móvil",
  "Sitio Corporativo",
  "IA & Productos",
]

export function ProjectsShowcase() {
  const { lang } = useLanguage()
  const t = getCopy(lang).projects

  const [activeFilter, setActiveFilter] = useState<"Todos" | ProjectCategory>(
    "Todos"
  )
  const [activeIndex, setActiveIndex] = useState(0)
  const [modalDevice, setModalDevice] = useState<"desktop" | "mobile" | null>(
    null
  )

  const stageCardRef = useRef<HTMLDivElement>(null)
  const modalScrollRef = useRef<HTMLDivElement>(null)
  const dragStartX = useRef<number | null>(null)

  const filteredProjects =
    activeFilter === "Todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter)

  const total = filteredProjects.length
  const safeIndex = Math.min(activeIndex, Math.max(0, total - 1))
  const project = filteredProjects[safeIndex] ?? PROJECTS[0]
  const prevProject =
    total > 1 ? filteredProjects[(safeIndex - 1 + total) % total] : null
  const nextProject =
    total > 1 ? filteredProjects[(safeIndex + 1) % total] : null
  const enProj = lang === "en" ? EN_PROJECTS[project.slug] : null

  const goPrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? total - 1 : prev - 1))
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev >= total - 1 ? 0 : prev + 1))
  }

  useEffect(() => {
    if (!stageCardRef.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageCardRef.current,
        { opacity: 0.45, scale: 0.96, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.48, ease: "power3.out" }
      )
    })
    return () => ctx.revert()
  }, [project.slug])

  useEffect(() => {
    if (!modalDevice) return
    document.body.style.overflow = "hidden"
    if (modalScrollRef.current) modalScrollRef.current.scrollTop = 0

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalDevice(null)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [modalDevice, project.slug])

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX
  }

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || total <= 1) return
    const dx = e.clientX - dragStartX.current
    dragStartX.current = null
    if (dx <= -55) goNext()
    else if (dx >= 55) goPrev()
  }

  return (
    <section
      id="proyectos"
      className="relative scroll-mt-20 overflow-hidden bg-void py-8 sm:py-11"
    >
      {/* Subtle React Bits Aurora ambiance */}
      <AuroraBackdrop intensity={0.14} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Tight Editorial Header + Single-Row Category Filter */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <BlurText
              key={`proj-h-${lang}`}
              text={t.heading}
              className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl"
            />
            <p className="mt-2.5 text-sm leading-relaxed text-titanium-muted sm:text-base">
              {t.subtitleBefore}{" "}
              <strong className="font-semibold text-white">
                {t.subtitleStrong}
              </strong>{" "}
              {t.subtitleAfter}
            </p>
          </div>

          <div className="shrink-0">
            <div
              role="tablist"
              aria-label={
                lang === "en" ? "Filter projects" : "Filtrar proyectos"
              }
              className="flex flex-wrap gap-1.5 lg:flex-nowrap"
            >
              {FILTERS.map((filter) => {
                const selected = activeFilter === filter
                const label =
                  filter === "Todos" ? t.allFilter : t.categoryLabels[filter]
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveFilter(filter)
                      setActiveIndex(0)
                    }}
                    className={`whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold leading-none transition-all ${
                      selected
                        ? "bg-crimson text-white shadow-[0_0_20px_rgba(225,29,46,0.35)]"
                        : "border border-white/10 bg-carbon-elevated text-titanium-muted hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* 3D Perspective Coverflow Stage (Swipeable / Clickable Side Cards + Clean Dual-Device Hero) */}
        <div
          onPointerDown={handleStagePointerDown}
          onPointerUp={handleStagePointerUp}
          className="relative mt-6 select-none"
          style={{ perspective: "1400px" }}
        >
          <div className="relative flex items-center justify-center lg:gap-0">
            {/* Left Side Neighbor Card (Desktop) */}
            {prevProject && (
              <button
                type="button"
                onClick={goPrev}
                aria-label={`${lang === "en" ? "Previous" : "Anterior"}: ${prevProject.name}`}
                style={{
                  transform: "rotateY(22deg) scale(0.88)",
                }}
                className="group relative z-10 -mr-5 hidden w-[25%] shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-carbon-elevated opacity-65 shadow-2xl transition-all duration-300 hover:z-30 hover:border-crimson/60 hover:opacity-95 lg:block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-void">
                  <Image
                    src={prevProject.heroImage}
                    alt={prevProject.name}
                    fill
                    unoptimized
                    sizes="22vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-left">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-white">
                        {prevProject.name}
                      </p>
                      <p className="truncate text-[11px] text-titanium-muted">
                        {prevProject.domain}
                      </p>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-void/80 text-white group-hover:border-crimson group-hover:bg-crimson">
                      <BrandChevronLeftIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            )}

            {/* Center Active Showcase Card with ElectricBorder + TiltedCard + GlareHover */}
            <div
              ref={stageCardRef}
              className="relative z-20 w-full max-w-4xl lg:w-[62%]"
            >
              <TiltedCard maxTilt={3.5} className="rounded-3xl">
                <ElectricBorder radiusClass="rounded-3xl" speed="7s">
                  {/* Browser Chrome */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-carbon px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-void/85 px-3 py-1 text-xs font-medium text-titanium transition-colors hover:border-crimson/60 hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      https://{project.domain}
                    </a>

                    <button
                      type="button"
                      onClick={() => setModalDevice("desktop")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-crimson/40 bg-crimson/15 px-2.5 py-1 text-[11px] font-semibold text-crimson-bright transition-colors hover:bg-crimson hover:text-white"
                    >
                      <BrandScrollHintIcon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{t.fullPreviewBtn}</span>
                    </button>
                  </div>

                  {/* Clean Single-Shot Desktop Viewport + Overlapping Floating 3D Phone */}
                  <div className="relative bg-void">
                    <GlareHover className="relative aspect-[16/10] w-full">
                      <Image
                        key={`${project.slug}-stage`}
                        src={project.heroImage}
                        alt={`${project.name} (${project.domain})`}
                        fill
                        unoptimized
                        priority
                        sizes="(max-width: 1024px) 95vw, 62vw"
                        className="object-cover object-top"
                      />
                    </GlareHover>

                    {/* Floating Interactive Mobile Preview (click to inspect full mobile view) */}
                    <button
                      type="button"
                      onClick={() => setModalDevice("mobile")}
                      aria-label={`${project.name} ${t.modalMobileTab}`}
                      className="group/phone absolute bottom-3 right-3 z-30 hidden w-[132px] overflow-hidden rounded-[1.35rem] border-[4px] border-[#1E2230] bg-void shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_24px_rgba(225,29,46,0.22)] transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-crimson/70 sm:block md:w-[152px]"
                    >
                      <div className="flex items-center justify-between border-b border-white/10 bg-carbon px-2.5 py-1">
                        <span className="text-[9px] font-semibold text-titanium-muted">
                          {t.mobileLabel}
                        </span>
                        <span className="h-1 w-7 rounded-full bg-white/20" />
                        <span className="text-[9px] font-bold text-crimson-bright">
                          ⤢
                        </span>
                      </div>
                      <div className="relative aspect-[9/16] w-full overflow-hidden bg-void">
                        <Image
                          key={`${project.slug}-phone`}
                          src={project.mobileImage}
                          alt={`${project.name} mobile`}
                          fill
                          unoptimized
                          sizes="160px"
                          className="object-cover object-top transition-transform duration-500 group-hover/phone:scale-105"
                        />
                      </div>
                    </button>
                  </div>
                </ElectricBorder>
              </TiltedCard>
            </div>

            {/* Right Side Neighbor Card (Desktop) */}
            {nextProject && (
              <button
                type="button"
                onClick={goNext}
                aria-label={`${lang === "en" ? "Next" : "Siguiente"}: ${nextProject.name}`}
                style={{
                  transform: "rotateY(-22deg) scale(0.88)",
                }}
                className="group relative z-10 -ml-5 hidden w-[25%] shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-carbon-elevated opacity-65 shadow-2xl transition-all duration-300 hover:z-30 hover:border-crimson/60 hover:opacity-95 lg:block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-void">
                  <Image
                    src={nextProject.heroImage}
                    alt={nextProject.name}
                    fill
                    unoptimized
                    sizes="22vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-left">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-white">
                        {nextProject.name}
                      </p>
                      <p className="truncate text-[11px] text-titanium-muted">
                        {nextProject.domain}
                      </p>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-void/80 text-white group-hover:border-crimson group-hover:bg-crimson">
                      <BrandChevronRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Visual Filmstrip Carousel Strip (All 7 Shipped Projects incl. SalZOOM 360) */}
        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label={lang === "en" ? "Previous project" : "Proyecto anterior"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-carbon-elevated text-white transition-colors hover:border-crimson hover:bg-crimson/15"
          >
            <BrandChevronLeftIcon className="h-4 w-4" />
          </button>

          <div className="flex flex-1 gap-2 overflow-x-auto pb-0.5 lg:overflow-visible">
            {filteredProjects.map((item, idx) => {
              const isSelected = item.slug === project.slug
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group relative flex min-w-[145px] flex-1 items-center gap-2 overflow-hidden rounded-xl border px-2 py-1.5 text-left transition-all duration-200 lg:min-w-0 ${
                    isSelected
                      ? "border-crimson bg-carbon-card shadow-[0_0_22px_rgba(225,29,46,0.22)]"
                      : "border-white/10 bg-carbon-elevated/70 opacity-75 hover:border-white/25 hover:opacity-100"
                  }`}
                >
                  <div className="relative h-9 w-12 shrink-0 overflow-hidden rounded-lg bg-void">
                    <Image
                      src={item.heroImage}
                      alt={item.name}
                      fill
                      unoptimized
                      sizes="56px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`truncate font-display text-xs font-bold ${
                        isSelected ? "text-white" : "text-titanium"
                      }`}
                    >
                      {item.name}
                    </p>
                    <p className="truncate text-[10px] text-titanium-muted">
                      {item.domain}
                    </p>
                  </div>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-crimson"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label={lang === "en" ? "Next project" : "Siguiente proyecto"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-carbon-elevated text-white transition-colors hover:border-crimson hover:bg-crimson/15"
          >
            <BrandChevronRightIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Active Project Technical Spotlight Card */}
        <SpotlightCard className="mt-4 rounded-2xl border border-white/10 bg-carbon-elevated p-5 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-md bg-crimson/15 px-2.5 py-1 text-crimson-bright">
                  {t.categoryLabels[project.category]}
                </span>
                <span className="rounded-md border border-white/10 bg-void/60 px-2.5 py-1 text-titanium-muted">
                  {enProj ? enProj.country : project.country} · {project.year}
                </span>
                <span className="rounded-md border border-white/10 bg-void/60 px-2.5 py-1 font-display">
                  <GradientText>
                    0{safeIndex + 1} / 0{total}
                  </GradientText>
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {project.name} —{" "}
                <span className="font-medium text-titanium-muted">
                  {enProj ? enProj.tagline : project.tagline}
                </span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-titanium-muted sm:text-base">
                {enProj ? enProj.summary : project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <TechPill key={tech} name={tech} />
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <ul className="space-y-2 text-sm text-titanium-muted">
                {(enProj ? enProj.highlights : project.highlights)
                  .slice(0, 3)
                  .map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <BrandCheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Magnet strength={0.18}>
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-crimson px-4 text-xs font-semibold leading-none text-white transition-colors hover:bg-crimson-hover sm:text-sm"
                  >
                    {t.caseStudyCta}
                    <BrandArrowIcon className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </Magnet>

                <button
                  type="button"
                  onClick={() => setModalDevice("desktop")}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-crimson/40 bg-crimson/10 px-4 text-xs font-semibold leading-none text-crimson-bright transition-colors hover:bg-crimson hover:text-white sm:text-sm"
                >
                  <BrandScrollHintIcon className="h-3.5 w-3.5 shrink-0" />
                  {t.fullPreviewBtn}
                </button>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-semibold leading-none text-white transition-colors hover:border-crimson/60 hover:bg-crimson/10 sm:text-sm"
                >
                  {t.openSiteCta} {project.domain}
                  <BrandArrowIcon className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Compact GitHub Code Strip */}
        <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-carbon px-5 py-3 sm:flex-row sm:items-center sm:px-6">
          <p className="text-sm text-titanium-muted">
            <strong className="font-semibold text-white">
              {t.githubStripPrefix}
            </strong>{" "}
            {t.githubStripText}
          </p>
          <a
            href="https://github.com/maxitodev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-carbon-card px-3.5 py-2 text-xs font-semibold leading-none text-white transition-colors hover:border-crimson hover:bg-crimson"
          >
            <OfficialLogo iconKey="github" className="h-3.5 w-3.5" />
            GitHub
            <BrandArrowIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* On-Demand Full-Page Interactive Preview Modal (Desktop & Mobile Full-Scroll without hijacking page scroll) */}
      {modalDevice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} — ${t.fullPreviewBtn}`}
          onClick={() => setModalDevice(null)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-carbon shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-void/90 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <p className="font-display text-base font-bold text-white sm:text-lg">
                  {project.name}
                </p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-carbon px-2.5 py-1 text-xs text-titanium-muted hover:border-crimson/60 hover:text-white sm:inline-flex"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  https://{project.domain}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-xl border border-white/12 bg-carbon-elevated p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setModalDevice("desktop")
                      if (modalScrollRef.current)
                        modalScrollRef.current.scrollTop = 0
                    }}
                    className={`rounded-lg px-3 py-1.5 transition-colors ${
                      modalDevice === "desktop"
                        ? "bg-crimson text-white"
                        : "text-titanium-muted hover:text-white"
                    }`}
                  >
                    {t.modalDesktopTab}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModalDevice("mobile")
                      if (modalScrollRef.current)
                        modalScrollRef.current.scrollTop = 0
                    }}
                    className={`rounded-lg px-3 py-1.5 transition-colors ${
                      modalDevice === "mobile"
                        ? "bg-crimson text-white"
                        : "text-titanium-muted hover:text-white"
                    }`}
                  >
                    {t.modalMobileTab}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setModalDevice(null)}
                  aria-label="Cerrar"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-carbon-elevated text-white transition-colors hover:border-crimson hover:bg-crimson"
                >
                  <BrandCloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Full Capture Area */}
            <div
              ref={modalScrollRef}
              data-lenis-prevent
              tabIndex={0}
              className="project-scroll flex-1 overflow-y-auto overflow-x-hidden bg-void p-3 sm:p-5"
            >
              {modalDevice === "desktop" ? (
                <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-void shadow-2xl">
                  <Image
                    src={project.fullImage}
                    alt={`${project.name} full desktop`}
                    width={project.fullWidth}
                    height={project.fullHeight}
                    unoptimized
                    priority
                    className="block h-auto w-full"
                  />
                </div>
              ) : (
                <div className="mx-auto max-w-[340px] overflow-hidden rounded-[2rem] border-[6px] border-[#232633] bg-void shadow-2xl">
                  <Image
                    src={project.mobileImage}
                    alt={`${project.name} full mobile`}
                    width={project.mobileWidth}
                    height={project.mobileHeight}
                    unoptimized
                    priority
                    className="block h-auto w-full"
                  />
                </div>
              )}
            </div>

            <div className="border-t border-white/10 bg-void/90 px-4 py-2 text-center text-xs text-titanium-muted">
              {t.modalHint}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
