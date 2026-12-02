"use client"

import { useState } from "react"
import Image from "next/image"
import { SERVICES, SITE_INFO } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { EN_SERVICES, getCopy } from "@/lib/translations"
import { SpotlightCard } from "@/components/interactive-primitives"
import {
  BrandArrowIcon,
  BrandCheckIcon,
  BrandChevronIcon,
  BrandServiceIcon,
} from "@/components/brand-icons"
import { TechPill } from "@/components/tech-icons"
import { BlurText } from "@/components/reactbits/text-effects"
import { Magnet } from "@/components/reactbits/magnet"
import { GlareHover } from "@/components/reactbits/glare-hover"
import { GradientText } from "@/components/reactbits/gradient-text"
import { AuroraBackdrop } from "@/components/reactbits/aurora-canvas"
import { AnimatedContent } from "@/components/reactbits/animated-content"

export function ServicesSection() {
  const { lang } = useLanguage()
  const t = getCopy(lang).services
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      id="servicios"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-carbon py-8 sm:py-11"
    >
      <AuroraBackdrop intensity={0.13} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <BlurText
              key={`srv-h-${lang}`}
              text={t.heading}
              className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-titanium-muted sm:text-base">
              {t.subtitle}
            </p>
          </div>
          <Magnet strength={0.22} className="self-start lg:self-auto">
            <a
              href={SITE_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
            >
              {t.ctaTop}
              <BrandArrowIcon className="h-4 w-4" />
            </a>
          </Magnet>
        </div>

        {/* 2x2 Visual Spotlight + GlareHover Service Showcase Grid */}
        <div className="mt-6 grid items-stretch gap-4 md:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const isExpanded = expandedId === service.id
            const enSrv = lang === "en" ? EN_SERVICES[service.id] : null
            const title = enSrv ? enSrv.title : service.title
            const desc = enSrv ? enSrv.description : service.description
            const deliverables = enSrv
              ? enSrv.deliverables
              : service.deliverables
            const timeline = enSrv ? enSrv.timeline : service.timeline
            const waPrompt = enSrv
              ? enSrv.whatsappPrompt
              : service.whatsappPrompt
            const waUrl = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
              waPrompt
            )}`

            return (
              <AnimatedContent
                key={service.id}
                delay={(idx % 2) * 0.08}
                distance={22}
                className="h-full"
              >
                <SpotlightCard className="h-full rounded-3xl border border-white/10 bg-carbon-elevated transition-colors hover:border-crimson/55">
                  <GlareHover className="relative aspect-[1024/615] w-full border-b border-white/10 bg-void">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 95vw, 48vw"
                      className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-carbon-elevated/80 to-transparent"
                    />
                  </GlareHover>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-void/70 px-2.5 py-1 text-xs font-semibold text-titanium">
                          <BrandServiceIcon
                            serviceId={service.id}
                            className="h-3.5 w-3.5 text-white"
                          />
                          {timeline}
                        </span>
                        <span className="font-display text-xs font-bold tracking-wider">
                          <GradientText>{service.number}</GradientText>
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-titanium-muted">
                        {desc}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : service.id)
                        }
                        aria-expanded={isExpanded}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-crimson-bright transition-colors hover:text-white"
                      >
                        {isExpanded ? t.hideDeliverables : t.showDeliverables}
                        <BrandChevronIcon
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-300 ${
                          isExpanded
                            ? "mt-3 grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="space-y-2 rounded-xl border border-white/10 bg-void/60 p-3.5 text-xs text-titanium-muted">
                            {deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <BrandCheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex flex-1 flex-wrap gap-1.5">
                        {service.stack.slice(0, 4).map((tech) => (
                          <TechPill key={tech} name={tech} />
                        ))}
                      </div>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-2 text-xs font-semibold leading-none text-void transition-colors hover:bg-crimson hover:text-white"
                      >
                        {t.quoteBtn}
                        <BrandArrowIcon className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            )
          })}
        </div>
      </div>
    </section>
  )
}
