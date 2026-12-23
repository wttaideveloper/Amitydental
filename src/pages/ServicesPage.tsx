import { SEOHead } from '../components/seo/SEOHead'
import { Container } from '../components/layout/Container'
import { CallToAction } from '../components/ui/CallToAction'
import { PageHeader } from '../components/ui/PageHeader'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { ServiceCard } from '../components/ui/ServiceCard'
import { VideoCards } from '../components/ui/VideoCards'
import { servicePagesData, videosData } from '../data'
import { officePhoto } from '../lib/images'

export function ServicesPage() {
  const d = servicePagesData

  return (
    <>
      <SEOHead title="Biological Dental Services in Amity, AR | Amity Gentle Dental" description={d.intro} path="/services" />
      <PageHeader
        title={d.title}
        intro={d.intro}
        image={officePhoto('treatment-room-blue')}
        imageAlt="Treatment room at Amity Gentle Dental"
      />
      <section className="pb-20 pt-12 lg:pb-28">
        <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {d.data.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.07} className={i < 4 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <ServiceCard service={s} className="h-full" />
            </Reveal>
          ))}
        </Container>
      </section>
      <Section id="treatment-videos" title={videosData.treatmentTitle} description={videosData.treatmentIntro}>
        <VideoCards ids={videosData.treatmentVideos} />
      </Section>
      <CallToAction />
    </>
  )
}
