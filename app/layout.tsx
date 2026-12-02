import type React from "react"
import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ScrollProgress } from "@/components/scroll-progress"
import { ClickSpark } from "@/components/reactbits/click-spark"
import { FloatingDock } from "@/components/reactbits/floating-dock"
import { LanguageProvider } from "@/lib/language-context"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#07070A",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL("https://maxitodev.com"),
  title: {
    default: "MaxitoDev — Desarrollador Full-Stack, Apps Móviles e IA | Global",
    template: "%s | MaxitoDev",
  },
  description:
    "MaxitoDev (Max Uriel Sánchez Díaz): desarrollo internacional de aplicaciones web y SaaS en Next.js, apps móviles Android e iOS con React Native y Supabase, sitios corporativos SEO y agentes de IA (WhatsApp, n8n, OpenAI). 5.0★ en Fiverr para clientes en EE. UU., Canadá, España y México.",
  keywords: [
    "MaxitoDev",
    "Max Uriel Sánchez Díaz",
    "Full Stack Developer",
    "Next.js Developer",
    "AI SaaS Development",
    "React Native Expo Developer",
    "Desarrollador Full Stack Internacional",
    "Desarrollo SaaS con IA",
    "Apps móviles Android iOS",
    "Agentes de IA WhatsApp n8n",
    "Supabase Developer",
    "Freelance Full Stack Developer",
  ],
  authors: [{ name: "Max Uriel Sánchez Díaz", url: "https://maxitodev.com" }],
  creator: "MaxitoDev",
  publisher: "MaxitoDev",
  alternates: {
    canonical: "https://maxitodev.com",
    languages: {
      es: "https://maxitodev.com?lang=es",
      en: "https://maxitodev.com?lang=en",
    },
  },
  icons: {
    icon: "/icon.webp",
    apple: "/icon.webp",
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    alternateLocale: ["en_US", "es_ES"],
    url: "https://maxitodev.com",
    siteName: "MaxitoDev",
    title: "MaxitoDev — Full-Stack, Mobile Apps & AI Developer",
    description:
      "AI-powered web apps & SaaS in Next.js, Android & iOS mobile apps, high-converting websites & WhatsApp/n8n automations. 5.0★ Fiverr Level 1 serving clients worldwide.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MaxitoDev — Full-Stack, Web Apps & AI Integration Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MaxitoDev — Full-Stack, Mobile & AI Developer",
    description:
      "Next.js SaaS, Android/iOS React Native apps & AI automations. 5.0★ on Fiverr working remotely with clients in the US, Canada, Spain, Mexico & worldwide.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${jakarta.variable} dark`}
      suppressHydrationWarning
    >
      <body className="font-sans bg-void text-titanium antialiased selection:bg-crimson selection:text-white">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-crimson focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido principal
        </a>
        <LanguageProvider>
          <ScrollProgress />
          <ClickSpark>
            <SmoothScroll>{children}</SmoothScroll>
            <FloatingDock />
          </ClickSpark>
        </LanguageProvider>
      </body>
    </html>
  )
}
