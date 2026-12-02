"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import {
  FIVERR_PROOF_IMAGE,
  RECOGNITION,
  REVIEWS,
  SITE_INFO,
} from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import {
  getCopy,
  getReviewCountryEn,
  getReviewTagEn,
} from "@/lib/translations"
import { TiltedCard } from "@/components/interactive-primitives"
import {
  BrandArrowIcon,
  BrandAwardIcon,
  BrandChevronLeftIcon,
  BrandChevronRightIcon,
  BrandCloseIcon,
  BrandStarIcon,
} from "@/components/brand-icons"
import { OfficialLogo } from "@/components/tech-icons"
import { BlurText } from "@/components/reactbits/text-effects"
import { AuroraBackdrop } from "@/components/reactbits/aurora-canvas"
import { DraggableCardStack } from "@/components/reactbits/draggable-stack"
import { GlareHover } from "@/components/reactbits/glare-hover"
import { AnimatedContent } from "@/components/reactbits/animated-content"

export function ProofObsidianSection() {
  const { lang } = useLanguage()
  const t = getCopy(lang).proof

  const [activeCard, setActiveCard] = useState(0)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null
  )

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [lightbox])

  const nextReview = () =>
    setActiveCard((prev) => (prev + 1) % REVIEWS.length)
  const prevReview = () =>
    setActiveCard((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)

  return (
    <section
      id="resenas"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-carbon bg-carbon-grid py-8 text-white sm:py-11"
    >
      {/* React Bits Aurora Crimson Backdrop */}
      <AuroraBackdrop intensity={0.18} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-6 hidden h-[300px] w-[420px] opacity-[0.045] lg:block"
      >
        <Image
          src="/brand/md-watermark.webp"
          alt=""
          fill
          unoptimized
          sizes="420px"
          className="object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <BlurText
              key={`proof-h-${lang}`}
              text={t.heading}
              className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-titanium-muted sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <a
            href={SITE_INFO.links.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-crimson hover:bg-crimson/15 lg:self-auto"
          >
            <OfficialLogo iconKey="fiverr" className="h-4 w-4" />
            {t.fiverrCta}
            <BrandArrowIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Interactive Draggable 3D Stack + GlareHover Evidence Gallery */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <DraggableCardStack
              items={REVIEWS}
              activeIndex={activeCard}
              onChangeIndex={setActiveCard}
              minHeightClass="min-h-[470px] sm:min-h-[435px]"
              renderCard={(review, _idx, isFront) => (
                <figure
                  className={`flex min-h-[395px] flex-col justify-between rounded-3xl border p-6 sm:min-h-[375px] sm:p-7 ${
                    isFront
                      ? "border-crimson/55 bg-carbon-card shadow-[0_24px_60px_rgba(0,0,0,0.65),0_0_30px_rgba(225,29,46,0.16)]"
                      : "border-white/10 bg-carbon-elevated"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: review.rating }).map((_, s) => (
                          <BrandStarIcon key={s} className="h-4 w-4" />
                        ))}
                        <span className="ml-1.5 text-xs font-bold text-white">
                          5.0
                        </span>
                      </div>
                      <span className="rounded-lg border border-white/10 bg-void/70 px-2.5 py-1 text-xs font-medium text-titanium">
                        {lang === "en"
                          ? getReviewTagEn(review.tag)
                          : review.tag}
                      </span>
                    </div>

                    <blockquote className="mt-4 text-base leading-relaxed text-white sm:text-lg">
                      “{lang === "en" ? review.quoteOriginal : review.quoteEs}”
                    </blockquote>

                    {lang === "es" && (
                      <p className="mt-2.5 text-xs italic leading-relaxed text-titanium-muted">
                        Original: “{review.quoteOriginal}”
                      </p>
                    )}
                  </div>

                  <figcaption className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                    <span className="inline-flex items-center gap-2 font-semibold text-white">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-crimson/20 text-[10px] font-bold text-crimson-bright">
                        {review.countryCode}
                      </span>
                      {review.author}
                    </span>
                    <span className="text-xs text-titanium-muted">
                      {lang === "en"
                        ? getReviewCountryEn(review.country)
                        : review.country}{" "}
                      · {t.verifiedLabel}
                    </span>
                  </figcaption>
                </figure>
              )}
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={
                      lang === "en"
                        ? `View review ${idx + 1}`
                        : `Ver reseña ${idx + 1}`
                    }
                    onClick={() => setActiveCard(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeCard
                        ? "w-8 bg-crimson"
                        : "w-2 bg-white/25 hover:bg-white/45"
                    }`}
                  />
                ))}
                <span className="ml-2 hidden text-[11px] font-medium text-titanium-subtle sm:inline">
                  {lang === "en" ? "Drag card or click" : "Arrastra o haz clic"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevReview}
                  aria-label={
                    lang === "en" ? "Previous review" : "Reseña anterior"
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-carbon-elevated text-white transition-colors hover:border-crimson hover:bg-crimson/15"
                >
                  <BrandChevronLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextReview}
                  aria-label={
                    lang === "en" ? "Next review" : "Siguiente reseña"
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-carbon-elevated text-white transition-colors hover:border-crimson hover:bg-crimson/15"
                >
                  <BrandChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Visual Evidence Cards with GlareHover + TiltedCard */}
          <AnimatedContent
            delay={0.08}
            className="grid items-stretch gap-4 sm:grid-cols-2 lg:col-span-6"
          >
            <TiltedCard maxTilt={5} className="h-full rounded-3xl">
              <div className="flex h-full flex-col justify-start overflow-hidden rounded-3xl border border-white/12 bg-carbon-elevated p-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: RECOGNITION.image,
                      alt: "Talent Land México 2026 Official Certificate — Max Uriel Sánchez Díaz",
                    })
                  }
                  aria-label={t.certTitle}
                  className="group block w-full overflow-hidden rounded-2xl border border-white/10 bg-void text-left"
                >
                  <GlareHover className="relative aspect-[1024/791] w-full">
                    <Image
                      src={RECOGNITION.image}
                      alt="Talent Land México 2026 Certificate"
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 90vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </GlareHover>
                </button>

                <div className="mt-4">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson-bright">
                    <BrandAwardIcon className="h-4 w-4 text-white" />
                    {t.certTag}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                    {t.certTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-titanium-muted">
                    {t.certDesc}
                  </p>
                </div>
              </div>
            </TiltedCard>

            <TiltedCard maxTilt={5} className="h-full rounded-3xl">
              <div className="flex h-full flex-col justify-start overflow-hidden rounded-3xl border border-white/12 bg-carbon-elevated p-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: FIVERR_PROOF_IMAGE,
                      alt: "Verified 5.0-star Fiverr reviews for MaxitoDev",
                    })
                  }
                  aria-label={t.fiverrCardTitle}
                  className="group block w-full overflow-hidden rounded-2xl border border-white/10 bg-white text-left"
                >
                  <GlareHover className="relative aspect-[1024/791] w-full">
                    <Image
                      src={FIVERR_PROOF_IMAGE}
                      alt="Verified 5.0-star Fiverr client reviews"
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 90vw, 25vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </GlareHover>
                </button>

                <div className="mt-4">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <OfficialLogo iconKey="fiverr" className="h-4 w-4" />
                    {t.fiverrCardTag}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                    {t.fiverrCardTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-titanium-muted">
                    {t.fiverrCardDesc}
                  </p>
                </div>
              </div>
            </TiltedCard>
          </AnimatedContent>
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-carbon shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-void/85 text-white transition-colors hover:border-crimson hover:bg-crimson"
            >
              <BrandCloseIcon className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/11] w-full bg-void">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                unoptimized
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
