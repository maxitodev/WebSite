"use client"

import { useState } from "react"
import Image from "next/image"
import { SITE_INFO } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { getCopy } from "@/lib/translations"
import { SpotlightCard } from "@/components/interactive-primitives"
import {
  BrandAiCoreIcon,
  BrandArrowIcon,
  BrandCorporateIcon,
  BrandMailIcon,
  BrandMobileIcon,
  BrandRescueIcon,
  BrandWebSaasIcon,
} from "@/components/brand-icons"
import { OfficialLogo } from "@/components/tech-icons"
import { BlurText } from "@/components/reactbits/text-effects"
import { Magnet, StarBorder } from "@/components/reactbits/magnet"
import { ElectricBorder } from "@/components/reactbits/electric-border"
import { SquaresGrid } from "@/components/reactbits/squares-grid"

const TYPE_ICONS = [
  BrandWebSaasIcon,
  BrandAiCoreIcon,
  BrandMobileIcon,
  BrandCorporateIcon,
  BrandRescueIcon,
]

export function CTASection() {
  const { lang } = useLanguage()
  const t = getCopy(lang).contact

  const [typeIdx, setTypeIdx] = useState(0)
  const [timelineIdx, setTimelineIdx] = useState(0)
  const [notes, setNotes] = useState("")

  const selectedType = t.projectTypes[typeIdx] ?? t.projectTypes[0]
  const selectedTimeline = t.timelines[timelineIdx] ?? t.timelines[0]
  const message = t.buildMsg(selectedType, selectedTimeline, notes)

  const whatsappHref = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`

  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    t.mailSubject(selectedType)
  )}&body=${encodeURIComponent(message)}`

  return (
    <section
      id="contacto"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-carbon py-8 sm:py-11"
    >
      {/* Interactive React Bits Squares Grid Backdrop */}
      <SquaresGrid squareSize={48} speed={0.22} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <ElectricBorder radiusClass="rounded-3xl" speed="9s">
          <SpotlightCard className="rounded-3xl bg-carbon-elevated p-6 sm:p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Direct Contact */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-void/70 p-2 pr-4">
                    <span className="relative h-11 w-11 overflow-hidden rounded-xl border border-crimson/50 bg-crimson">
                      <Image
                        src="/brand/max-avatar-red.webp"
                        alt="Max Uriel Sánchez Díaz"
                        fill
                        sizes="44px"
                        className="object-cover object-top"
                      />
                    </span>
                    <div className="text-xs">
                      <p className="font-display text-sm font-bold text-white">
                        Max Sánchez · MaxitoDev
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {t.sameDay}
                      </p>
                    </div>
                  </div>

                  <BlurText
                    key={`cta-h-${lang}`}
                    text={t.heading}
                    className="mt-5 font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-4xl"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-titanium-muted sm:text-base">
                    {t.subtitle}
                  </p>
                </div>

                <div className="mt-8 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-titanium-muted">
                      <BrandMailIcon className="h-4 w-4 shrink-0 text-crimson-bright" />
                      {t.emailLabel}
                    </span>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="font-semibold text-white transition-colors hover:text-crimson-bright"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-titanium-muted">
                      <OfficialLogo iconKey="whatsapp" className="h-4 w-4" />
                      WhatsApp
                    </span>
                    <a
                      href={SITE_INFO.links.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white transition-colors hover:text-crimson-bright"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-titanium-muted">
                      <OfficialLogo iconKey="fiverr" className="h-4 w-4" />
                      Fiverr (5.0★)
                    </span>
                    <a
                      href={SITE_INFO.links.fiverr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white transition-colors hover:text-crimson-bright"
                    >
                      fiverr.com/maxitodev
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Interactive Brief Builder */}
              <div className="rounded-2xl border border-white/10 bg-void/80 p-5 sm:p-7 lg:col-span-7">
                <div>
                  <p className="text-sm font-semibold text-white">{t.step1}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {t.projectTypes.map((label, idx) => {
                      const Icon = TYPE_ICONS[idx] ?? BrandWebSaasIcon
                      const selected = typeIdx === idx
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setTypeIdx(idx)}
                          className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            selected
                              ? "bg-crimson text-white shadow-[0_0_18px_rgba(225,29,46,0.3)]"
                              : "border border-white/10 bg-carbon-elevated text-titanium-muted hover:border-white/25 hover:text-white"
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          {label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-semibold text-white">{t.step2}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {t.timelines.map((item, idx) => {
                      const selected = timelineIdx === idx
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTimelineIdx(idx)}
                          className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            selected
                              ? "bg-white text-void"
                              : "border border-white/10 bg-carbon-elevated text-titanium-muted hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="brief-notes"
                    className="block text-sm font-semibold text-white"
                  >
                    {t.step3}
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.placeholder}
                    className="mt-2 w-full rounded-xl border border-white/12 bg-carbon-elevated px-4 py-3 text-sm text-white placeholder:text-titanium-subtle focus:border-crimson focus:outline-none"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Magnet strength={0.18} className="flex-1">
                    <StarBorder className="w-full">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[calc(1rem-2px)] bg-crimson px-6 text-sm font-semibold leading-none text-white transition-colors hover:bg-crimson-hover"
                      >
                        <OfficialLogo
                          iconKey="whatsapp"
                          className="h-4 w-4 shrink-0 brightness-0 invert"
                        />
                        {t.waBtn}
                        <BrandArrowIcon className="h-4 w-4 shrink-0" />
                      </a>
                    </StarBorder>
                  </Magnet>
                  <a
                    href={mailtoHref}
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/15 bg-white/5 px-6 text-sm font-semibold leading-none text-white transition-colors hover:border-crimson/60 hover:bg-crimson/10"
                  >
                    <BrandMailIcon className="h-4 w-4 shrink-0" />
                    {t.mailBtn}
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ElectricBorder>
      </div>
    </section>
  )
}
