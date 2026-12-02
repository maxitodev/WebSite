"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { PROJECTS, SITE_INFO } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { getCopy } from "@/lib/translations"
import { CrimsonBeamsCanvas } from "@/components/crimson-beams-canvas"
import { DecryptedText, TiltedCard } from "@/components/interactive-primitives"
import { Magnet, StarBorder } from "@/components/reactbits/magnet"
import { CountUp, ShinyText } from "@/components/reactbits/text-effects"
import {
  MagicBentoCard,
  MagicBentoGrid,
} from "@/components/reactbits/magic-bento"
import {
  OfficialLogo,
  TechBadgeIcon,
  type TechIconKey,
} from "@/components/tech-icons"
import {
  BrandArrowIcon,
  BrandAwardIcon,
  BrandCodeBrackets,
  BrandGlobeIcon,
  BrandOwnershipIcon,
  BrandStarIcon,
} from "@/components/brand-icons"

const HERO_TECHS: TechIconKey[] = [
  "nextjs",
  "react",
  "typescript",
  "expo",
  "supabase",
  "openai",
  "n8n",
]

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { lang } = useLanguage()
  const t = getCopy(lang).hero

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } })

        tl.from("[data-hero-meta]", {
          y: 14,
          opacity: 0,
          duration: 0.65,
        })
          .from(
            "[data-hero-line]",
            {
              yPercent: 112,
              duration: 0.9,
              stagger: 0.09,
            },
            "-=0.4"
          )
          .from(
            "[data-hero-copy]",
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
              stagger: 0.08,
            },
            "-=0.5"
          )
          .from(
            "[data-hero-portrait]",
            {
              scale: 1.04,
              opacity: 0,
              duration: 0.95,
              ease: "power3.out",
            },
            "-=0.8"
          )
          .from(
            "[data-hero-stat]",
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
              stagger: 0.06,
            },
            "-=0.5"
          )
      }, section)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative overflow-hidden bg-void pt-24 pb-8 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-10"
    >
      {/* Subtle darkened code backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-luminosity"
      >
        <Image
          src="/images/photo-2.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center blur-[2px]"
        />
      </div>

      {/* Animated Crimson Beams + Reactive Tech Grid Canvas */}
      <CrimsonBeamsCanvas />

      {/* Official MaxitoDev MD </> Watermark in Hero Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 hidden h-[520px] w-[560px] -translate-y-1/2 opacity-[0.07] lg:block"
      >
        <Image
          src="/brand/md-watermark.webp"
          alt=""
          fill
          sizes="560px"
          className="object-contain"
        />
      </div>

      {/* Dark radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/65 via-void/30 to-void"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div
              data-hero-meta
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-carbon-elevated/90 px-4 py-1.5 text-xs font-medium text-titanium backdrop-blur-md sm:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson-bright" />
              </span>
              <DecryptedText key={lang} text={t.status} />
            </div>

            <h1 className="font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  {t.line1}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  {t.line2}
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block text-crimson-bright">
                  {t.line3}
                </span>
              </span>
            </h1>

            <p
              data-hero-copy
              className="mt-5 max-w-2xl text-base leading-relaxed text-titanium-muted sm:text-lg"
            >
              {t.introPrefix}{" "}
              <strong className="font-semibold text-white">
                {SITE_INFO.fullName}
              </strong>{" "}
              {t.introBody}
            </p>

            {/* CTAs with React Bits StarBorder + Magnet */}
            <div
              data-hero-copy
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Magnet strength={0.22}>
                <StarBorder>
                  <Link
                    href="#contacto"
                    className="inline-flex h-[46px] items-center gap-2 rounded-[calc(1rem-2px)] bg-crimson px-6 text-sm font-semibold leading-none text-white transition-all duration-200 hover:bg-crimson-hover sm:text-base"
                  >
                    {t.ctaPrimary}
                    <BrandArrowIcon className="h-4 w-4 shrink-0" />
                  </Link>
                </StarBorder>
              </Magnet>
              <Magnet strength={0.2}>
                <Link
                  href="#proyectos"
                  className="inline-flex h-[50px] items-center gap-2 rounded-2xl border border-white/15 bg-carbon-elevated/90 px-6 text-sm font-semibold leading-none text-white transition-colors duration-200 hover:border-crimson/60 hover:bg-carbon-card sm:text-base"
                >
                  {t.ctaSecondary}
                  <BrandArrowIcon className="h-4 w-4 shrink-0 rotate-90 text-crimson-bright" />
                </Link>
              </Magnet>
            </div>

            {/* Shipped Thumbnails + Verified Proof */}
            <div
              data-hero-copy
              className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5"
            >
              <Link
                href="#proyectos"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-carbon-elevated/85 px-3 py-2 transition-colors hover:border-crimson/50"
              >
                <div className="flex -space-x-2">
                  {PROJECTS.slice(0, 4).map((p) => (
                    <span
                      key={p.slug}
                      className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-carbon bg-carbon"
                    >
                      <Image
                        src={p.heroImage}
                        alt={p.name}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </span>
                  ))}
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-white group-hover:text-crimson-bright">
                    {t.shippedTitle}
                  </p>
                  <p className="text-titanium-muted">{t.shippedSub}</p>
                </div>
              </Link>

              <a
                href={SITE_INFO.links.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-crimson-bright"
              >
                <OfficialLogo iconKey="fiverr" className="h-4 w-4" />
                {t.fiverrBadge}
              </a>

              <a
                href="#resenas"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-titanium-muted transition-colors hover:text-white"
              >
                <BrandAwardIcon className="h-4 w-4 text-crimson-bright" />
                {t.awardBadge}
              </a>
            </div>
          </div>

          {/* Right 3D Tilted Portrait Stage */}
          <div className="lg:col-span-5">
            <div
              data-hero-portrait
              className="mx-auto max-w-md lg:max-w-none"
            >
              <TiltedCard maxTilt={5} className="rounded-[1.75rem]">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-carbon-elevated shadow-[0_24px_70px_rgba(0,0,0,0.65),0_0_45px_rgba(225,29,46,0.16)]">
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full bg-gradient-to-r from-transparent via-crimson to-transparent"
                  />

                  <div className="relative aspect-[4/4.1] w-full overflow-hidden bg-crimson">
                    <Image
                      src="/brand/max-profile-red.webp"
                      alt="Max Uriel Sánchez Díaz — Full-Stack & AI Developer (MaxitoDev)"
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 42vw"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-carbon-elevated via-carbon-elevated/45 to-transparent"
                    />
                  </div>

                  <div className="relative border-t border-white/10 bg-carbon-elevated px-5 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-display text-base font-bold text-white">
                          Max Sánchez ·{" "}
                          <span className="text-crimson-bright">MaxitoDev</span>
                        </p>
                        <p className="text-xs">
                          <ShinyText text={t.studioSubtitle} />
                        </p>
                      </div>
                      <a
                        href={SITE_INFO.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-crimson hover:bg-crimson/15"
                      >
                        <OfficialLogo iconKey="linkedin" className="h-3.5 w-3.5" />
                        LinkedIn
                      </a>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                      {HERO_TECHS.map((key) => (
                        <TechBadgeIcon key={key} iconKey={key} size="sm" />
                      ))}
                    </div>
                  </div>
                </div>
              </TiltedCard>
            </div>
          </div>
        </div>

        {/* Tight MagicBento Metrics Strip with CountUp */}
        <MagicBentoGrid className="mt-7 grid grid-cols-2 gap-3 lg:mt-8 lg:grid-cols-4 lg:gap-4">
          {[
            {
              renderValue: () => <CountUp to={5} decimals={1} suffix="★" />,
              label: t.stats[0].label,
              Icon: BrandStarIcon,
            },
            {
              renderValue: () => (
                <CountUp to={4} suffix={t.stats[1].suffix} />
              ),
              label: t.stats[1].label,
              Icon: BrandGlobeIcon,
            },
            {
              renderValue: () => (
                <CountUp to={1260} separator="," suffix="+" />
              ),
              label: t.stats[2].label,
              Icon: BrandCodeBrackets,
            },
            {
              renderValue: () => <CountUp to={100} suffix="%" />,
              label: t.stats[3].label,
              Icon: BrandOwnershipIcon,
            },
          ].map(({ renderValue, label, Icon }) => (
            <MagicBentoCard key={label} className="h-full">
              <div data-hero-stat className="flex h-full items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-crimson/30 bg-crimson/10 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {renderValue()}
                  </p>
                  <p className="truncate text-xs text-titanium-muted">
                    {label}
                  </p>
                </div>
              </div>
            </MagicBentoCard>
          ))}
        </MagicBentoGrid>
      </div>
    </section>
  )
}
