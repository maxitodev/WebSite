"use client"

import { useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  BrandArrowIcon,
  BrandChevronLeftIcon,
  BrandQuoteDocIcon,
} from "@/components/brand-icons"

const PDFViewer = dynamic(() => import("../../components/pdf-viewer"), {
  ssr: false,
})

export default function CVPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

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
              Volver al inicio
            </Link>

            <a
              href="/cv/cv_MaxUrielSanchezDiaz.pdf"
              download="CV_Max_Uriel_Sanchez_Diaz_MaxitoDev.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-crimson px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
            >
              <BrandQuoteDocIcon className="h-4 w-4" />
              Descargar PDF
              <BrandArrowIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-5">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Curriculum Vitae — Max Uriel Sánchez Díaz
            </h1>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-white/12 bg-carbon-elevated shadow-2xl">
            <div className="relative h-[76vh] min-h-[540px]">
              {isLoading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-void/90">
                  <div className="text-center">
                    <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-crimson" />
                    <p className="text-sm font-medium text-titanium-muted">
                      Cargando documento...
                    </p>
                  </div>
                </div>
              )}

              {hasError && (
                <div className="flex flex-col items-center justify-center p-12 text-center">
                  <BrandQuoteDocIcon className="h-10 w-10 text-crimson-bright" />
                  <p className="mt-3 font-display text-lg font-bold text-white">
                    No se pudo previsualizar el PDF en este navegador
                  </p>
                  <a
                    href="/cv/cv_MaxUrielSanchezDiaz.pdf"
                    download="CV_Max_Uriel_Sanchez_Diaz_MaxitoDev.pdf"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-crimson px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Descargar CV en PDF
                  </a>
                </div>
              )}

              <PDFViewer
                fileUrl="/cv/cv_MaxUrielSanchezDiaz.pdf"
                onLoad={() => {
                  setIsLoading(false)
                  setHasError(false)
                }}
                onError={() => {
                  setIsLoading(false)
                  setHasError(true)
                }}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
