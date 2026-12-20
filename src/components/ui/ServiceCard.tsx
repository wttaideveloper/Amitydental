import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { ServicePage } from '../../lib/types'
import { ServicePageIcon } from '../icons/ServicePageIcon'

type ServiceCardProps = { service: ServicePage; className?: string }

/** Photo tile: the picture zooms and the arrow fills on hover */
export function ServiceCard({ service, className = '' }: ServiceCardProps) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className={`group relative isolate flex min-h-72 flex-col justify-between overflow-hidden rounded-[2rem] bg-brand-900 p-6 text-white shadow-lg shadow-brand-950/15 transition-shadow duration-500 hover:shadow-2xl hover:shadow-brand-900/40 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-lime-600 ${className}`}
    >
      <img
        src={service.image}
        alt=""
        width={1600}
        height={1066}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 from-15% via-brand-950/65 via-50% to-transparent"
        aria-hidden
      />
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-700">
          <ServicePageIcon name={service.icon} />
        </span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-brand-950/30 transition-colors duration-300 group-hover:border-lime-400 group-hover:bg-lime-400 group-hover:text-brand-950">
          <ArrowUpRight className="h-5 w-5" aria-hidden />
        </span>
      </div>
      <div className="mt-10">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-tight">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/90">{service.summary}</p>
      </div>
    </Link>
  )
}
