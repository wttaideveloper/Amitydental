import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Contact, Star } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { SEOHead } from '../components/seo/SEOHead'
import { Button } from '../components/ui/Button'
import { CallToAction } from '../components/ui/CallToAction'
import { PhotoStrip } from '../components/ui/PhotoStrip'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { ServiceCard } from '../components/ui/ServiceCard'
import { SmileEdge, Swoosh } from '../components/ui/Smile'
import { TechnologyExplorer } from '../components/ui/TechnologyExplorer'
import { VideoCards } from '../components/ui/VideoCards'
import {
  biologicalData,
  officeGallery,
  personalMessageData,
  servicePagesData,
  siteData,
  technologyData,
  testimonialsData,
  videosData,
} from '../data'
import { images, officePhoto } from '../lib/images'

/** Number of US states patients come from. The practice will send it; until then the fifth fact shows only in the local preview, never on the live site. */
const patientStates = ''

const facts = [
  { value: '1977', label: 'Serving our community since' },
  { value: '1985', label: 'No amalgam fillings placed since' },
  { value: '70%', label: 'Of restorations done with no discomfort or numbness in the face' },
  { value: '2', label: 'Languages spoken: English and Spanish' },
  ...(patientStates || import.meta.env.DEV
    ? [{ value: patientStates || '__', label: 'States our patients come from, plus several countries' }]
    : []),
]

const reviewStyles = ['bg-brand-600 text-white', 'bg-white text-slate-800', 'bg-lime-400 text-brand-950']

/** Wide tiles in the four-column services grid, by position */
const wideTiles = new Set([0, 5, 6])

const stripPhotos = officeGallery.filter((p) =>
  ['reception-desk', 'waiting-room', 'treatment-room-plant', 'treatment-room-aviation', 'building-front', 'reception-hallway'].includes(
    p.file,
  ),
)

function Hero() {
  return (
    <section className="smile-cut relative isolate bg-brand-950 text-white">
      <div className="absolute inset-x-0 bottom-1 top-0 -z-20 overflow-hidden">
      <img
        src={officePhoto('building-exterior')}
        alt="Amity Gentle Dental office in Amity, Arkansas"
        width={1600}
        height={1066}
        className="hero-zoom h-full w-full object-cover object-[62%_center]"
        loading="eager"
        fetchPriority="high"
      />
      </div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/70 to-brand-950/20 lg:bg-gradient-to-r lg:from-brand-950 lg:via-brand-950/70 lg:to-transparent"
        aria-hidden
      />
      <Container className="grid min-h-[calc(100svh-5rem)] items-end gap-10 pb-28 pt-40 lg:min-h-[46rem] lg:grid-cols-12 lg:items-center lg:pb-44 lg:pt-20">
        <div className="lg:col-span-8">
          <h1 className="font-display text-[clamp(2.75rem,7.2vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            A Christian
            <br />
            <span className="text-lime-400">Biological</span>
            <br />
            Dental Practice
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
            Your biological dentists in Amity, AR, serving surrounding communities with complete, biocompatible care.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="/appointments" variant="accent" size="lg">
              Request an appointment
            </Button>
            <Link
              to="/doctors"
              className="inline-flex items-center rounded-full border-2 border-white/60 px-7 py-3.5 font-semibold transition-colors hover:border-white hover:bg-white/10"
            >
              Meet our doctors
            </Link>
          </div>
        </div>
      </Container>
      <SmileEdge />
    </section>
  )
}

const firstReviews = 6

function Reviews() {
  const [all, setAll] = useState(false)
  return (
    <>
      <div className="gap-5 sm:columns-2 lg:columns-3">
        {(all ? testimonialsData : testimonialsData.slice(0, firstReviews)).map((t, i) => (
          <figure key={t.id} className={`mb-5 break-inside-avoid rounded-[2rem] p-8 ${reviewStyles[i % reviewStyles.length]}`}>
            <Star className="h-7 w-7 fill-current" aria-hidden />
            <blockquote className="mt-5 text-lg font-medium leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="mt-6 font-bold">{t.author}</figcaption>
          </figure>
        ))}
      </div>
      <button
        type="button"
        aria-expanded={all}
        onClick={() => setAll(!all)}
        className="mx-auto mt-6 flex cursor-pointer items-center rounded-full bg-white px-7 py-3.5 font-semibold text-brand-900 transition-colors hover:bg-lime-400"
      >
        {all ? 'Show fewer reviews' : `Show all ${testimonialsData.length} reviews`}
      </button>
    </>
  )
}

export function HomePage() {
  return (
    <>
      <SEOHead title={siteData.seo.title} description={siteData.seo.description} path="/" />
      <Hero />

      <Container className="pt-10">
        <dl className={`grid grid-cols-2 gap-x-6 gap-y-10 ${facts.length > 4 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
          {facts.map((f, i) => (
            <Reveal key={f.value} delay={i * 0.08} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[13rem] text-sm font-medium leading-snug text-slate-600">{f.label}</dt>
              <dd className="font-display text-5xl font-extrabold tracking-tighter text-brand-600 sm:text-6xl">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>

      <section className="section-y overflow-hidden bg-white">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative pb-16 pr-10">
            <img
              src={officePhoto('reception-logo-wall')}
              alt="Front desk at Amity Gentle Dental"
              width={1600}
              height={1066}
              className="aspect-[4/5] w-full rounded-[2rem] rounded-bl-[10rem] object-cover"
              loading="lazy"
            />
            <img
              src={officePhoto('treatment-room-plant')}
              alt="Bright treatment room at Amity Gentle Dental"
              width={1600}
              height={1066}
              className="absolute bottom-0 right-0 aspect-square w-1/2 rounded-full border-8 border-white object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal>
            <h2 className="text-h2">{biologicalData.title}</h2>
            <p className="mt-2 font-display text-xl font-semibold text-lime-700">{biologicalData.subtitle}</p>
            <Swoosh className="mt-4" />
            <p className="text-body mt-6">{biologicalData.intro[0]}</p>
            <Button to="/biological-dentistry" size="lg" className="mt-8">
              Learn more
            </Button>
          </Reveal>
        </Container>
      </section>

      <Section title={servicePagesData.title} description={servicePagesData.intro} surface="muted">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {servicePagesData.data.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.07} className={wideTiles.has(i) ? 'lg:col-span-2' : ''}>
              <ServiceCard service={s} className="h-full" />
            </Reveal>
          ))}
          <Reveal className="sm:col-span-1 lg:col-span-2">
            <Link
              to="/contact"
              className="group flex h-full min-h-72 flex-col justify-between rounded-[2rem] rounded-br-[8rem] bg-lime-400 p-6 text-brand-950 transition-colors hover:bg-lime-500 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-950 text-white">
                  <Contact className="h-6 w-6" aria-hidden />
                </span>
                <ArrowUpRight
                  className="h-8 w-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden
                />
              </div>
              <div className="max-w-xs">
                <h3 className="font-display text-2xl font-bold leading-tight tracking-tight">
                  Contact Information &amp; Forms
                </h3>
                <p className="mt-2 text-sm">Find us, send a message, or get patient forms.</p>
              </div>
            </Link>
          </Reveal>
        </div>
      </Section>

      <section className="smile-cut relative bg-brand-950 text-white">
        <Container className="pb-32 pt-20 lg:pb-52 lg:pt-28">
          <h2 className="text-display max-w-2xl">{technologyData.title}</h2>
          <p className="mb-12 mt-5 max-w-2xl text-lg text-white/80">{technologyData.intro}</p>
          <TechnologyExplorer />
        </Container>
        <SmileEdge fill="text-white" />
      </section>

      <section className="bg-white pb-20 pt-12 lg:pb-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <img
              src={images.drPortrait}
              alt="Dr. Chester V. Clark Jr., biological dentist"
              width={1088}
              height={1360}
              className="mx-auto aspect-[4/5] w-full max-w-md rounded-t-[2rem] rounded-b-[50%_22%] object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <figure>
              <h2 className="font-display text-xl font-semibold text-lime-700">{personalMessageData.title}</h2>
              <blockquote className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-slate-900 sm:text-[2rem]">
                “{personalMessageData.quote}”
              </blockquote>
              <figcaption className="mt-6 text-lg font-bold text-brand-700">{personalMessageData.signature}</figcaption>
            </figure>
            <Button to="/doctors" variant="secondary" size="lg" className="mt-8">
              Meet Dr. Clark and Dr. Cox
            </Button>
          </Reveal>
        </Container>
      </section>

      <Section eyebrow="Supported and loved" title="Real patient reviews" surface="brand" className="lg:pb-32">
        <Reviews />
      </Section>

      <Section title={videosData.homeTitle}>
        <VideoCards ids={videosData.homeVideos} />
        <div className="mb-8 mt-16 flex flex-wrap items-center justify-between gap-5">
          <h3 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
            {videosData.homeTreatmentTitle}
          </h3>
          <Button to="/services#treatment-videos" variant="secondary">
            See all treatment videos
          </Button>
        </div>
        <VideoCards ids={videosData.homeTreatmentVideos} />
      </Section>

      <section className="section-y overflow-hidden bg-page">
        <Container className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-h2">Step inside our office</h2>
            <Swoosh className="mt-4" />
          </div>
          <Button to="/office" variant="secondary" size="lg">
            See all photos
          </Button>
        </Container>
        <PhotoStrip photos={stripPhotos} label="Office photos" />
      </section>

      <CallToAction />
    </>
  )
}
