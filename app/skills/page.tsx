import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { TechBadgeIcon } from "@/components/tech-icons"
import { SpotlightCard } from "@/components/interactive-primitives"
import { BrandArrowIcon, BrandChevronLeftIcon } from "@/components/brand-icons"
import { SITE_INFO, STACK_CATEGORIES } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Stack Tecnológico y Especialidades",
  description:
    "Tecnologías y arquitectura que usa MaxitoDev en producción: Next.js, React, React Native, Expo, TypeScript, Supabase, PostgreSQL, FastAPI, OpenAI, RAG, n8n, WhatsApp API y Stripe.",
  alternates: {
    canonical: `${SITE_INFO.url}/skills`,
  },
}

export default function SkillsPage() {
  return (
    <>
      <Navbar />
      <main
        id="contenido-principal"
        className="bg-void pt-24 pb-16 sm:pt-32 sm:pb-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-titanium-muted transition-colors hover:text-crimson-bright"
          >
            <BrandChevronLeftIcon className="h-4 w-4" />
            Volver al inicio
          </Link>

          <div className="mt-5 max-w-3xl">
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl">
              Tecnologías que aplico cada día en productos en producción.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-titanium-muted sm:text-lg">
              Selecciono herramientas probadas, rápidas y mantenibles para lanzar
              apps web, apps móviles Android/iOS y automatizaciones con IA.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {STACK_CATEGORIES.map((category) => (
              <section
                key={category.id}
                className="rounded-3xl border border-white/10 bg-carbon-elevated p-6 sm:p-8"
              >
                <div className="max-w-2xl">
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {category.label}
                  </h2>
                  <p className="mt-1.5 text-sm text-titanium-muted sm:text-base">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item) => (
                    <SpotlightCard
                      key={item.name}
                      className="rounded-2xl border border-white/10 bg-void/70 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <TechBadgeIcon
                          iconKey={item.iconKey}
                          secondaryKey={item.secondaryIconKey}
                          size="md"
                        />
                        <div>
                          <h3 className="font-display text-base font-bold text-white">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-titanium-muted">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-crimson/35 bg-carbon-elevated p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                ¿Necesitas este stack en tu próximo proyecto?
              </h2>
              <p className="mt-1.5 text-sm text-titanium-muted">
                Envíame los detalles por escrito y recibe una propuesta clara con
                alcance y precio fijo.
              </p>
            </div>
            <a
              href={SITE_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-crimson px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
            >
              Cotizar por WhatsApp
              <BrandArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
