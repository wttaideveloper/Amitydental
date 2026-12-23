import { SEOHead } from '../components/seo/SEOHead'
import { CallToAction } from '../components/ui/CallToAction'
import { PageHeader } from '../components/ui/PageHeader'
import { PhotoGallery } from '../components/ui/PhotoGallery'
import { Section } from '../components/ui/Section'
import { officeGallery, siteData } from '../data'
import { directionsUrl, mapEmbedUrl, telHref } from '../lib/contact'
import { officePhoto } from '../lib/images'

export function OfficePage() {
  const { address, phone } = siteData

  return (
    <>
      <SEOHead
        title="Our Office | Amity Gentle Dental"
        description="See inside our biological dental office at 439 E Thompson St, Amity, AR, and get directions."
        path="/office"
      />
      <PageHeader
        title="Amity Office"
        image={officePhoto('building-front')}
        imageAlt="Front entrance of Amity Gentle Dental"
      >
        <p className="mt-5 text-xl text-white/90">
          {address.line1}
          <br />
          {address.city}, {address.state} {address.zip}
        </p>
        <p className="mt-3 font-display text-2xl font-bold">
          <a className="hover:text-lime-400" href={telHref(phone)}>
            {phone}
          </a>
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex rounded-full bg-lime-400 px-7 py-3.5 font-semibold text-brand-950 transition-colors hover:bg-white"
        >
          Get directions
        </a>
      </PageHeader>
      <Section title="Take a look around" description="Choose any photo to see it full size." surface="muted" className="!pt-12">
        <PhotoGallery photos={officeGallery} />
      </Section>
      <Section title="Find us">
        <iframe
          title="Map to Amity Gentle Dental"
          className="h-[28rem] w-full rounded-[2rem] rounded-br-[8rem] border-0 bg-brand-100"
          loading="lazy"
          src={mapEmbedUrl}
        />
      </Section>
      <CallToAction />
    </>
  )
}
