import { Link } from 'react-router-dom'
import { SITE_LOGO_ALT, SITE_LOGO_HEIGHT, SITE_LOGO_SRC, SITE_LOGO_WHITE_SRC, SITE_LOGO_WIDTH } from '../../lib/branding'

type LogoProps = {
  className?: string
  variant?: 'header' | 'footer'
}

export function Logo({ className = '', variant = 'header' }: LogoProps) {
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4 ${className}`}
    >
      <img
        src={variant === 'header' ? SITE_LOGO_SRC : SITE_LOGO_WHITE_SRC}
        alt={SITE_LOGO_ALT}
        className={variant === 'header' ? 'h-11 w-auto sm:h-12' : 'h-16 w-auto'}
        width={SITE_LOGO_WIDTH}
        height={SITE_LOGO_HEIGHT}
        decoding="async"
        draggable={false}
      />
    </Link>
  )
}
