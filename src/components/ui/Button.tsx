import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'onDark'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f7fc] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-800 active:scale-[0.98]',
  /** Bright green, for use on dark photos */
  accent: 'bg-lime-400 text-brand-950 hover:bg-white active:scale-[0.98]',
  secondary: 'border-2 border-brand-600 bg-transparent text-brand-700 hover:bg-brand-600 hover:text-white',
  ghost: 'text-brand-800 hover:bg-brand-50',
  onDark: 'bg-white text-brand-700 hover:bg-lime-400 hover:text-brand-950 active:scale-[0.98]',
}

const sizes: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

type ButtonAsLink = {
  to: string
  onClick?: () => void
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

type ButtonAsButton = {
  to?: undefined
  type?: 'button' | 'submit'
  onClick?: () => void
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

export type ButtonProps = ButtonAsLink | ButtonAsButton

export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary'
  const size = props.size ?? 'md'
  const className = [base, variants[variant], sizes[size], props.className].filter(Boolean).join(' ')

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={className} onClick={props.onClick}>
        {props.children}
      </Link>
    )
  }

  const btn = props as ButtonAsButton
  return (
    <button type={btn.type ?? 'button'} onClick={btn.onClick} className={className}>
      {btn.children}
    </button>
  )
}
