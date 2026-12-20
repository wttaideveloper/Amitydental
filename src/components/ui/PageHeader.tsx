import type { ReactNode } from 'react'
import { Container } from '../layout/Container'
import { SmileEdge } from './Smile'

type PageHeaderProps = {
  title: string
  intro?: string
  image: string
  imageAlt: string
  /** Color of the section below, so the smile curve blends into it */
  nextFill?: string
  children?: ReactNode
}

/** Inner-page header: navy band, photo running to the screen edge, smile curve underneath */
export function PageHeader({ title, intro, image, imageAlt, nextFill, children }: PageHeaderProps) {
  return (
    <div className="smile-cut relative bg-brand-900 text-white">
      <div className="relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%]">
        <img
          src={image}
          alt={imageAlt}
          width={1600}
          height={1066}
          className="h-full w-full object-cover lg:[clip-path:ellipse(100%_120%_at_100%_35%)]"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 to-transparent to-50% lg:hidden" aria-hidden />
      </div>
      <Container className="relative pb-24 pt-6 lg:flex lg:min-h-[30rem] lg:items-center lg:pb-36 lg:pt-16">
        <div className="lg:w-[42%]">
          <h1 className="text-display">{title}</h1>
          {intro ? <p className="mt-5 text-lg leading-relaxed text-white/85">{intro}</p> : null}
          {children}
        </div>
      </Container>
      <SmileEdge fill={nextFill} />
    </div>
  )
}
