import type { Lang } from "@/lib/language-context"
import type { ProjectCategory } from "@/lib/site-data"

export const UI_COPY = {
  es: {
    nav: {
      projects: "Proyectos",
      services: "Servicios",
      process: "Proceso",
      reviews: "Reseñas",
      stack: "Stack",
      cv: "CV",
      detailedStack: "Stack detallado",
      cta: "Cotizar proyecto",
      whatsappMobile: "Escribir por WhatsApp",
      remoteFooter: "Trabajo remoto internacional · MX · ES · US · CA",
    },
    hero: {
      status: "Disponible para proyectos internacionales · Remoto global",
      line1: "Desarrollo productos",
      line2: "web, apps móviles e IA",
      line3: "listos para vender.",
      introPrefix: "Soy",
      introBody:
        "(MaxitoDev). Construyo plataformas SaaS en Next.js, apps nativas Android e iOS con React Native y automatizaciones de WhatsApp e IA para clientes en México, España, Estados Unidos, Canadá y todo el mundo.",
      ctaPrimary: "Solicitar cotización escrita",
      ctaSecondary: "Explorar proyectos en vivo",
      shippedTitle: "7+ productos en producción",
      shippedSub: "MX · ES · EE. UU. · CA · Global",
      fiverrBadge: "5.0★ en Fiverr (Level 1)",
      awardBadge: "Finalista Talent Land 2026",
      studioSubtitle: "Full-Stack, Apps Móviles e Inteligencia Artificial",
      stats: [
        { label: "Calificación en Fiverr (Level 1)" },
        { label: "Clientes en MX, ES, EE. UU. y CA", suffix: " países" },
        { label: "Contribuciones anuales en GitHub" },
        { label: "Propiedad del código para el cliente" },
      ],
    },
    projects: {
      heading: "Proyectos reales en producción.",
      subtitleBefore: "Explora el carrusel 3D interactivo: haz clic en cualquier tarjeta lateral, arrastra o abre la",
      subtitleStrong: "vista completa sin perder el ritmo de lectura",
      subtitleAfter:
        "en escritorio y móvil.",
      allFilter: "Todos",
      categoryLabels: {
        "Plataforma Web": "Plataforma Web",
        "App Móvil": "App Móvil",
        "Sitio Corporativo": "Sitio Corporativo",
        "IA & Productos": "IA & Productos",
      } as Record<ProjectCategory, string>,
      fullPreviewBtn: "Vista completa",
      modalDesktopTab: "Escritorio completo",
      modalMobileTab: "Móvil completo",
      modalHint: "Desliza dentro de la vista para recorrer el sitio hasta el pie de página",
      mobileLabel: "Móvil",
      caseStudyCta: "Ver caso técnico",
      openSiteCta: "Abrir",
      githubStripPrefix: "Código real y entregas activas:",
      githubStripText:
        "7 plataformas publicadas en producción + 21 repositorios públicos en GitHub.",
    },
    velocityRows: [
      "APPS WEB & SAAS · INTELIGENCIA ARTIFICIAL · ANDROID & IOS · NEXT.JS · SUPABASE",
      "CLIENTES GLOBALES (MX · ES · US · CA) · AUTOMATIZACIÓN N8N · WHATSAPP API · 5.0★ FIVERR",
    ] as [string, string],
    services: {
      heading: "Qué construyo para hacer crecer tu negocio.",
      subtitle:
        "Un solo desarrollador para todo el ciclo del producto: diseño, código, inteligencia artificial, pagos y puesta en producción con precio fijo por escrito.",
      ctaTop: "Cotizar proyecto a medida",
      showDeliverables: "Ver entregables incluidos",
      hideDeliverables: "Ocultar entregables",
      quoteBtn: "Cotizar",
    },
    process: {
      heading: "Proceso por escrito, claro en cualquier zona horaria.",
      subtitle:
        "Trabajamos de forma asíncrona y ordenada con entregas verificables en vivo desde la primera semana y propiedad total del código.",
      rescueBadge: "Rescate y puesta en producción",
      rescueTitle:
        "¿Tienes una app a medias o con errores? La llevamos a producción.",
      rescueDesc:
        "Audito repositorios existentes, corrijo fallas críticas en frontend, backend o base de datos y dejo tu plataforma estable y desplegada en tu dominio.",
      rescueCta: "Revisar mi proyecto actual",
      rescueWa:
        "Hola Max, ya tengo un proyecto en progreso y necesito ayuda para terminarlo o corregir errores.",
    },
    proof: {
      heading: "5.0★ en Fiverr y reconocimiento internacional.",
      subtitle:
        "Reseñas públicas verificadas de clientes recurrentes en Estados Unidos, Canadá y España, además de nuestra final en Talent Land México 2026.",
      fiverrCta: "Ver perfil 5.0★ en Fiverr",
      verifiedLabel: "Fiverr verificado",
      certTag: "Talent Land México 2026",
      certTitle: "Finalista — Track Salud Digna",
      certDesc: "Genius Arena Hackathon · Capital One · Expo Santa Fe, CDMX.",
      fiverrCardTag: "Fiverr Level 1 · 100% 5★",
      fiverrCardTitle: "8 de 8 entregas con 5 estrellas",
      fiverrCardDesc:
        "Comunicación 5.0 · Calidad 5.0 · Valor de entrega 5.0.",
    },
    stack: {
      heading: "Stack probado en producción.",
      subtitle:
        "Herramientas modernas, rápidas de mantener y preparadas para escalar sin dependencias frágiles.",
      fullStackBtn: "Ver stack completo",
      cvBtn: "Ver CV",
      faqHeading: "Preguntas frecuentes antes de iniciar.",
    },
    contact: {
      sameDay: "Respuesta escrita el mismo día",
      heading: "Cuéntame tu proyecto y recibe propuesta por escrito.",
      subtitle:
        "Trabajo con clientes en todo el mundo. Te respondo con preguntas concretas, alcance claro por hitos y presupuesto fijo en WhatsApp, correo o Fiverr.",
      emailLabel: "Correo",
      step1: "1. ¿Qué tipo de proyecto necesitas?",
      step2: "2. ¿Para cuándo te gustaría lanzarlo?",
      step3: "3. Resumen rápido (opcional)",
      placeholder:
        "Ej. Necesito una plataforma web para agendar citas con pagos en Stripe y panel administrativo...",
      waBtn: "Enviar por WhatsApp",
      mailBtn: "Enviar por correo",
      projectTypes: [
        "Aplicación Web / SaaS con IA",
        "Agente de IA / WhatsApp / n8n",
        "App Móvil Android e iOS",
        "Sitio Web Corporativo / Landing",
        "Mantenimiento o mejoras",
      ],
      timelines: [
        "Lo antes posible (2–4 semanas)",
        "En 1 a 2 meses",
        "Estoy cotizando / explorando",
      ],
      buildMsg: (type: string, timeline: string, notes: string) => {
        const base = `Hola Max, vi tu portafolio en maxitodev.com y me gustaría cotizar un proyecto.\n\n• Tipo: ${type}\n• Plazo estimado: ${timeline}`
        return notes.trim() ? `${base}\n• Detalle: ${notes.trim()}` : base
      },
      mailSubject: (type: string) => `Cotización: ${type}`,
    },
    footer: {
      bio: "Max Uriel Sánchez Díaz — Desarrollador Full-Stack e IA trabajando con clientes internacionales en México, España, Estados Unidos, Canadá y todo el mundo.",
      navTitle: "Navegación",
      casesTitle: "Casos en producción",
      profilesTitle: "Perfiles",
      rights: "Todos los derechos reservados.",
      globalStamp: "Proyectos remotos internacionales · MX · ES · US · CA",
    },
    dock: {
      home: "Inicio",
      projects: "Proyectos",
      stack: "Stack",
      quote: "Cotizar",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      services: "Services",
      process: "Process",
      reviews: "Reviews",
      stack: "Stack",
      cv: "Resume",
      detailedStack: "Full Tech Stack",
      cta: "Request a quote",
      whatsappMobile: "Message on WhatsApp",
      remoteFooter: "International remote development · US · CA · EU · LATAM",
    },
    hero: {
      status: "Available for international projects · Remote worldwide",
      line1: "Building web apps,",
      line2: "mobile apps & AI",
      line3: "ready to sell.",
      introPrefix: "I'm",
      introBody:
        "(MaxitoDev). I design and ship Next.js SaaS platforms, native Android & iOS apps with React Native, and WhatsApp/AI automations for startups and businesses across the US, Canada, Spain, Mexico, and worldwide.",
      ctaPrimary: "Get a written quote",
      ctaSecondary: "Explore live projects",
      shippedTitle: "7+ shipped products",
      shippedSub: "US · CA · ES · MX · Worldwide",
      fiverrBadge: "5.0★ on Fiverr (Level 1)",
      awardBadge: "Talent Land 2026 Finalist",
      studioSubtitle: "Full-Stack, Mobile Apps & Artificial Intelligence",
      stats: [
        { label: "Fiverr rating (Level 1 Seller)" },
        { label: "Clients in US, CA, ES & MX", suffix: "+ countries" },
        { label: "Annual GitHub contributions" },
        { label: "Source code ownership for you" },
      ],
    },
    projects: {
      heading: "Real products running in production.",
      subtitleBefore: "Explore the interactive 3D showcase: click side cards, swipe, or launch the",
      subtitleStrong: "full-page inspector on demand",
      subtitleAfter:
        "for both desktop and mobile views.",
      allFilter: "All",
      categoryLabels: {
        "Plataforma Web": "Web Platform",
        "App Móvil": "Mobile App",
        "Sitio Corporativo": "Business Website",
        "IA & Productos": "AI & Products",
      } as Record<ProjectCategory, string>,
      fullPreviewBtn: "Full page",
      modalDesktopTab: "Full Desktop",
      modalMobileTab: "Full Mobile",
      modalHint: "Scroll inside the frame to explore the entire live page down to the footer",
      mobileLabel: "Mobile",
      caseStudyCta: "View case study",
      openSiteCta: "Visit",
      githubStripPrefix: "Live code & active deployments:",
      githubStripText:
        "7 shipped production platforms + 21 public repositories on GitHub.",
    },
    velocityRows: [
      "WEB APPS & SAAS · ARTIFICIAL INTELLIGENCE · ANDROID & IOS · NEXT.JS · SUPABASE",
      "WORLDWIDE CLIENTS (US · CA · EU · LATAM) · N8N AUTOMATION · WHATSAPP API · 5.0★ FIVERR",
    ] as [string, string],
    services: {
      heading: "What I build to grow your business.",
      subtitle:
        "One dedicated full-stack engineer from interface design and database architecture to AI integration, payments, and production launch — with fixed written pricing.",
      ctaTop: "Request a custom quote",
      showDeliverables: "View included deliverables",
      hideDeliverables: "Hide deliverables",
      quoteBtn: "Get a quote",
    },
    process: {
      heading: "Async written workflow built for any time zone.",
      subtitle:
        "Clear milestones, a live preview link from week one, concise written updates at every step, and 100% ownership of your code and accounts.",
      rescueBadge: "Rescue & production launch",
      rescueTitle:
        "Stuck with a half-built or buggy app? Let's get it launched.",
      rescueDesc:
        "I audit existing codebases, fix critical frontend, backend, and database bugs, and ship a stable, fast version live on your domain.",
      rescueCta: "Review my current project",
      rescueWa:
        "Hi Max, I already have a project in progress and need help finishing it or fixing bugs.",
    },
    proof: {
      heading: "5.0★ on Fiverr & hackathon recognition.",
      subtitle:
        "Verified public reviews from repeat clients across the United States, Canada, and Spain — plus Finalist recognition at Talent Land 2026.",
      fiverrCta: "View 5.0★ Fiverr profile",
      verifiedLabel: "Verified on Fiverr",
      certTag: "Talent Land México 2026",
      certTitle: "Finalist — Salud Digna Track",
      certDesc: "Genius Arena Hackathon · Capital One · Expo Santa Fe, CDMX.",
      fiverrCardTag: "Fiverr Level 1 · 100% 5★",
      fiverrCardTitle: "8 out of 8 five-star deliveries",
      fiverrCardDesc:
        "5.0 Communication · 5.0 Delivery quality · 5.0 Value.",
    },
    stack: {
      heading: "Production-proven tech stack.",
      subtitle:
        "Modern, fast, maintainable tools chosen to scale cleanly without fragile dependencies.",
      fullStackBtn: "Explore full stack",
      cvBtn: "View resume",
      faqHeading: "Clear answers before we start.",
    },
    contact: {
      sameDay: "Same-day written response",
      heading: "Tell me what you're building and get a fixed written quote.",
      subtitle:
        "Working remotely with international clients across time zones. Reach out on WhatsApp, email, or Fiverr for clear scope, milestones, and fixed pricing.",
      emailLabel: "Email",
      step1: "1. What are you looking to build?",
      step2: "2. What is your target timeline?",
      step3: "3. Short brief (optional)",
      placeholder:
        "E.g. I need a SaaS booking platform with Stripe payments, user roles, and an admin dashboard...",
      waBtn: "Send via WhatsApp",
      mailBtn: "Send via email",
      projectTypes: [
        "Web App / AI SaaS",
        "AI Agent / WhatsApp / n8n",
        "Android & iOS Mobile App",
        "Business Website / Landing",
        "Bug Fixes & Maintenance",
      ],
      timelines: [
        "As soon as possible (2–4 weeks)",
        "Within 1 to 2 months",
        "Exploring / budgeting",
      ],
      buildMsg: (type: string, timeline: string, notes: string) => {
        const base = `Hi Max, I saw your portfolio at maxitodev.com and I'd like a written quote.\n\n• Project type: ${type}\n• Target timeline: ${timeline}`
        return notes.trim() ? `${base}\n• Details: ${notes.trim()}` : base
      },
      mailSubject: (type: string) => `Project quote: ${type}`,
    },
    footer: {
      bio: "Max Uriel Sánchez Díaz — Full-Stack & AI Developer partnering with international clients across the US, Canada, Spain, Mexico, and worldwide.",
      navTitle: "Navigation",
      casesTitle: "Production cases",
      profilesTitle: "Profiles",
      rights: "All rights reserved.",
      globalStamp: "International remote studio · US · CA · ES · MX",
    },
    dock: {
      home: "Home",
      projects: "Projects",
      stack: "Stack",
      quote: "Quote",
    },
  },
} as const

export const EN_PROJECTS: Record<
  string,
  {
    country: string
    tagline: string
    summary: string
    highlights: string[]
  }
> = {
  triaestalvi: {
    country: "Spain",
    tagline: "Multi-language electricity & gas bill analysis platform",
    summary:
      "Full-stack web platform helping households in Spain analyze utility bills, compare real tariffs, and track accumulated savings in a 100% digital dashboard.",
    highlights: [
      "Native 3-language support (Catalan, Spanish & English)",
      "Interactive savings projection dashboard for electricity & gas",
      "100% digital flow with zero intrusive sales calls",
    ],
  },
  salzoom: {
    country: "United States · Global",
    tagline: "Real-time AI salsa concierge & WhatsApp Business API",
    summary:
      "Bilingual international web platform (EN/ES) powered by a real-time AI concierge to discover salsa socials, classes, concerts, and congresses in any city worldwide.",
    highlights: [
      "Real-time AI dance concierge connected to live global events",
      "Official WhatsApp Business API & conversational workflows",
      "Bilingual EN/ES platform with technical SEO & ongoing delivery",
    ],
  },
  contiggo: {
    country: "Mexico",
    tagline: "Online therapy platform with verified psychologists",
    summary:
      "End-to-end web platform connecting patients with verified therapists: specialty search, session scheduling, integrated payments, and video sessions.",
    highlights: [
      "Verified specialist directory with clinical specialty filters",
      "Booking flow, integrated Stripe payments & video sessions",
      "Trust-first UX/UI built for mobile & desktop conversion",
    ],
  },
  rilo: {
    country: "Mexico",
    tagline: "Native Android & iOS local services marketplace app",
    summary:
      "Mobile professional network for local service providers: create profiles, publish work, discover nearby talent by neighborhood, connect, and build verified reputation.",
    highlights: [
      "Single React Native (Expo) codebase compiled for Android & iOS",
      "Privacy by design: neighborhood-level matching without exact addresses",
      "Supabase backend with RLS policies, Jest & pgTAP automated tests",
    ],
  },
  elementio: {
    country: "Mexico & LATAM",
    tagline: "High-converting B2B website for an AI & automation consultancy",
    summary:
      "Fast Next.js corporate presence translating complex AI strategy, data, and automation offerings into booked executive diagnostic sessions.",
    highlights: [
      "Conversion-focused B2B architecture for diagnostic bookings",
      "Integrated Sanity Studio CMS for effortless content publishing",
      "Technical SEO, rapid page loads & sleek responsive polish",
    ],
  },
  moduagora: {
    country: "Spain",
    tagline: "Custom architectural website for modular timber homes in Spain",
    summary:
      "Editorial commercial website crafted for a Spanish modular architecture firm, built to qualify high-value leads through plot feasibility studies.",
    highlights: [
      "Bespoke editorial layout showcasing real wooden architecture",
      "Dedicated plot feasibility lead-capture flow",
      "Structured SEO blog and FAQs targeting organic traffic in Spain",
    ],
  },
  repasito: {
    country: "Mexico",
    tagline: "Daily university exam-prep web app powered by an AI tutor",
    summary:
      "EdTech web application enabling students to practice daily for university admission exams with instant step-by-step explanations from an AI tutor.",
    highlights: [
      "Daily practice tracks tailored to major university entrance exams",
      "Integrated AI tutor delivering instant clear explanations",
      "Distraction-free mobile-first learning experience",
    ],
  },
}

export const EN_SERVICES: Record<
  string,
  {
    title: string
    subtitle: string
    description: string
    deliverables: string[]
    timeline: string
    whatsappPrompt: string
  }
> = {
  "web-saas": {
    title: "Full-Stack Web Apps & AI SaaS",
    subtitle: "MVPs, custom platforms, and admin dashboards",
    description:
      "End-to-end product engineering: modern UI, authentication, database architecture, role-based access, Stripe/PayPal/MercadoPago billing, AI capabilities, and production deployment.",
    deliverables: [
      "Full-stack architecture with Next.js, TypeScript & Supabase/PostgreSQL",
      "Admin dashboard, user roles & real business workflows",
      "Online payments, transactional emails & Vercel/Cloud deployment",
      "100% source code ownership in your repository + handover docs",
    ],
    timeline: "2 to 6 weeks",
    whatsappPrompt:
      "Hi Max, I'd like a written quote for a Full-Stack Web App / AI SaaS.",
  },
  "ai-automation": {
    title: "AI Agents & 24/7 Automation",
    subtitle: "Smart chatbots, WhatsApp Business, n8n & CRM sync",
    description:
      "Automate customer support, lead qualification, and repetitive ops by connecting AI models with your real knowledge base (RAG), WhatsApp Cloud API, email, and CRMs like Zoho.",
    deliverables: [
      "Conversational assistants grounded in your business docs (RAG)",
      "Official WhatsApp Business integration (Meta Cloud API)",
      "Automated n8n workflows, webhooks & live CRM synchronization",
      "Control dashboard, analytics & clean human handoff rules",
    ],
    timeline: "1 to 3 weeks",
    whatsappPrompt:
      "Hi Max, I'd like a written quote for an AI Agent or business automation.",
  },
  "mobile-apps": {
    title: "Android & iOS Mobile Apps",
    subtitle: "Smooth native apps from a single codebase",
    description:
      "Cross-platform native mobile apps built with React Native and Expo: secure login, real-time database, push notifications, payments, and store-ready builds.",
    deliverables: [
      "Android + iOS app built with React Native (Expo Router) & TypeScript",
      "Email/social auth, user profiles & Supabase cloud backend",
      "Web admin panel & installable preview builds from week one",
      "Technical preparation for Google Play & App Store submission",
    ],
    timeline: "4 to 8 weeks",
    whatsappPrompt:
      "Hi Max, I'd like a written quote for an Android & iOS Mobile App.",
  },
  "business-web": {
    title: "Business Websites & Landing Pages",
    subtitle: "Custom design, real speed & technical SEO",
    description:
      "Turn your digital presence into a client acquisition engine: bespoke design, fluid motion, rapid Core Web Vitals, and structured SEO that ranks and converts.",
    deliverables: [
      "Custom visual design (zero generic templates) 100% responsive",
      "Full technical SEO: metadata, JSON-LD, sitemap & speed tuning",
      "Optional Sanity CMS so your team publishes content without code",
      "Direct integration with WhatsApp, lead forms & analytics",
    ],
    timeline: "1 to 3 weeks",
    whatsappPrompt:
      "Hi Max, I'd like a written quote for a Business Website or Landing Page.",
  },
}

export const EN_PROCESS = [
  {
    step: "01",
    title: "Written proposal & fixed quote",
    description:
      "Share your goals via WhatsApp, email, or Fiverr. I review the details and send a clear written proposal with exact scope, milestones, and fixed pricing.",
  },
  {
    step: "02",
    title: "Live test link from week one",
    description:
      "Never wait weeks in the dark. From the first days you get a live staging URL (Vercel / installable mobile build) to test real progress on desktop and mobile.",
  },
  {
    step: "03",
    title: "Clear async written updates",
    description:
      "Every milestone arrives with a concise written summary of what was shipped and what's next — review and approve on your own schedule across any time zone.",
  },
  {
    step: "04",
    title: "Production launch & 100% code",
    description:
      "We launch on your domain and infrastructure with full repository ownership, clear documentation, and optional monthly maintenance.",
  },
] as const

export const EN_STACK_META: Record<
  string,
  {
    label: string
    description: string
    details: Record<string, string>
  }
> = {
  frontend: {
    label: "Frontend & Mobile",
    description:
      "Fast, accessible interfaces with polished motion across web and mobile.",
    details: {
      "Next.js": "App Router, SSR, SSG & technical SEO",
      React: "Scalable component & state architecture",
      "React Native + Expo": "Native Android & iOS applications",
      TypeScript: "Strict end-to-end type safety",
      "Tailwind CSS": "Consistent, responsive design systems",
      "GSAP & Figma": "Fluid animations & pixel-faithful builds",
    },
  },
  backend: {
    label: "Backend & Data",
    description:
      "Secure APIs, relational/NoSQL databases, and scalable architecture.",
    details: {
      "Supabase & PostgreSQL": "Auth, RLS policies, migrations & realtime",
      "Node.js & Express": "REST services & webhook backends",
      "Python & FastAPI": "Microservices & AI processing pipelines",
      "MongoDB & MySQL": "Data modeling & optimized queries",
      "Sanity CMS": "Structured content editing for teams",
      "OAuth & JWT": "Secure authentication & role permissions",
    },
  },
  ai: {
    label: "AI & Automation",
    description:
      "Practical AI integrations connected to real business operations.",
    details: {
      "OpenAI & Claude": "Assistants, structured extraction & generation",
      "LangChain & RAG": "Answers grounded in your real documents",
      n8n: "Workflow orchestration & process automation",
      "WhatsApp / Meta API": "24/7 WhatsApp Business AI agents",
      "Zoho CRM": "Automated lead capture & pipeline sync",
      "Make & Zapier": "Rapid multi-app workflow connections",
    },
  },
  cloud: {
    label: "Payments & Cloud",
    description:
      "Production billing, reliable cloud infrastructure & continuous delivery.",
    details: {
      Stripe: "Subscriptions, one-off checkouts & webhooks",
      "MercadoPago & PayPal": "International & LATAM payment rails",
      Vercel: "Preview links per branch & global edge",
      "Google Cloud & AWS": "Cloud infrastructure, storage & servers",
      "Docker & Linux": "Containers & Ubuntu server operations",
      "Git & GitHub": "Clean workflows & documented handovers",
    },
  },
}

export const EN_FAQS = [
  {
    q: "How do I start and get a quote for my project?",
    a: "Send me a message on WhatsApp, email, or Fiverr describing what you want to build, who it's for, and any references you have. I reply the same day with targeted questions and a fixed written proposal.",
  },
  {
    q: "Do I get 100% ownership of the source code and accounts?",
    a: "Yes, 100%. Everything is built under your full ownership: GitHub repository, domain, database, and third-party accounts stay under your control from day one.",
  },
  {
    q: "How do we collaborate smoothly across different time zones?",
    a: "From week one you get a live staging URL (Vercel or mobile build) paired with clear written summaries at each milestone. You can test and send written feedback whenever it fits your schedule — no unnecessary meetings.",
  },
  {
    q: "Do you offer ongoing maintenance after launch?",
    a: "Yes. I offer optional monthly maintenance plans for updates, monitoring, backups, and continuous improvements — or your own team can take over seamlessly using the handover documentation.",
  },
] as const

export function getReviewCountryEn(country: string): string {
  switch (country) {
    case "Estados Unidos":
      return "United States"
    case "Canadá":
      return "Canada"
    case "España":
      return "Spain"
    case "México":
      return "Mexico"
    default:
      return country
  }
}

export function getReviewTagEn(tag: string): string {
  switch (tag) {
    case "Colaboración continua":
      return "Ongoing collaboration"
    case "Sitio web a medida":
      return "Custom website"
    case "Aplicación Full-Stack":
      return "Full-Stack web app"
    default:
      return tag
  }
}

export function getCopy(lang: Lang) {
  return UI_COPY[lang]
}
