import { SEOHead } from '../components/seo/SEOHead'
import { Container } from '../components/layout/Container'
import { CallToAction } from '../components/ui/CallToAction'
import { PageHeader } from '../components/ui/PageHeader'
import { Swoosh } from '../components/ui/Smile'
import { teamData } from '../data'
import { images, officePhoto } from '../lib/images'
import type { TeamMember } from '../lib/types'

/** Add an entry here when a doctor's portrait arrives; until then their initials are shown. */
const portraits: Record<string, string> = {
  'team-clark': images.drPortrait,
  'team-cox': images.drCoxPortrait,
}

function Portrait({ doctor }: { doctor: TeamMember }) {
  const src = portraits[doctor.documentId]
  if (src) {
    return (
      <img
        src={src}
        alt={doctor.imageAlt}
        width={1088}
        height={1360}
        className="aspect-[4/5] w-full rounded-t-[2rem] rounded-b-[50%_22%] object-cover"
      />
    )
  }
  const initials = doctor.name
    .replace('Dr. ', '')
    .split(' ')
    .map((w) => w[0])
    .join('')
  return (
    <div
      className="flex aspect-[4/5] w-full items-center justify-center rounded-t-[2rem] rounded-b-[50%_22%] bg-brand-600 font-display text-8xl font-extrabold text-lime-400"
      aria-hidden
    >
      {initials}
    </div>
  )
}

function DoctorProfile({ doctor }: { doctor: TeamMember }) {
  return (
    <article id={doctor.documentId} className="scroll-mt-28 py-16 even:bg-page lg:py-24">
      <Container className="grid gap-10 md:grid-cols-12">
        <div className="mx-auto w-full max-w-sm md:col-span-4 md:self-start md:sticky md:top-28">
          <Portrait doctor={doctor} />
        </div>
        <div className="space-y-4 text-[1.0625rem] leading-relaxed text-slate-700 md:col-span-8">
                    <h2 className="text-h2">{doctor.pageTitle ?? doctor.name}</h2>
          <Swoosh className="!mb-6" />
          {[...(doctor.intro ?? []), ...(doctor.community ?? [])].map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h3 className="text-h3 pt-4">Professional background</h3>
          <p>{doctor.organizationsAfter}</p>
          <ul className="list-disc space-y-1 pl-6">
            {(doctor.organizations ?? []).map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <h3 className="text-h3 pt-4">Family and interests</h3>
          <p>{doctor.family}</p>
          {doctor.interests ? (
            <ul className="list-disc space-y-1 pl-6">
              {doctor.interests.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </article>
  )
}

export function DoctorsPage() {
  return (
    <>
      <SEOHead
        title="Biological Dentists Dr. Clark & Dr. Cox | Amity Gentle Dental"
        description="Meet Dr. Chester V. Clark Jr. and Dr. Lewis Cox, biological dentists in Amity, AR."
        path="/doctors"
      />
      <PageHeader
        title="Our Doctors & Staff"
        intro="Dr. Clark and Dr. Cox practice biological dentistry. Our bilingual staff can provide assistance to both English and Spanish speaking patients."
        image={officePhoto('reception-hallway')}
        imageAlt="Reception area at Amity Gentle Dental"
        nextFill="text-white"
      />
      <section className="bg-white pt-12 lg:pt-16">
        <Container>
          <img
            src={images.teamPhoto}
            alt="The doctors and staff of Amity Gentle Dental on the front porch of the office"
            width={1600}
            height={739}
            className="h-auto w-full rounded-[2rem]"
          />
        </Container>
      </section>
      <div className="bg-white">
        {teamData.map((d) => (
          <DoctorProfile key={d.id} doctor={d} />
        ))}
      </div>
      <CallToAction />
    </>
  )
}
