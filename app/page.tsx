import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TechMarquee } from "@/components/tech-marquee"
import { ProjectsShowcase } from "@/components/projects-showcase"
import { ScrollVelocityBanner } from "@/components/reactbits/scroll-velocity"
import { ServicesSection } from "@/components/services-section"
import { ProcessSection } from "@/components/process-section"
import { ProofObsidianSection } from "@/components/proof-obsidian-section"
import { StackFaqSection } from "@/components/stack-faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { FAQS, PROJECTS, SITE_INFO } from "@/lib/site-data"

function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_INFO.url}/#person`,
        name: SITE_INFO.fullName,
        alternateName: SITE_INFO.brand,
        url: SITE_INFO.url,
        image: `${SITE_INFO.url}/brand/max-profile-red.webp`,
        jobTitle: "Desarrollador Full-Stack e Inteligencia Artificial",
        email: `mailto:${SITE_INFO.email}`,
        telephone: "+525560606915",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ciudad de México",
          addressCountry: "MX",
        },
        sameAs: [
          SITE_INFO.links.linkedin,
          SITE_INFO.links.github,
          SITE_INFO.links.fiverr,
        ],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "React Native",
          "Expo",
          "Supabase",
          "PostgreSQL",
          "Node.js",
          "FastAPI",
          "OpenAI",
          "LangChain",
          "n8n",
          "WhatsApp Business API",
          "Stripe",
          "SEO Técnico",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_INFO.url}/#service`,
        name: "MaxitoDev — International Full-Stack Web, Mobile & AI Development",
        url: SITE_INFO.url,
        image: `${SITE_INFO.url}/og-image.jpg`,
        email: SITE_INFO.email,
        telephone: "+525560606915",
        areaServed: ["Worldwide", "US", "CA", "ES", "MX"],
        availableLanguage: ["Spanish", "English"],
        provider: { "@id": `${SITE_INFO.url}/#person` },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "8",
          bestRating: "5",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_INFO.url}/#website`,
        url: SITE_INFO.url,
        name: "MaxitoDev",
        inLanguage: ["es", "en"],
        publisher: { "@id": `${SITE_INFO.url}/#person` },
      },
      {
        "@type": "ItemList",
        name: "Proyectos en producción de MaxitoDev",
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: `${SITE_INFO.url}/proyectos/${project.slug}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Navbar />
      <main id="contenido-principal">
        <HeroSection />
        <TechMarquee />
        <ProjectsShowcase />
        <ScrollVelocityBanner />
        <ServicesSection />
        <ProcessSection />
        <ProofObsidianSection />
        <StackFaqSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
