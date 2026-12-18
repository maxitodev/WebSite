"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLanguage, type Lang } from "@/lib/language-context"
import {
  BrandArrowIcon,
  BrandChevronLeftIcon,
  BrandQuoteDocIcon,
} from "@/components/brand-icons"

const PDFViewer = dynamic(() => import("../../components/pdf-viewer"), {
  ssr: false,
})

const CV_FILES: Record<Lang, { url: string; download: string }> = {
  es: {
    url: "/cv/cv_MaxUrielSanchezDiaz.pdf",
    download: "CV_Max_Uriel_Sanchez_Diaz_ES.pdf",
  },
  en: {
    url: "/cv/cv_MaxUrielSanchezDiaz_EN.pdf",
    download: "Resume_Max_Uriel_Sanchez_Diaz_EN.pdf",
  },
}

export default function CVPage() {
  const { lang, setLang } = useLanguage()
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const currentCv = CV_FILES[lang]
  const isEn = lang === "en"

  useEffect(() => {
    setIsLoading(true)
    setHasError(false)
  }, [currentCv.url])

  const handleLoad = useCallback(() => {
    setIsLoading(false)
    setHasError(false)
  }, [])

  const handleError = useCallback(() => {
    setIsLoading(false)
    setHasError(true)
  }, [])

  return (
    <>
      <Navbar />
      <main
        id="contenido-principal"
        className="min-h-screen bg-void pt-24 pb-16 sm:pt-32"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-titanium-muted transition-colors hover:text-crimson-bright"
            >
              <BrandChevronLeftIcon className="h-4 w-4" />
              {isEn ? "Back to home" : "Volver al inicio"}
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label={isEn ? "Resume language" : "Idioma del CV"}
                className="inline-flex rounded-xl border border-white/12 bg-carbon-elevated p-1"
              >
                <button
                  type="button"
                  onClick={() => setLang("es")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    lang === "es"
                      ? "bg-crimson text-white"
                      : "text-titanium-muted hover:text-white"
                  }`}
                >
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    lang === "en"
                      ? "bg-crimson text-white"
                      : "text-titanium-muted hover:text-white"
                  }`}
                >
                  English
                </button>
              </div>

              <a
                href={currentCv.url}
                download={currentCv.download}
                className="inline-flex items-center gap-2 rounded-xl bg-crimson px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
              >
                <BrandQuoteDocIcon className="h-4 w-4" />
                {isEn ? "Download PDF" : "Descargar PDF"}
                <BrandArrowIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-5">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {isEn
                ? "Resume — Max Uriel Sánchez Díaz"
                : "Curriculum Vitae — Max Uriel Sánchez Díaz"}
            </h1>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-white/12 bg-carbon-elevated shadow-2xl">
            <div className="relative h-[76vh] min-h-[540px]">
              {isLoading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-void/90">
                  <div className="text-center">
                    <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-crimson" />
                    <p className="text-sm font-medium text-titanium-muted">
                      {isEn ? "Loading document..." : "Cargando documento..."}
                    </p>
                  </div>
                </div>
              )}

              {hasError && (
                <div className="flex flex-col items-center justify-center p-12 text-center">
                  <BrandQuoteDocIcon className="h-10 w-10 text-crimson-bright" />
                  <p className="mt-3 font-display text-lg font-bold text-white">
                    {isEn
                      ? "Could not preview the PDF in this browser"
                      : "No se pudo previsualizar el PDF en este navegador"}
                  </p>
                  <a
                    href={currentCv.url}
                    download={currentCv.download}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-crimson px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    {isEn ? "Download Resume PDF" : "Descargar CV en PDF"}
                  </a>
                </div>
              )}

              <PDFViewer
                key={currentCv.url}
                fileUrl={currentCv.url}
                downloadName={currentCv.download}
                lang={lang}
                onLoad={handleLoad}
                onError={handleError}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
