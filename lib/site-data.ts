import type { TechIconKey } from "@/components/tech-icons"

export const SITE_INFO = {
  brand: "MaxitoDev",
  fullName: "Max Uriel Sánchez Díaz",
  role: "Desarrollador Full-Stack & IA",
  location: "Ciudad de México, México",
  availability: "Disponible para proyectos · Remoto",
  url: "https://maxitodev.com",
  email: "contacto@maxitodev.com",
  phoneDisplay: "+52 55 6060 6915",
  whatsappNumber: "5215560606915",
  links: {
    fiverr: "https://www.fiverr.com/maxitodev",
    linkedin: "https://www.linkedin.com/in/maxitodev/",
    github: "https://github.com/maxitodev",
    whatsapp:
      "https://wa.me/5215560606915?text=Hola%20Max%2C%20vi%20tu%20portafolio%20en%20maxitodev.com%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto.",
  },
  stats: [
    { value: "5.0★", label: "Calificación en Fiverr (Level 1)" },
    { value: "4 países", label: "Clientes en MX, ES, EE. UU. y CA" },
    { value: "1,260+", label: "Contribuciones anuales en GitHub" },
    { value: "100%", label: "Propiedad del código para el cliente" },
  ],
} as const

export type ProjectCategory =
  | "Plataforma Web"
  | "App Móvil"
  | "Sitio Corporativo"
  | "IA & Productos"

export interface ProjectItem {
  slug: string
  name: string
  domain: string
  url: string
  category: ProjectCategory
  country: string
  year: string
  tagline: string
  summary: string
  challenge: string
  solution: string
  highlights: string[]
  stack: string[]
  heroImage: string
  fullImage: string
  fullWidth: number
  fullHeight: number
  mobileImage: string
  mobileWidth: number
  mobileHeight: number
  isPrimaryMobile?: boolean
  accent: string
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "triaestalvi",
    name: "Tria Estalvi",
    domain: "triaestalvi.com",
    url: "https://www.triaestalvi.com/",
    category: "Plataforma Web",
    country: "España",
    year: "2026",
    tagline: "Plataforma multiidioma de análisis de facturas de luz y gas",
    summary:
      "Aplicación web full-stack que ayuda a hogares en España a recuperar el control de su gasto energético: analiza facturas, compara tarifas reales y muestra el ahorro acumulado en un dashboard 100% digital.",
    challenge:
      "El mercado energético en España depende de llamadas comerciales agresivas y comparadores confusos. El cliente necesitaba una plataforma confiable, rápida y disponible en catalán, español e inglés.",
    solution:
      "Diseñé y construí la plataforma web completa con arquitectura multiidioma (CA, ES, EN), flujo guiado de análisis de facturas, panel privado de usuario con visualización de ahorro acumulado y mantenimiento evolutivo continuo.",
    highlights: [
      "Soporte nativo en 3 idiomas (Catalán, Español e Inglés)",
      "Dashboard interactivo con proyección de ahorro en luz y gas",
      "Flujo 100% digital sin llamadas comerciales intrusivas",
      "Despliegue optimizado en producción con mantenimiento mensual",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "i18n"],
    heroImage: "/portfolio/triaestalvi-hero.webp",
    fullImage: "/portfolio/triaestalvi-full.webp",
    fullWidth: 1200,
    fullHeight: 3663,
    mobileImage: "/portfolio/triaestalvi-mobile.webp",
    mobileWidth: 520,
    mobileHeight: 8232,
    accent: "#1D4ED8",
  },
  {
    slug: "salzoom",
    name: "SalZOOM 360",
    domain: "salzoom.com",
    url: "https://salzoom.com/",
    category: "IA & Productos",
    country: "Estados Unidos · Global",
    year: "2026",
    tagline: "Concierge global de salsa impulsado por IA y WhatsApp API",
    summary:
      "Plataforma internacional bilingüe (EN/ES) con concierge de inteligencia artificial en tiempo real para descubrir eventos, clases, sociales y congresos de salsa en cualquier ciudad del mundo.",
    challenge:
      "Conectar datos en vivo de eventos y lugares a nivel global con respuestas conversacionales rápidas en web y WhatsApp, logrando una experiencia bilingüe fluida y posicionamiento SEO técnico.",
    solution:
      "Participé en el desarrollo del concierge inteligente con IA, integración de API y canal WhatsApp Business, optimización SEO técnica y evolución continua de la experiencia web para usuarios globales.",
    highlights: [
      "Concierge con IA en tiempo real conectado a eventos y lugares globales",
      "Integración con WhatsApp Business API y flujos conversacionales",
      "Experiencia bilingüe (Inglés y Español) orientada a audiencia internacional",
      "Optimización de rendimiento y SEO técnico en producción",
    ],
    stack: ["Next.js", "TypeScript", "OpenAI", "WhatsApp API", "Tailwind CSS", "SEO Técnico"],
    heroImage: "/portfolio/salzoom-hero.webp",
    fullImage: "/portfolio/salzoom-full.webp",
    fullWidth: 1200,
    fullHeight: 8455,
    mobileImage: "/portfolio/salzoom-mobile.webp",
    mobileWidth: 520,
    mobileHeight: 12389,
    accent: "#EC4899",
  },
  {
    slug: "contiggo",
    name: "Contiggo",
    domain: "contiggo.app",
    url: "https://www.contiggo.app/",
    category: "Plataforma Web",
    country: "México",
    year: "2026",
    tagline: "Plataforma de terapia en línea con psicólogos verificados",
    summary:
      "Producto web integral que conecta pacientes con psicólogos verificados: exploración de perfiles por especialidad, agenda de sesiones, pasarela de pagos integrada y toma de terapia por videollamada.",
    challenge:
      "Lanzar un MVP clínico-digital sólido desde cero con experiencia empática, verificación de especialistas, pagos seguros y reservas sin fricción tanto en móvil como en escritorio.",
    solution:
      "Desarrollé la arquitectura full-stack de la plataforma y el sistema UX/UI: catálogo filtrable de psicólogos, gestión de disponibilidad y citas, flujo de pago integrado y panel operativo para el equipo.",
    highlights: [
      "Catálogo de psicólogos verificados con filtros por enfoque",
      "Sistema de reservas, pagos integrados y videollamada",
      "Diseño UX/UI limpio enfocado en confianza y conversión",
      "Arquitectura preparada para analítica y campañas de adquisición",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Tailwind CSS", "PostgreSQL"],
    heroImage: "/portfolio/contiggo-hero.webp",
    fullImage: "/portfolio/contiggo-full.webp",
    fullWidth: 1200,
    fullHeight: 3562,
    mobileImage: "/portfolio/contiggo-mobile.webp",
    mobileWidth: 520,
    mobileHeight: 8476,
    accent: "#2F7D4E",
  },
  {
    slug: "rilo",
    name: "Rilo",
    domain: "riloinc.com",
    url: "https://www.riloinc.com/",
    category: "App Móvil",
    country: "México",
    year: "2026",
    tagline: "App móvil nativa para Android e iOS de servicios locales",
    summary:
      "Red profesional móvil para la economía de servicios locales en México: permite crear perfil, publicar trabajos, descubrir prestadores cercanos por colonia, conectar y construir reputación verificable.",
    challenge:
      "Construir un MVP nativo confiable para Android e iOS con privacidad estricta de ubicación (solo por colonia, sin coordenadas exactas), autenticación con Google, base relacional segura y capacidades de IA.",
    solution:
      "Desarrollé la app nativa multiplataforma con React Native (Expo SDK y Expo Router), TypeScript estricto, Supabase con migraciones versionadas y pruebas automatizadas con Jest y pgTAP.",
    highlights: [
      "Compilación nativa para Android e iOS desde un solo código base",
      "Privacidad por diseño: ubicación por colonia sin exponer domicilios",
      "Backend en Supabase con políticas RLS y pruebas automatizadas",
      "Integración de funciones inteligentes para perfiles y descubrimiento",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "OpenAI"],
    heroImage: "/portfolio/rilo-hero.webp",
    fullImage: "/portfolio/rilo-full.webp",
    fullWidth: 1200,
    fullHeight: 750,
    mobileImage: "/portfolio/rilo-mobile.webp",
    mobileWidth: 520,
    mobileHeight: 1317,
    isPrimaryMobile: true,
    accent: "#0D9488",
  },
  {
    slug: "elementio",
    name: "Elementio",
    domain: "elementio.mx",
    url: "https://elementio.mx/",
    category: "Sitio Corporativo",
    country: "México y LATAM",
    year: "2026",
    tagline: "Sitio corporativo para consultora de IA y automatización",
    summary:
      "Presencia digital de alto rendimiento para una consultora B2B de optimización digital, datos e inteligencia artificial que traduce una oferta técnica compleja en diagnósticos agendados.",
    challenge:
      "Explicar servicios avanzados de estrategia de IA, automatización y datos con claridad ejecutiva, logrando velocidad sobresaliente, SEO técnico impecable y contenido autogestionable.",
    solution:
      "Construí el sitio en Next.js con arquitectura orientada a conversión, Sanity Studio como CMS para el equipo de marketing, estructura clara de servicios/metodología/sectores y blog optimizado para buscadores.",
    highlights: [
      "Estructura B2B orientada a agendar sesiones de diagnóstico",
      "CMS integrado con Sanity Studio para publicar artículos sin código",
      "SEO técnico, tiempos de carga rápidos y diseño 100% responsive",
      "Identidad sobria alineada a clientes corporativos en México y LATAM",
    ],
    stack: ["Next.js", "TypeScript", "Sanity CMS", "Tailwind CSS", "SEO Técnico"],
    heroImage: "/portfolio/elementio-hero.webp",
    fullImage: "/portfolio/elementio-full.webp",
    fullWidth: 1200,
    fullHeight: 4893,
    mobileImage: "/portfolio/elementio-mobile.webp",
    mobileWidth: 520,
    mobileHeight: 12673,
    accent: "#1E293B",
  },
  {
    slug: "moduagora",
    name: "ModuÁgora",
    domain: "moduagora.es",
    url: "https://www.moduagora.es/",
    category: "Sitio Corporativo",
    country: "España",
    year: "2026",
    tagline: "Arquitectura de casas modulares en madera en España",
    summary:
      "Sitio web editorial y comercial diseñado a medida para una firma española de viviendas modulares personalizadas, enfocado en cualificar clientes mediante estudios de viabilidad de parcela.",
    challenge:
      "Diferenciar una propuesta arquitectónica de alto valor frente a catálogos prefabricados genéricos, capturando leads cualificados interesados en construir su vivienda.",
    solution:
      "Diseñé y desarrollé un sitio a medida con narrativa arquitectónica, sección de sistema constructivo, catálogo visual de inspiración real, blog SEO y formulario de estudio de viabilidad.",
    highlights: [
      "Diseño a medida con jerarquía editorial y fotografía arquitectónica",
      "Flujo dedicado de captación para estudios de viabilidad de parcela",
      "Blog y preguntas frecuentes estructurados para SEO orgánico en España",
      "Rendimiento ágil en móvil y escritorio",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO Técnico"],
    heroImage: "/portfolio/moduagora-hero.webp",
    fullImage: "/portfolio/moduagora-full.webp",
    fullWidth: 1200,
    fullHeight: 5442,
    mobileImage: "/portfolio/moduagora-mobile.webp",
    mobileWidth: 520,
    mobileHeight: 14967,
    accent: "#D97706",
  },
  {
    slug: "repasito",
    name: "Repasito",
    domain: "repasito.mx",
    url: "https://repasito.mx/",
    category: "IA & Productos",
    country: "México",
    year: "2026",
    tagline: "Aplicación web de práctica universitaria con tutor de IA",
    summary:
      "Plataforma educativa diseñada para que aspirantes practiquen todos los días rumbo a sus exámenes de admisión universitaria, con explicaciones inmediatas asistidas por inteligencia artificial.",
    challenge:
      "Crear una experiencia de estudio diaria ligera, sin fricción desde el celular y con retroalimentación clara que mantenga el hábito del estudiante.",
    solution:
      "Construí la aplicación web con flujo rápido de reactivos diarios, seguimiento del progreso y un tutor de IA integrado que explica cada respuesta paso a paso.",
    highlights: [
      "Práctica diaria enfocada en exámenes de admisión (UNAM, IPN y más)",
      "Tutor impulsado por IA con explicaciones claras al instante",
      "Interfaz limpia sin distracciones optimizada para móvil",
      "Arquitectura escalable lista para miles de sesiones concurrentes",
    ],
    stack: ["Next.js", "React", "TypeScript", "OpenAI API", "Tailwind CSS", "Supabase"],
    heroImage: "/portfolio/repasito-hero.webp",
    fullImage: "/portfolio/repasito-full.webp",
    fullWidth: 1200,
    fullHeight: 2649,
    mobileImage: "/portfolio/repasito-mobile.webp",
    mobileWidth: 520,
    mobileHeight: 5379,
    accent: "#CA8A04",
  },
]

export interface ServiceItem {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  deliverables: string[]
  stack: string[]
  timeline: string
  image: string
  imageAlt: string
  whatsappPrompt: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web-saas",
    number: "01",
    title: "Aplicaciones Web & SaaS con IA",
    subtitle: "MVPs, plataformas a medida y paneles administrativos",
    description:
      "Construyo el producto completo de principio a fin: interfaz moderna, autenticación, base de datos, roles, pasarelas de pago (Stripe, PayPal, MercadoPago), funciones de IA y despliegue en producción.",
    deliverables: [
      "Arquitectura full-stack en Next.js, TypeScript y Supabase/PostgreSQL",
      "Dashboard administrativo, roles de usuario y flujos de negocio",
      "Pagos en línea, correos transaccionales y despliegue en Vercel/Cloud",
      "100% del código fuente en tu repositorio + documentación de uso",
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Stripe", "OpenAI"],
    timeline: "2 a 6 semanas según alcance",
    image: "/services-v2/web-saas-ai.webp",
    imageAlt: "Desarrollo de aplicaciones web Full-Stack y SaaS con IA",
    whatsappPrompt:
      "Hola Max, me interesa cotizar una Aplicación Web / SaaS con IA.",
  },
  {
    id: "ai-automation",
    number: "02",
    title: "Agentes de IA & Automatización 24/7",
    subtitle: "Chatbots inteligentes, WhatsApp Business, n8n y CRM",
    description:
      "Automatizo atención a clientes, calificación de leads y procesos repetitivos conectando modelos de IA con tus documentos (RAG), WhatsApp API, correo y CRM como Zoho o HubSpot.",
    deliverables: [
      "Asistentes conversacionales con conocimiento real de tu negocio (RAG)",
      "Integración oficial con WhatsApp Business (Meta Cloud API)",
      "Flujos automatizados en n8n, webhooks y sincronización con CRM",
      "Panel de control, métricas y handoff controlado a equipo humano",
    ],
    stack: ["OpenAI", "LangChain", "RAG", "n8n", "WhatsApp API", "FastAPI"],
    timeline: "1 a 3 semanas",
    image: "/services-v2/ai-agents-whatsapp.webp",
    imageAlt: "Agentes de IA y chatbots 24/7 conectados a WhatsApp y CRM",
    whatsappPrompt:
      "Hola Max, quiero cotizar un Agente de IA o automatización para mi negocio.",
  },
  {
    id: "mobile-apps",
    number: "03",
    title: "Apps Móviles Android & iOS",
    subtitle: "Experiencias nativas fluidas desde un solo código base",
    description:
      "Desarrollo aplicaciones móviles para Android e iOS con React Native y Expo: login seguro, base de datos en tiempo real, notificaciones push, pagos y preparación para tiendas.",
    deliverables: [
      "App multiplataforma Android + iOS en React Native (Expo Router)",
      "Autenticación social/correo, perfiles y almacenamiento en Supabase",
      "Panel web de administración y builds de prueba instalables",
      "Preparación técnica para publicación en Google Play y App Store",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL"],
    timeline: "4 a 8 semanas",
    image: "/services-v2/mobile-apps.webp",
    imageAlt: "Desarrollo de aplicaciones móviles Android e iOS con React Native",
    whatsappPrompt:
      "Hola Max, me gustaría cotizar una App Móvil para Android e iOS.",
  },
  {
    id: "business-web",
    number: "04",
    title: "Sitios Web Corporativos & Landing Pages",
    subtitle: "Diseño a medida, velocidad real y SEO técnico",
    description:
      "Transformo la presencia digital de tu empresa en una herramienta comercial: diseño limpio y memorable, animaciones fluidas, carga ultrarrápida y arquitectura SEO que posiciona y genera prospectos.",
    deliverables: [
      "Diseño personalizado (cero plantillas genéricas) 100% responsive",
      "SEO técnico completo: metadatos, JSON-LD, sitemap y Core Web Vitals",
      "CMS autogestionable (Sanity) si necesitas blog o catálogo editable",
      "Integración directa con WhatsApp, formularios y analítica",
    ],
    stack: ["Next.js", "Tailwind CSS", "GSAP", "Sanity CMS", "SEO Técnico"],
    timeline: "1 a 3 semanas",
    image: "/services-v2/business-website.webp",
    imageAlt: "Rediseño de sitios web corporativos y landing pages de alta conversión",
    whatsappPrompt:
      "Hola Max, necesito cotizar un Sitio Web Corporativo o Landing Page.",
  },
]

export const PROCESS_STEPS = [
  {
    step: "01",
    icon: "file" as const,
    title: "Propuesta escrita y precio fijo",
    description:
      "Me cuentas tu proyecto por WhatsApp, correo o Fiverr. Analizo los requerimientos y te entrego una cotización formal por escrito con alcance exacto, hitos y costo cerrado sin sorpresas.",
  },
  {
    step: "02",
    icon: "globe" as const,
    title: "Enlace de prueba desde la semana 1",
    description:
      "Nada de esperar semanas a ciegas. Desde los primeros días tienes un enlace en vivo (Vercel / build de prueba) donde puedes probar avances reales en tu computadora y celular.",
  },
  {
    step: "03",
    icon: "message" as const,
    title: "Avances claros y comunicación directa",
    description:
      "Cada hito se entrega con un resumen escrito conciso de lo construido y lo que sigue, permitiéndote revisar a tu ritmo y aprobar cada etapa sin perder horas en juntas innecesarias.",
  },
  {
    step: "04",
    icon: "rocket" as const,
    title: "Lanzamiento y 100% del código",
    description:
      "Publicamos en tu dominio e infraestructura, entregándote el repositorio completo, documentación clara y opción de mantenimiento mensual si quieres respaldo continuo.",
  },
] as const

export const REVIEWS = [
  {
    author: "cocinadigi",
    country: "Estados Unidos",
    countryCode: "US",
    tag: "Colaboración continua",
    rating: 5,
    quoteEs:
      "Max entregó un trabajo sobresaliente en nuestra aplicación web. Su dominio técnico, comunicación y atención al detalle fueron excepcionales de principio a fin. Entendió nuestra visión de inmediato y superó expectativas en velocidad y calidad. Un desarrollador full-stack de clase mundial.",
    quoteOriginal:
      "Max delivered outstanding work on our web app. His technical expertise, communication, and attention to detail were exceptional from start to finish. Truly a world-class full-stack developer. Highly recommended.",
  },
  {
    author: "israelmartin386",
    country: "Canadá",
    countryCode: "CA",
    tag: "Sitio web a medida",
    rating: 5,
    quoteEs:
      "Fue increíble entendiendo exactamente lo que necesitaba aunque yo no soy programador, e hizo mucho más de lo esperado.",
    quoteOriginal:
      "He was amazing understanding my need although I'm a non-coder and did more than expected.",
  },
  {
    author: "cocinadigi",
    country: "Estados Unidos",
    countryCode: "US",
    tag: "Colaboración continua",
    rating: 5,
    quoteEs: "Excelente trabajo. Max ya es parte de nuestro equipo.",
    quoteOriginal: "Excellent work. Max is already part of our team.",
  },
  {
    author: "jcmarktz",
    country: "España",
    countryCode: "ES",
    tag: "Aplicación Full-Stack",
    rating: 5,
    quoteEs: "Seguiré trabajando con él, eso es todo lo que puedo decir.",
    quoteOriginal: "I will continue working with him, that's all I can say :)",
  },
] as const

export const FIVERR_PROOF_IMAGE = "/portfolio/fiverr-reviews-proof.webp"

export const RECOGNITION = {
  title: "Finalista — Track Salud Digna",
  event: "Genius Arena Hackathon · Talent Land México 2026",
  issuer: "Presentado por Capital One · Talent Network México",
  date: "Abril 2026 · Expo Santa Fe, Ciudad de México",
  description:
    "Reconocimiento como finalista en el track de Salud Digna durante el mayor encuentro de tecnología, emprendimiento y cultura digital en México, construyendo una solución funcional bajo presión de tiempo.",
  image: "/portfolio/talent-land-2026.webp",
} as const

export interface StackCategoryItem {
  name: string
  detail: string
  iconKey: TechIconKey
  secondaryIconKey?: TechIconKey
}

export interface StackCategory {
  id: string
  label: string
  description: string
  items: StackCategoryItem[]
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "frontend",
    label: "Frontend & Móvil",
    description:
      "Interfaces rápidas, accesibles y con microinteracciones cuidadas en web y móvil.",
    items: [
      { name: "Next.js", detail: "App Router, SSR, SSG y SEO técnico", iconKey: "nextjs" },
      { name: "React", detail: "Arquitectura de componentes y estado", iconKey: "react" },
      { name: "React Native + Expo", detail: "Apps nativas Android e iOS", iconKey: "react", secondaryIconKey: "expo" },
      { name: "TypeScript", detail: "Tipado estricto de extremo a extremo", iconKey: "typescript" },
      { name: "Tailwind CSS", detail: "Sistemas de diseño consistentes", iconKey: "tailwind" },
      { name: "GSAP & Figma", detail: "Animaciones fluidas y diseño fiel", iconKey: "gsap", secondaryIconKey: "figma" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Datos",
    description:
      "APIs seguras, bases de datos relacionales/NoSQL y arquitectura preparada para crecer.",
    items: [
      { name: "Supabase & PostgreSQL", detail: "Auth, RLS, migraciones y realtime", iconKey: "supabase", secondaryIconKey: "postgresql" },
      { name: "Node.js & Express", detail: "Servicios REST y webhooks", iconKey: "nodejs", secondaryIconKey: "express" },
      { name: "Python & FastAPI", detail: "Microservicios y pipelines de IA", iconKey: "python", secondaryIconKey: "fastapi" },
      { name: "MongoDB & MySQL", detail: "Modelado y consultas optimizadas", iconKey: "mongodb", secondaryIconKey: "mysql" },
      { name: "Sanity CMS", detail: "Gestión de contenidos para marketing", iconKey: "sanity" },
      { name: "OAuth & JWT", detail: "Sesiones seguras y control por roles", iconKey: "jwt" },
    ],
  },
  {
    id: "ai",
    label: "IA & Automatización",
    description:
      "Integración práctica de inteligencia artificial conectada a operaciones reales.",
    items: [
      { name: "OpenAI & Claude", detail: "Asistentes, extracción y generación", iconKey: "openai", secondaryIconKey: "claude" },
      { name: "LangChain & RAG", detail: "Respuestas basadas en documentos reales", iconKey: "langchain" },
      { name: "n8n", detail: "Orquestación de flujos y automatización", iconKey: "n8n" },
      { name: "WhatsApp / Meta API", detail: "Agentes 24/7 en WhatsApp Business", iconKey: "whatsapp", secondaryIconKey: "meta" },
      { name: "Zoho CRM", detail: "Captura automática y seguimiento de leads", iconKey: "zoho" },
      { name: "Make & Zapier", detail: "Conexión ágil entre sistemas externos", iconKey: "make", secondaryIconKey: "zapier" },
    ],
  },
  {
    id: "cloud",
    label: "Pagos & Cloud",
    description:
      "Cobros en producción, despliegue confiable y monitoreo continuo.",
    items: [
      { name: "Stripe", detail: "Suscripciones, pagos únicos y webhooks", iconKey: "stripe" },
      { name: "MercadoPago & PayPal", detail: "Cobros en México y LATAM", iconKey: "mercadopago", secondaryIconKey: "paypal" },
      { name: "Vercel", detail: "Previews por rama y despliegue global", iconKey: "vercel" },
      { name: "Google Cloud & AWS", detail: "Infraestructura, storage y servidores", iconKey: "googlecloud", secondaryIconKey: "aws" },
      { name: "Docker & Linux", detail: "Contenedores y administración Ubuntu", iconKey: "docker", secondaryIconKey: "linux" },
      { name: "Git & GitHub", detail: "Flujos limpios y entregas documentadas", iconKey: "git", secondaryIconKey: "github" },
    ],
  },
]

export const FAQS = [
  {
    q: "¿Cómo empiezo a cotizar mi proyecto?",
    a: "Envíame un mensaje por WhatsApp o correo contándome qué quieres construir, para quién es y si ya tienes referencias o diseño. Te respondo el mismo día con dudas puntuales y una propuesta escrita con alcance, tiempos y precio fijo.",
  },
  {
    q: "¿El código fuente y las cuentas quedan a mi nombre?",
    a: "Sí, 100%. Todo se desarrolla con propiedad total para el cliente: el repositorio, dominio, base de datos y cuentas de terceros quedan bajo tu control desde el día uno.",
  },
  {
    q: "¿Cómo veo los avances si trabajamos a distancia?",
    a: "Desde la primera semana publico un enlace de pruebas en vivo (Vercel o build instalable para móvil) acompañado de resúmenes escritos por hito. Puedes revisar y dar comentarios por escrito en el horario que mejor te convenga.",
  },
  {
    q: "¿También das mantenimiento después de lanzar?",
    a: "Sí. Cuento con planes mensuales opcionales para actualizaciones, monitoreo, respaldo y mejoras pequeñas continuas, o puedes operar el proyecto con tu propio equipo usando la documentación entregada.",
  },
] as const
