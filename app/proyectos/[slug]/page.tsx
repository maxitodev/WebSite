import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PROJECTS, SITE_INFO } from "@/lib/site-data"
import {
  BrandArrowIcon,
  BrandCheckIcon,
  BrandChevronLeftIcon,
  BrandChevronRightIcon,
  BrandScrollHintIcon,
} from "@/components/brand-icons"
import { TechPill } from "@/components/tech-icons"

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) return {}

  return {
    title: `${project.name} — ${project.tagline}`,
    description: project.summary,
    alternates: {
      canonical: `${SITE_INFO.url}/proyectos/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | Caso técnico — MaxitoDev`,
      description: project.summary,
      url: `${SITE_INFO.url}/proyectos/${project.slug}`,
      images: [
        {
          url: project.heroImage,
          width: 1280,
          height: 800,
          alt: `${project.name} — ${project.tagline}`,
        },
      ],
    },
  }
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()

  const project = PROJECTS[index]
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length]
  const isPrimaryMobile = Boolean(project.isPrimaryMobile)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: project.url,
    image: `${SITE_INFO.url}${project.heroImage}`,
    creator: {
      "@type": "Person",
      name: SITE_INFO.fullName,
      url: SITE_INFO.url,
    },
    keywords: project.stack.join(", "),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main
        id="contenido-principal"
        className="bg-void pt-24 pb-16 sm:pt-32 sm:pb-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/#proyectos"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-titanium-muted transition-colors hover:text-crimson-bright"
          >
            <BrandChevronLeftIcon className="h-4 w-4" />
            Volver a proyectos
          </Link>

          {/* Header */}
          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-lg bg-crimson/15 px-3 py-1 text-crimson-bright">
                  {project.category}
                </span>
                <span className="rounded-lg border border-white/10 bg-carbon-elevated px-3 py-1 text-titanium-muted">
                  {project.country} · {project.year}
                </span>
                <span className="rounded-lg border border-white/10 bg-carbon-elevated px-3 py-1 text-titanium">
                  {isPrimaryMobile ? "Android + iOS" : "Desktop + Móvil"}
                </span>
              </div>

              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-2.5 text-base text-titanium-muted sm:text-lg">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
              >
                Visitar {project.domain}
                <BrandArrowIcon className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hola Max, vi el caso de ${project.name} en maxitodev.com y me gustaría cotizar un proyecto similar.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-carbon-elevated px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-crimson/60"
              >
                Cotizar algo similar
                <BrandArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Interactive Independently Scrollable Desktop + Mobile Stage */}
          <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-12">
            <div className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-carbon-elevated lg:col-span-8">
              <div className="flex items-center justify-between border-b border-white/10 bg-carbon px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="text-xs text-titanium-muted">
                  https://{project.domain}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-crimson-bright">
                  <BrandScrollHintIcon className="h-3.5 w-3.5" />
                  Scroll
                </span>
              </div>
              <div
                data-lenis-prevent
                tabIndex={0}
                className="project-scroll h-[380px] w-full overflow-y-auto overflow-x-hidden bg-void sm:h-[470px]"
              >
                <Image
                  src={project.fullImage}
                  alt={`Captura completa de ${project.name}`}
                  width={project.fullWidth}
                  height={project.fullHeight}
                  unoptimized
                  priority
                  className="block h-auto w-full"
                />
              </div>
            </div>

            <div className="flex items-center justify-center rounded-2xl border border-white/10 bg-carbon-elevated/60 p-4 lg:col-span-4">
              <div className="flex w-full max-w-[255px] flex-col overflow-hidden rounded-[2rem] border-[5px] border-[#232633] bg-void shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-carbon px-4 py-2">
                  <span className="text-[10px] font-semibold text-titanium-muted">
                    Móvil
                  </span>
                  <span className="h-1.5 w-12 rounded-full bg-white/20" />
                  <span className="text-[10px] font-semibold text-crimson-bright">
                    ↕
                  </span>
                </div>
                <div
                  data-lenis-prevent
                  tabIndex={0}
                  className="project-scroll h-[380px] w-full overflow-y-auto overflow-x-hidden bg-void sm:h-[420px]"
                >
                  <Image
                    src={project.mobileImage}
                    alt={`Vista móvil de ${project.name}`}
                    width={project.mobileWidth}
                    height={project.mobileHeight}
                    unoptimized
                    loading="eager"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <section className="rounded-2xl border border-white/10 bg-carbon-elevated p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-white">
                  El reto
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-titanium-muted sm:text-base">
                  {project.challenge}
                </p>
              </section>

              <section className="rounded-2xl border border-white/10 bg-carbon-elevated p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-white">
                  La solución construida
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-titanium-muted sm:text-base">
                  {project.solution}
                </p>
              </section>
            </div>

            <aside className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-carbon-elevated p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Qué se entregó
                </h2>
                <ul className="mt-3.5 space-y-2.5 text-sm text-titanium-muted">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <BrandCheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-carbon-elevated p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Stack utilizado
                </h2>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <TechPill key={tech} name={tech} />
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* Next Project */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-crimson/35 bg-carbon-elevated p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xs font-semibold text-crimson-bright">
                Siguiente caso en producción
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {nextProject.name} — {nextProject.domain}
              </p>
              <p className="mt-1 text-sm text-titanium-muted">
                {nextProject.tagline}
              </p>
            </div>
            <Link
              href={`/proyectos/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-void transition-colors hover:bg-crimson hover:text-white"
            >
              Ver caso
              <BrandChevronRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
