import { Link, useParams } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { SEOHead } from '../components/seo/SEOHead'
import { Container } from '../components/layout/Container'
import { AirwayDiagram } from '../components/ui/AirwayDiagram'
import { CallToAction } from '../components/ui/CallToAction'
import { PageHeader } from '../components/ui/PageHeader'
import { VideoCards } from '../components/ui/VideoCards'
import { useActiveSection } from '../hooks/useActiveSection'
import { getServicePageBySlug, servicePagesData, siteData } from '../data'
import { telHref } from '../lib/contact'
import { NotFoundPage } from './NotFoundPage'

const linkClass =
  'inline-flex items-center gap-1.5 font-semibold text-brand-800 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700'

export function ServiceDetailPage() {
  const { slug = '' } = useParams()
  const service = getServicePageBySlug(slug)
  const active = useActiveSection(service?.sections.map((s) => s.id).join(' ') ?? '')
  if (!service) return <NotFoundPage />

  return (
    <>
      <SEOHead
        title={`${service.seoTitle} | Amity Gentle Dental, Amity, AR`}
        description={service.summary}
        path={`/services/${service.slug}`}
      />
      <PageHeader
        title={service.title}
        intro={service.intro ?? service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
        nextFill="text-white"
      />
      <div className="bg-white">
        <Container className="grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <aside className="lg:col-span-4">
            <nav className="rounded-[2rem] bg-brand-50 p-7 lg:sticky lg:top-28" aria-label="On this page">
              <p className="font-display text-lg font-bold text-slate-900">On this page</p>
              <ul className="mt-4 space-y-1 text-sm">
                {service.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      className={`block border-l-4 py-1 pl-3 transition-colors ${
                        active === s.id
                          ? 'border-lime-600 font-bold text-brand-700'
                          : 'border-transparent text-slate-700 hover:border-brand-200 hover:text-brand-700'
                      }`}
                      href={`#${s.id}`}
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <div className="space-y-16 lg:col-span-8">
            {service.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="text-h2">{s.title}</h2>
                <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-slate-700">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.bullets ? (
                    <ul className="grid gap-3 pt-2 sm:grid-cols-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex gap-3 rounded-2xl bg-page px-5 py-4 font-semibold text-slate-800">
                          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-lime-600" aria-hidden />
                          {b}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {s.after?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.contact ? (
                    <p>
                      {s.contact}{' '}
                      <Link className="font-semibold text-brand-800 underline underline-offset-4" to="/contact">
                        contact our office online
                      </Link>{' '}
                      or call{' '}
                      <a
                        className="whitespace-nowrap font-semibold text-brand-800 underline underline-offset-4"
                        href={telHref(siteData.phone)}
                      >
                        {siteData.phone}
                      </a>
                      .
                    </p>
                  ) : null}
                  {s.links ? (
                    <p className="flex flex-wrap gap-x-6 gap-y-2">
                      {s.links.map((l) =>
                        l.href.startsWith('/') ? (
                          <Link key={l.href} className={linkClass} to={l.href}>
                            {l.label}
                          </Link>
                        ) : (
                          <a key={l.href} className={linkClass} href={l.href} target="_blank" rel="noreferrer">
                            {l.label}
                            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
                          </a>
                        ),
                      )}
                    </p>
                  ) : null}
                </div>
                {s.image ? (
                  <figure className="mt-8 max-w-xl">
                    <img
                      src={s.image.src}
                      alt={s.image.alt}
                      width={s.image.width}
                      height={s.image.height}
                      loading="lazy"
                      className="h-auto w-full rounded-[2rem]"
                    />
                    {s.image.caption ? (
                      <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">{s.image.caption}</figcaption>
                    ) : null}
                  </figure>
                ) : null}
                {s.diagram ? <AirwayDiagram caption={s.diagram.caption} /> : null}
                {s.videos ? (
                  <div className="mt-8">
                    <VideoCards ids={s.videos} />
                  </div>
                ) : null}
              </section>
            ))}
          </div>
        </Container>
      </div>
      <nav className="bg-page py-16 lg:py-20" aria-label="Other services">
        <Container>
          <p className="text-h2">Other services</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {servicePagesData.data
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="block rounded-full border-2 border-brand-200 bg-white px-6 py-3 font-semibold text-brand-700 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
          </ul>
        </Container>
      </nav>
      <CallToAction />
    </>
  )
}
