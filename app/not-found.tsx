import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BrandArrowIcon, BrandChevronLeftIcon } from "@/components/brand-icons"

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="contenido-principal"
        className="flex min-h-[72vh] items-center justify-center bg-void px-4 pt-28 pb-16"
      >
        <div className="max-w-lg text-center">
          <p className="font-display text-sm font-bold text-crimson-bright">
            404
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Esta página no existe o cambió de ruta.
          </h1>
          <p className="mt-3 text-base text-titanium-muted">
            Vuelve al portafolio principal para explorar los proyectos reales o
            solicitar una cotización.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
            >
              <BrandChevronLeftIcon className="h-4 w-4" />
              Ir al inicio
            </Link>
            <Link
              href="/#proyectos"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-carbon-elevated px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-crimson/60"
            >
              Ver proyectos
              <BrandArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
