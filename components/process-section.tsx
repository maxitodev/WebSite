"use client"

import { useState } from "react"
import Image from "next/image"
import { PROCESS_STEPS, SITE_INFO } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { EN_PROCESS, getCopy } from "@/lib/translations"
import { TiltedCard } from "@/components/interactive-primitives"
import { BlurText } from "@/components/reactbits/text-effects"
import {
  MagicBentoCard,
  MagicBentoGrid,
} from "@/components/reactbits/magic-bento"
import { ElectricBorder } from "@/components/reactbits/electric-border"
import { GlareHover } from "@/components/reactbits/glare-hover"
import { GradientText } from "@/components/reactbits/gradient-text"
import { AnimatedContent } from "@/components/reactbits/animated-content"
import { Magnet } from "@/components/reactbits/magnet"
import {
  BrandArrowIcon,
  BrandLiveStageIcon,
  BrandOwnershipIcon,
  BrandPulseFlowIcon,
  BrandQuoteDocIcon,
  BrandRescueIcon,
} from "@/components/brand-icons"

const STEP_ICONS = {
  file: BrandQuoteDocIcon,
  globe: BrandLiveStageIcon,
  message: BrandPulseFlowIcon,
  rocket: BrandOwnershipIcon,
} as const

const STEP_ARTIFACTS = {
  es: [
    "Cotización escrita",
    "Link staging Vercel",
    "Resumen por hito",
    "Repo + dominio tuyo",
  ],
  en: [
    "Written fixed quote",
    "Live Vercel staging",
    "Milestone summary",
    "100% repo handover",
  ],
} as const

export function ProcessSection() {
  const { lang } = useLanguage()
  const t = getCopy(lang).process
  const [activeStep, setActiveStep] = useState(0)

  const progressPct = ((activeStep + 1) / PROCESS_STEPS.length) * 100

  return (
    <section
      id="proceso"
      className="relative scroll-mt-20 border-t border-white/10 bg-void py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <BlurText
              key={`proc-h-${lang}`}
              text={t.heading}
              className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-titanium-muted sm:text-base">
              {t.subtitle}
            </p>
          </div>

          {/* Interactive Stepper Counter Pill */}
          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/12 bg-carbon-elevated px-3.5 py-2 text-xs font-semibold lg:self-auto">
            <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_10px_#E11D2E]" />
            <span className="text-titanium-muted">
              {lang === "en" ? "Phase" : "Etapa"}
            </span>
            <GradientText className="font-display text-sm font-bold">
              0{activeStep + 1} / 04
            </GradientText>
            <span className="text-white">
              · {STEP_ARTIFACTS[lang][activeStep]}
            </span>
          </div>
        </div>

        {/* Interactive React Bits Stepper Progress Bar */}
        <div className="relative mt-6 hidden h-[3px] w-full overflow-hidden rounded-full bg-white/10 lg:block">
          <div
            style={{ width: `${progressPct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-crimson via-crimson-bright to-white shadow-[0_0_18px_rgba(225,29,46,0.85)] transition-all duration-500 ease-out"
          />
        </div>

        {/* Interactive 4-Step MagicBento + Stepper Cards */}
        <MagicBentoGrid className="mt-4 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[item.icon]
            const enStep = lang === "en" ? EN_PROCESS[idx] : null
            const isSelected = idx === activeStep
            const isReached = idx <= activeStep

            return (
              <div
                key={item.step}
                onMouseEnter={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                className="h-full cursor-pointer"
              >
                <MagicBentoCard
                  className={`h-full transition-all duration-300 ${
                    isSelected
                      ? "ring-1 ring-crimson/70 shadow-[0_14px_40px_rgba(225,29,46,0.16)]"
                      : ""
                  }`}
                >
                  <div className="flex h-full flex-col justify-between p-1">
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-300 ${
                            isReached
                              ? "border-crimson/60 bg-crimson/20 text-white"
                              : "border-white/12 bg-void/70 text-titanium-muted"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span
                          className={`font-display text-sm font-bold transition-colors ${
                            isSelected
                              ? "text-crimson-bright"
                              : "text-titanium-subtle"
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-white">
                        {enStep ? enStep.title : item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-titanium-muted">
                        {enStep ? enStep.description : item.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-3">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold transition-colors ${
                          isSelected
                            ? "text-crimson-bright"
                            : "text-titanium-subtle"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected ? "bg-crimson-bright" : "bg-white/25"
                          }`}
                        />
                        {STEP_ARTIFACTS[lang][idx]}
                      </span>
                    </div>
                  </div>
                </MagicBentoCard>
              </div>
            )
          })}
        </MagicBentoGrid>

        {/* Rescue & Launch Banner wrapped in React Bits ElectricBorder + GlareHover */}
        <AnimatedContent delay={0.08} className="mt-6">
          <ElectricBorder radiusClass="rounded-3xl" speed="8s">
            <div className="grid items-center gap-6 bg-carbon-elevated p-5 sm:p-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-lg border border-crimson/35 bg-crimson/10 px-3 py-1 text-xs font-semibold text-crimson-bright">
                  <BrandRescueIcon className="h-4 w-4 text-white" />
                  {t.rescueBadge}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {t.rescueTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-titanium-muted sm:text-base">
                  {t.rescueDesc}
                </p>
                <div className="mt-5">
                  <Magnet strength={0.18}>
                    <a
                      href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                        t.rescueWa
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
                    >
                      {t.rescueCta}
                      <BrandArrowIcon className="h-4 w-4" />
                    </a>
                  </Magnet>
                </div>
              </div>

              <div className="lg:col-span-6">
                <TiltedCard maxTilt={5} className="rounded-2xl">
                  <GlareHover className="relative aspect-[16/9.4] w-full rounded-2xl border border-white/15 bg-void shadow-2xl">
                    <Image
                      src="/services-v2/broken-to-live.webp"
                      alt="From broken app to live deployed production software"
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 92vw, 48vw"
                      className="object-cover"
                    />
                  </GlareHover>
                </TiltedCard>
              </div>
            </div>
          </ElectricBorder>
        </AnimatedContent>
      </div>
    </section>
  )
}
