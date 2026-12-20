import { SEOHead } from '../components/seo/SEOHead'
import { Container } from '../components/layout/Container'
import { CallToAction } from '../components/ui/CallToAction'
import { PageHeader } from '../components/ui/PageHeader'
import { Section } from '../components/ui/Section'
import { ServiceCard } from '../components/ui/ServiceCard'
import { biologicalData, servicePagesData, technologyData } from '../data'
import { officePhoto } from '../lib/images'

export function BiologicalDentistryPage() {
  const d = biologicalData

  return (
    <>
      <SEOHead title={d.seo.title} description={d.seo.description} path="/biological-dentistry" />
      <PageHeader
        title={d.title}
        intro={d.subtitle}
        nextFill="text-white"
        image={officePhoto('reception-desk')}
        imageAlt="Reception desk with the words Biological Dentistry and Breathing Wellness on the wall"
      />

      <section className="bg-white pb-20 pt-12 lg:pb-28">
        <Container>
          <p className="max-w-5xl font-display text-2xl font-semibold leading-snug tracking-tight text-slate-900 sm:text-3xl">
            {d.intro[0]}
          </p>
          <p className="text-body mt-6 max-w-3xl">{d.intro[1]}</p>
          <div className="mt-16 rounded-[2rem] rounded-br-[8rem] bg-brand-600 p-8 text-white sm:p-14">
            <h2 className="text-display">{d.whatTitle}</h2>
            <div className="mt-8 grid gap-8 text-lg leading-relaxed text-white/95 lg:grid-cols-2 lg:gap-14">
              {d.what.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Section id="technology" title={technologyData.title} description={technologyData.intro} surface="brand">
        <ul className="mb-10 flex flex-wrap gap-x-8 gap-y-3">
          {technologyData.items.map((t) => (
            <li key={t.id}>
              <a className="font-bold text-brand-700 underline underline-offset-4 hover:text-lime-700" href={`#${t.id}`}>
                {t.title}
              </a>
            </li>
          ))}
        </ul>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {technologyData.items.map((t, i) => (
            <article
              key={t.id}
              id={t.id}
              className={`scroll-mt-28 rounded-[2rem] bg-white p-8 transition-shadow target:ring-4 target:ring-lime-500 ${
                i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <h3 className="text-h3 text-brand-700">{t.title}</h3>
              <p className="text-body mt-3">{t.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title={servicePagesData.title} description={servicePagesData.intro} surface="muted">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {servicePagesData.data.map((s, i) => (
            <ServiceCard key={s.slug} service={s} className={i < 4 ? 'lg:col-span-3' : 'lg:col-span-2'} />
          ))}
        </div>
      </Section>
      <CallToAction />
    </>
  )
}
