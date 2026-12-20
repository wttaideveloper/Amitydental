import { Phone } from 'lucide-react'
import { siteData } from '../../data'
import { telHref } from '../../lib/contact'
import { Container } from '../layout/Container'
import { Button } from './Button'
import { SmileEdge } from './Smile'

export function CallToAction() {
  return (
    <section className="smile-cut relative bg-brand-600 text-white">
      <div className="pointer-events-none absolute inset-x-0 bottom-1 top-0 overflow-hidden">
      <img
        src="/images/amity-tooth-white.png"
        alt=""
        width={248}
        height={266}
        loading="lazy"
        className="absolute -right-40 top-1/2 h-[36rem] w-auto max-w-none -translate-y-1/2 opacity-10 lg:right-16"
      />
      </div>
      <Container className="relative pb-28 pt-20 lg:pb-44 lg:pt-28">
        <h2 className="text-display max-w-2xl">Talk with our doctors</h2>
        <p className="mt-5 max-w-xl text-lg text-white/90">
          Tell us what you’re concerned about. We can assist you in both English and Spanish.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button to="/appointments" variant="onDark" size="lg">
            Request an appointment
          </Button>
          <a
            href={telHref(siteData.phone)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-7 py-3.5 font-semibold transition-colors hover:border-white hover:bg-white/10"
          >
            <Phone className="h-5 w-5" aria-hidden />
            {siteData.phone}
          </a>
        </div>
      </Container>
      <SmileEdge fill="text-brand-950" />
    </section>
  )
}
