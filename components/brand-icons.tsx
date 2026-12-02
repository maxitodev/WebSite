import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

/**
 * Sistema propietario de iconos SVG para MaxitoDev.
 * Geometría angular con cortes biselados y acento carmesí (#E11D2E) inspirada en la marca MD </>.
 */

export function BrandMonogram({ className = "h-7 w-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M4 9.5L9.5 4H26.5L32 9.5V26.5L26.5 32H9.5L4 26.5V9.5Z"
        fill="#0D0E12"
        stroke="#E11D2E"
        strokeWidth="1.75"
      />
      <path
        d="M11 23V13L15.5 18.5L20 13V23"
        stroke="#F5F6F8"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M23 13H26.5L28 15V21L26.5 23H23V13Z"
        stroke="#E11D2E"
        strokeWidth="2.1"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

export function BrandCodeBrackets({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M8.5 6.5L3 12L8.5 17.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
      />
      <path
        d="M15.5 6.5L21 12L15.5 17.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
      />
      <path
        d="M13.5 4.5L10.5 19.5"
        stroke="#E11D2E"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function BrandWebSaasIcon({ className = "h-6 w-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M3 6.5L5.5 4H18.5L21 6.5V17.5L18.5 20H5.5L3 17.5V6.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M3 9H21" stroke="currentColor" strokeWidth="1.5" />
      <rect x="6" y="11.5" width="5" height="5.5" fill="#E11D2E" />
      <path d="M13.5 12.5H18M13.5 15.5H16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
    </svg>
  )
}

export function BrandAiCoreIcon({ className = "h-6 w-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 2.5L20 7.2V16.8L12 21.5L4 16.8V7.2L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M12 7.5L16 9.8V14.2L12 16.5L8 14.2V9.8L12 7.5Z"
        fill="#E11D2E"
      />
      <path
        d="M12 2.5V7.5M20 7.2L16 9.8M20 16.8L16 14.2M12 21.5V16.5M4 16.8L8 14.2M4 7.2L8 9.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeOpacity="0.65"
      />
    </svg>
  )
}

export function BrandMobileIcon({ className = "h-6 w-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M7 4L8.5 2.5H15.5L17 4V20L15.5 21.5H8.5L7 20V4Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M10.5 5.5H13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      <rect x="9.5" y="8.5" width="5" height="6.5" fill="#E11D2E" fillOpacity="0.85" />
      <path d="M10.5 18.2H13.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
    </svg>
  )
}

export function BrandCorporateIcon({ className = "h-6 w-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M3 19.5H21" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
      <path d="M5 19.5V6.5L12 3.5V19.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 9.5H19V19.5" stroke="currentColor" strokeWidth="1.75" />
      <rect x="7.5" y="8.5" width="2" height="2" fill="#E11D2E" />
      <rect x="7.5" y="13" width="2" height="2" fill="#E11D2E" />
      <rect x="14.5" y="13" width="2" height="2" fill="#E11D2E" />
    </svg>
  )
}

export function BrandQuoteDocIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M5 3.5H14.5L19 8V20.5H5V3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M14.5 3.5V8H19" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 12H15.5M8.5 15.5H13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
      <rect x="8.5" y="7.5" width="3" height="2" fill="#E11D2E" />
    </svg>
  )
}

export function BrandLiveStageIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M3 5.5H21V18.5H3V5.5Z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M9.5 10L15 12L9.5 14V10Z" fill="#E11D2E" />
      <path d="M7 21H17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  )
}

export function BrandPulseFlowIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M3 12H7.5L10 6.5L13.5 17.5L16 12H21"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="10" cy="6.5" r="2" fill="#E11D2E" />
    </svg>
  )
}

export function BrandOwnershipIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 2.5L20 6V12.2C20 16.9 16.6 20.1 12 21.5C7.4 20.1 4 16.9 4 12.2V6L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8.5 12.2L11 14.7L15.8 9.8"
        stroke="#E11D2E"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function BrandArrowIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M5 15L15 5M15 5H7.5M15 5V12.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function BrandChevronIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function BrandChevronLeftIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12.5 5L7.5 10L12.5 15"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function BrandChevronRightIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M7.5 5L12.5 10L7.5 15"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function BrandStarIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M10 1.8L12.4 7L18 7.6L13.8 11.4L15 17L10 14.1L5 17L6.2 11.4L2 7.6L7.6 7L10 1.8Z"
        fill="#E11D2E"
      />
    </svg>
  )
}

export function BrandAwardIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 3L17.5 6.2V12.6L12 15.8L6.5 12.6V6.2L12 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M12 7L14.5 8.5V11.3L12 12.8L9.5 11.3V8.5L12 7Z" fill="#E11D2E" />
      <path d="M8.5 14.5L7 21L12 18.8L17 21L15.5 14.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

export function BrandGlobeIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3.8 12H20.2M12 3.5C14.5 6 15.8 8.9 15.8 12C15.8 15.1 14.5 18 12 20.5C9.5 18 8.2 15.1 8.2 12C8.2 8.9 9.5 6 12 3.5Z" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="15.8" cy="9" r="1.8" fill="#E11D2E" />
    </svg>
  )
}

export function BrandWhatsappIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 3.2C7.1 3.2 3.2 7.1 3.2 12C3.2 13.7 3.7 15.3 4.5 16.7L3.4 20.8L7.6 19.7C8.9 20.4 10.4 20.8 12 20.8C16.9 20.8 20.8 16.9 20.8 12C20.8 7.1 16.9 3.2 12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="miter"
      />
      <path
        d="M9.3 8.8C9 8.8 8.4 9.1 8.3 9.8C8.1 10.8 8.8 12.6 10.3 14.1C11.8 15.6 13.6 16.3 14.6 16.1C15.3 16 15.6 15.4 15.6 15.1L14.2 14.1L13.3 14.7C12.7 14.4 11.7 13.7 11.1 13.1C10.5 12.5 9.8 11.5 9.5 10.9L10.1 10L9.3 8.8Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function BrandMailIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M3.5 5.5H20.5V18.5H3.5V5.5Z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3.5 6.5L12 13L20.5 6.5" stroke="#E11D2E" strokeWidth="1.85" />
    </svg>
  )
}

export function BrandScrollHintIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="6" y="2.5" width="8" height="15" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 6V9.5" stroke="#E11D2E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function BrandRescueIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M14.5 5.5L18.5 9.5L9.5 18.5H5.5V14.5L14.5 5.5Z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12.5 7.5L16.5 11.5" stroke="#E11D2E" strokeWidth="2" />
    </svg>
  )
}

export function BrandCheckIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M4 10.5L8 14.5L16 6" stroke="#E11D2E" strokeWidth="2.1" strokeLinecap="square" />
    </svg>
  )
}

export function BrandMenuIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <path d="M4 12H15" stroke="#E11D2E" strokeWidth="2" strokeLinecap="square" />
      <path d="M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}

export function BrandCloseIcon({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}

export function BrandServiceIcon({
  serviceId,
  className = "h-6 w-6",
}: {
  serviceId: string
  className?: string
}) {
  switch (serviceId) {
    case "web-saas":
      return <BrandWebSaasIcon className={className} />
    case "ai-automation":
      return <BrandAiCoreIcon className={className} />
    case "mobile-apps":
      return <BrandMobileIcon className={className} />
    case "business-web":
      return <BrandCorporateIcon className={className} />
    default:
      return <BrandCodeBrackets className={className} />
  }
}
