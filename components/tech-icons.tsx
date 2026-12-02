export type TechIconKey =
  | "nextjs"
  | "react"
  | "expo"
  | "react-native"
  | "typescript"
  | "tailwind"
  | "gsap"
  | "figma"
  | "supabase"
  | "postgresql"
  | "nodejs"
  | "express"
  | "python"
  | "fastapi"
  | "mongodb"
  | "mysql"
  | "sanity"
  | "jwt"
  | "auth"
  | "openai"
  | "claude"
  | "langchain"
  | "n8n"
  | "whatsapp"
  | "meta"
  | "zoho"
  | "crm"
  | "zapier"
  | "make"
  | "webhooks"
  | "stripe"
  | "mercadopago"
  | "paypal"
  | "vercel"
  | "googlecloud"
  | "cloud"
  | "aws"
  | "docker"
  | "linux"
  | "github"
  | "git"
  | "fiverr"
  | "linkedin"

const ICON_FILE: Record<TechIconKey, { src: string; alt: string }> = {
  nextjs: { src: "/icons/brands/nextjs.svg", alt: "Next.js" },
  react: { src: "/icons/brands/react.svg", alt: "React" },
  expo: { src: "/icons/brands/expo.svg", alt: "Expo" },
  "react-native": { src: "/icons/brands/react.svg", alt: "React Native" },
  typescript: { src: "/icons/brands/typescript.svg", alt: "TypeScript" },
  tailwind: { src: "/icons/brands/tailwind.svg", alt: "Tailwind CSS" },
  gsap: { src: "/icons/brands/gsap.svg", alt: "GSAP" },
  figma: { src: "/icons/brands/figma.svg", alt: "Figma" },
  supabase: { src: "/icons/brands/supabase.svg", alt: "Supabase" },
  postgresql: { src: "/icons/brands/postgresql.svg", alt: "PostgreSQL" },
  nodejs: { src: "/icons/brands/nodejs.svg", alt: "Node.js" },
  express: { src: "/icons/brands/express.svg", alt: "Express" },
  python: { src: "/icons/brands/python.svg", alt: "Python" },
  fastapi: { src: "/icons/brands/fastapi.svg", alt: "FastAPI" },
  mongodb: { src: "/icons/brands/mongodb.svg", alt: "MongoDB" },
  mysql: { src: "/icons/brands/mysql.svg", alt: "MySQL" },
  sanity: { src: "/icons/brands/sanity.svg", alt: "Sanity CMS" },
  jwt: { src: "/icons/brands/jwt.svg", alt: "JWT" },
  auth: { src: "/icons/brands/jwt.svg", alt: "OAuth y JWT" },
  openai: { src: "/icons/brands/openai.svg", alt: "OpenAI" },
  claude: { src: "/icons/brands/claude.svg", alt: "Claude" },
  langchain: { src: "/icons/brands/langchain.svg", alt: "LangChain" },
  n8n: { src: "/icons/brands/n8n.svg", alt: "n8n" },
  whatsapp: { src: "/icons/brands/whatsapp.svg", alt: "WhatsApp" },
  meta: { src: "/icons/brands/meta.svg", alt: "Meta" },
  zoho: { src: "/icons/brands/zoho.svg", alt: "Zoho CRM" },
  crm: { src: "/icons/brands/zoho.svg", alt: "Zoho CRM" },
  zapier: { src: "/icons/brands/zapier.svg", alt: "Zapier" },
  make: { src: "/icons/brands/make.svg", alt: "Make" },
  webhooks: { src: "/icons/brands/make.svg", alt: "Automatizaciones y Webhooks" },
  stripe: { src: "/icons/brands/stripe.svg", alt: "Stripe" },
  mercadopago: { src: "/icons/brands/mercadopago.svg", alt: "MercadoPago" },
  paypal: { src: "/icons/brands/paypal.svg", alt: "PayPal" },
  vercel: { src: "/icons/brands/vercel.svg", alt: "Vercel" },
  googlecloud: { src: "/icons/brands/googlecloud.svg", alt: "Google Cloud" },
  cloud: { src: "/icons/brands/googlecloud.svg", alt: "Google Cloud" },
  aws: { src: "/icons/brands/aws.svg", alt: "Amazon Web Services" },
  docker: { src: "/icons/brands/docker.svg", alt: "Docker" },
  linux: { src: "/icons/brands/linux.svg", alt: "Linux" },
  github: { src: "/icons/brands/github.svg", alt: "GitHub" },
  git: { src: "/icons/brands/git.svg", alt: "Git" },
  fiverr: { src: "/icons/brands/fiverr.svg", alt: "Fiverr" },
  linkedin: { src: "/icons/brands/linkedin.svg", alt: "LinkedIn" },
}

export function OfficialLogo({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: TechIconKey
  className?: string
}) {
  const meta = ICON_FILE[iconKey]
  return (
    <img
      src={meta.src}
      alt={meta.alt}
      width={24}
      height={24}
      loading="lazy"
      decoding="async"
      className={`shrink-0 object-contain ${className}`}
    />
  )
}

export function TechBadgeIcon({
  iconKey,
  secondaryKey,
  size = "md",
}: {
  iconKey: TechIconKey
  secondaryKey?: TechIconKey
  size?: "sm" | "md" | "lg"
}) {
  const boxClass =
    size === "sm"
      ? "h-8 w-8 rounded-lg"
      : size === "lg"
        ? "h-12 w-12 rounded-2xl"
        : "h-10 w-10 rounded-xl"
  const imgClass =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5"

  if (secondaryKey) {
    return (
      <span className="inline-flex shrink-0 items-center -space-x-2">
        <span
          className={`inline-flex items-center justify-center border border-white/12 bg-carbon ${boxClass}`}
        >
          <OfficialLogo iconKey={iconKey} className={imgClass} />
        </span>
        <span
          className={`inline-flex items-center justify-center border border-white/12 bg-void ${boxClass}`}
        >
          <OfficialLogo iconKey={secondaryKey} className={imgClass} />
        </span>
      </span>
    )
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-white/12 bg-carbon ${boxClass}`}
    >
      <OfficialLogo iconKey={iconKey} className={imgClass} />
    </span>
  )
}

const NAME_TO_KEY: Record<string, TechIconKey> = {
  "Next.js": "nextjs",
  React: "react",
  "React Native": "react",
  Expo: "expo",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwind",
  Supabase: "supabase",
  PostgreSQL: "postgresql",
  Stripe: "stripe",
  OpenAI: "openai",
  "OpenAI API": "openai",
  "Sanity CMS": "sanity",
  LangChain: "langchain",
  n8n: "n8n",
  "WhatsApp API": "whatsapp",
  FastAPI: "fastapi",
  GSAP: "gsap",
  "Node.js": "nodejs",
  Python: "python",
  Docker: "docker",
  Vercel: "vercel",
}

export function TechPill({ name }: { name: string }) {
  const key = NAME_TO_KEY[name]
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-void/75 px-2.5 py-1 text-xs font-medium text-titanium">
      {key && <OfficialLogo iconKey={key} className="h-3.5 w-3.5" />}
      <span>{name}</span>
    </span>
  )
}
