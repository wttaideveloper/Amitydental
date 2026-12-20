import type { ReactNode } from 'react'
import { Container } from '../layout/Container'
import { Swoosh } from './Smile'

type SectionProps = {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
  className?: string
  align?: 'left' | 'center'
  surface?: 'default' | 'muted' | 'brand'
}

const surfaceClass = {
  default: 'bg-white',
  muted: 'bg-page',
  brand: 'bg-brand-50',
} as const

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
  align = 'left',
  surface = 'default',
}: SectionProps) {
  return (
    <section id={id} className={`section-y ${surfaceClass[surface]} ${className}`}>
      <Container>
        <header
          className={`mb-10 grid gap-x-12 gap-y-5 ${align === 'center' ? 'justify-items-center text-center' : 'lg:grid-cols-2 lg:items-end'}`}
        >
          <div>
            {eyebrow ? <p className="text-eyebrow mb-2">{eyebrow}</p> : null}
            <h2 className="text-h2">{title}</h2>
            <Swoosh className={`mt-4 ${align === 'center' ? 'mx-auto' : ''}`} />
          </div>
          {description ? <p className="text-body">{description}</p> : null}
        </header>
        {children}
      </Container>
    </section>
  )
}
