import { useId } from 'react'

const CURVE = 'M0 0 Q500 150 1000 0'

function SwooshGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#4068d0" />
      <stop offset="0.52" stopColor="#7acb52" />
      <stop offset="1" stopColor="#4068d0" />
    </linearGradient>
  )
}

/**
 * Cuts the bottom of a dark section into the smile curve from the practice logo.
 * `fill` is the text-color class of the section that follows.
 */
export function SmileEdge({ fill = 'text-page' }: { fill?: string }) {
  const id = useId()
  return (
    <div className="pointer-events-none absolute -inset-x-0.5 -bottom-0.5 z-10 h-[clamp(2.75rem,9vw,8.5rem)]" aria-hidden>
      <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full ${fill}`}>
        <path d={`${CURVE} L1000 120 L0 120Z`} fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        className="smile-draw absolute inset-0 h-full w-full"
      >
        <defs>
          <SwooshGradient id={id} />
        </defs>
        <path d={`${CURVE} Q500 112 0 0Z`} fill={`url(#${id})`} />
      </svg>
    </div>
  )
}

/** Small swoosh that sits under section titles */
export function Swoosh({ className = '' }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 120 18" className={`h-4 w-28 ${className}`} aria-hidden>
      <defs>
        <SwooshGradient id={id} />
      </defs>
      <path d="M0 0 Q60 34 120 0 Q60 20 0 0Z" fill={`url(#${id})`} />
    </svg>
  )
}
