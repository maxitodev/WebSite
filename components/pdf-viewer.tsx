"use client"

import { useEffect, useRef, useState } from "react"
import { FileText, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PDFViewerProps {
  fileUrl: string
  downloadName?: string
  lang?: "es" | "en"
  onLoad?: () => void
  onError?: () => void
}

export default function PDFViewer({
  fileUrl,
  downloadName = "CV_Max_Uriel_Sanchez_Diaz_MaxitoDev.pdf",
  lang = "es",
  onLoad,
  onError,
}: PDFViewerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [showFallback, setShowFallback] = useState(false)
  const isEn = lang === "en"

  useEffect(() => {
    setIsLoaded(false)
    setShowFallback(false)
  }, [fileUrl])

  useEffect(() => {
    const checkMobile = () => {
      const mobile =
        window.innerWidth < 768 ||
        /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        )
      setIsMobile(mobile)
      if (mobile) {
        setShowFallback(true)
        onLoad?.()
      }
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    return () => window.removeEventListener("resize", checkMobile)
  }, [onLoad])

  useEffect(() => {
    if (isMobile) return

    const iframe = iframeRef.current
    if (!iframe) return

    const handleLoad = () => {
      setIsLoaded(true)
      onLoad?.()
    }

    const handleError = () => {
      setShowFallback(true)
      onError?.()
    }

    const loadTimeout = setTimeout(() => {
      if (!isLoaded) {
        setShowFallback(true)
        onError?.()
      }
    }, 5000)

    iframe.addEventListener("load", handleLoad)
    iframe.addEventListener("error", handleError)

    return () => {
      iframe.removeEventListener("load", handleLoad)
      iframe.removeEventListener("error", handleError)
      clearTimeout(loadTimeout)
    }
  }, [fileUrl, onLoad, onError, isLoaded, isMobile])

  if (isMobile || showFallback) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-void p-6 text-center">
        <div className="w-full max-w-sm rounded-2xl border border-white/12 bg-carbon-elevated p-8">
          <FileText className="mx-auto mb-5 h-14 w-14 text-crimson-bright" />
          <h3 className="mb-3 font-display text-xl font-bold text-white">
            {isEn ? "View Resume (PDF)" : "Ver Curriculum Vitae"}
          </h3>
          <p className="mb-6 text-sm leading-relaxed text-titanium-muted">
            {isMobile
              ? isEn
                ? "For the best mobile experience, open or download the PDF directly:"
                : "Para una mejor experiencia en móvil, abre o descarga el PDF directamente:"
              : isEn
                ? "The inline viewer is unavailable. Open or download the PDF directly:"
                : "El visor no está disponible. Abre o descarga el PDF directamente:"}
          </p>

          <div className="space-y-3">
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson px-6 py-3 font-semibold text-white transition-colors hover:bg-crimson-hover"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{isEn ? "Open PDF" : "Abrir PDF"}</span>
            </a>

            <a
              href={fileUrl}
              download={downloadName}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition-colors hover:border-crimson/50 hover:bg-white/10"
            >
              <FileText className="h-4 w-4" />
              <span>{isEn ? "Download PDF" : "Descargar PDF"}</span>
            </a>
          </div>

          {!isMobile && (
            <Button
              onClick={() => setShowFallback(false)}
              variant="ghost"
              className="mt-4 text-sm text-titanium-muted hover:bg-white/5 hover:text-white"
            >
              {isEn ? "Retry inline viewer" : "Intentar cargar visor nuevamente"}
            </Button>
          )}
        </div>
      </div>
    )
  }

  return (
    <iframe
      ref={iframeRef}
      src={`${fileUrl}#toolbar=1&navpanes=0&scrollbar=1`}
      title={
        isEn
          ? "Resume - Max Uriel Sanchez Diaz"
          : "Curriculum Vitae - Max Uriel Sánchez Díaz"
      }
      className="h-full w-full border-none bg-void transition-opacity duration-300"
      style={{
        width: "100%",
        height: "100%",
        opacity: isLoaded ? 1 : 0.85,
      }}
      allowFullScreen
      aria-label={
        isEn ? "Resume PDF viewer" : "Visor de PDF del Curriculum Vitae"
      }
      role="application"
      loading="lazy"
    />
  )
}
