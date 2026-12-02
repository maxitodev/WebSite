"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { FAQS, STACK_CATEGORIES } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { EN_FAQS, EN_STACK_META, getCopy } from "@/lib/translations"
import { TechBadgeIcon } from "@/components/tech-icons"
import { BrandArrowIcon, BrandChevronIcon } from "@/components/brand-icons"
import { BlurText } from "@/components/reactbits/text-effects"
import {
  MagicBentoCard,
  MagicBentoGrid,
} from "@/components/reactbits/magic-bento"
import { DualLogoLoop } from "@/components/reactbits/logo-loop"
import { AnimatedContent } from "@/components/reactbits/animated-content"

export function StackFaqSection() {
  const { lang } = useLanguage()
  const t = getCopy(lang).stack

  const [activeTab, setActiveTab] = useState<string>(STACK_CATEGORIES[0].id)
  const [openFaq, setOpenFaq] = useState<number>(0)
  const gridRef = useRef<HTMLDivElement>(null)

  const currentCategory =
    STACK_CATEGORIES.find((cat) => cat.id === activeTab) ?? STACK_CATEGORIES[0]
  const enCat = lang === "en" ? EN_STACK_META[currentCategory.id] : null
  const activeFaqs = lang === "en" ? EN_FAQS : FAQS

  useEffect(() => {
    if (!gridRef.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-stack-item]",
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.32,
          stagger: 0.035,
          ease: "power2.out",
        }
      )
    }, gridRef)

    return () => ctx.revert()
  }, [activeTab])

  return (
    <section
      id="stack"
      className="relative scroll-mt-20 border-t border-white/10 bg-void py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BlurText
              key={`stack-h-${lang}`}
              text={t.heading}
              className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-4xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-titanium-muted sm:text-base">
              {t.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-carbon-elevated px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-crimson hover:bg-crimson/15 sm:text-sm"
              >
                {t.fullStackBtn}
                <BrandArrowIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/cv"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-carbon-elevated px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-crimson hover:bg-crimson/15 sm:text-sm"
              >
                {t.cvBtn}
                <BrandArrowIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label={
                lang === "en" ? "Tech stack categories" : "Categorías de stack"
              }
              className="flex flex-wrap gap-2"
            >
              {STACK_CATEGORIES.map((category) => {
                const selected = category.id === activeTab
                const label =
                  lang === "en"
                    ? EN_STACK_META[category.id]?.label ?? category.label
                    : category.label
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(category.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      selected
                        ? "bg-crimson text-white shadow-[0_0_20px_rgba(225,29,46,0.3)]"
                        : "border border-white/10 bg-carbon-elevated text-titanium-muted hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            <div ref={gridRef} className="mt-5">
              <MagicBentoGrid className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {currentCategory.items.map((item) => (
                  <MagicBentoCard key={item.name} className="h-full">
                    <div
                      data-stack-item
                      className="flex h-full items-start gap-3"
                    >
                      <TechBadgeIcon
                        iconKey={item.iconKey}
                        secondaryKey={item.secondaryIconKey}
                        size="md"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-white">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-titanium-muted">
                          {enCat?.details[item.name] ?? item.detail}
                        </p>
                      </div>
                    </div>
                  </MagicBentoCard>
                ))}
              </MagicBentoGrid>
            </div>
          </div>
        </div>

        {/* React Bits DualLogoLoop Opposing Official Ecosystem Carousel */}
        <AnimatedContent delay={0.05} className="mt-7">
          <DualLogoLoop />
        </AnimatedContent>

        {/* Compact FAQ Block */}
        <div className="mt-8 border-t border-white/10 pt-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                {t.faqHeading}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-2.5">
                {activeFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div
                      key={faq.q}
                      className={`rounded-2xl border px-4 py-3.5 transition-colors duration-200 sm:px-5 ${
                        isOpen
                          ? "border-crimson/45 bg-carbon-elevated"
                          : "border-white/10 bg-carbon/60 hover:border-white/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <span className="font-display text-base font-bold text-white sm:text-lg">
                          {faq.q}
                        </span>
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                            isOpen
                              ? "border-crimson/50 bg-crimson/20 text-crimson-bright"
                              : "border-white/10 bg-void/70 text-titanium-muted"
                          }`}
                        >
                          <BrandChevronIcon
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ${
                          isOpen
                            ? "mt-2.5 grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-3xl text-sm leading-relaxed text-titanium-muted sm:text-base">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
