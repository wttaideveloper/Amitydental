import { SEOHead } from '../components/seo/SEOHead'
import { Container } from '../components/layout/Container'
import { PageHeader } from '../components/ui/PageHeader'
import { PatientFormsList } from '../components/ui/PatientFormsList'
import { patientFormsData } from '../data'
import { officePhoto } from '../lib/images'

export function PatientFormsPage() {
  const d = patientFormsData

  return (
    <>
      <SEOHead title={d.seo.title} description={d.seo.description} path="/patient-forms" />
      <PageHeader
        title={d.title}
        image={officePhoto('waiting-room-entrance')}
        imageAlt="Waiting room and front desk at Amity Gentle Dental"
      />
      <Container className="section-y max-w-4xl">
        <PatientFormsList />
      </Container>
    </>
  )
}
