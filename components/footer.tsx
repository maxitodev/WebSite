"use client"

import Link from "next/link"
import Image from "next/image"
import { PROJECTS, SITE_INFO } from "@/lib/site-data"
import { useLanguage } from "@/lib/language-context"
import { getCopy } from "@/lib/translations"
import { BrandArrowIcon } from "@/components/brand-icons"
import { OfficialLogo } from "@/components/tech-icons"

export function Footer() {
  const { lang } = useLanguage()
  const nav = getCopy(lang).nav
  const t = getCopy(lang).footer
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-void text-white">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 md:pb-20">
        <div className="grid gap-8 border-b border-white/10 pb-7 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-2xl font-bold leading-none tracking-tight text-white"
            >
              <Image
                src="/brand/md-logo-crimson.webp"
                alt="Logo oficial MD de MaxitoDev"
                width={42}
                height={22}
                unoptimized
                className="h-[22px] w-auto shrink-0 object-contain"
              />
              <span className="leading-none translate-y-[1px]">
                Maxito<span className="text-crimson-bright">Dev</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-titanium-muted">
              {t.bio}
            </p>
            <p className="mt-4 text-sm font-medium text-titanium">
              {SITE_INFO.email} · {SITE_INFO.phoneDisplay}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm font-semibold text-white">{t.navTitle}</p>
            <ul className="mt-3.5 space-y-2 text-sm text-titanium-muted">
              <li>
                <Link href="/#proyectos" className="hover:text-white">
                  {nav.projects}
                </Link>
              </li>
              <li>
                <Link href="/#servicios" className="hover:text-white">
                  {nav.services}
                </Link>
              </li>
              <li>
                <Link href="/#proceso" className="hover:text-white">
                  {nav.process}
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-white">
                  {nav.detailedStack}
                </Link>
              </li>
              <li>
                <Link href="/cv" className="hover:text-white">
                  {nav.cv}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">{t.casesTitle}</p>
            <ul className="mt-3.5 space-y-2 text-sm text-titanium-muted">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="hover:text-white"
                  >
                    {project.name} ({project.domain})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm font-semibold text-white">{t.profilesTitle}</p>
            <ul className="mt-3.5 space-y-2.5 text-sm text-titanium-muted">
              <li>
                <a
                  href={SITE_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-crimson-bright"
                >
                  <OfficialLogo iconKey="linkedin" className="h-4 w-4" />
                  LinkedIn <BrandArrowIcon className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.links.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-crimson-bright"
                >
                  <OfficialLogo iconKey="fiverr" className="h-4 w-4" />
                  Fiverr 5.0★ <BrandArrowIcon className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-crimson-bright"
                >
                  <OfficialLogo iconKey="github" className="h-4 w-4" />
                  GitHub <BrandArrowIcon className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-crimson-bright"
                >
                  <OfficialLogo iconKey="whatsapp" className="h-4 w-4" />
                  WhatsApp <BrandArrowIcon className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-xs text-titanium-subtle">
            © {year} MaxitoDev — Max Uriel Sánchez Díaz. {t.rights}
          </p>
          <p className="text-xs text-titanium-subtle">{t.globalStamp}</p>
        </div>
      </div>
    </footer>
  )
}
