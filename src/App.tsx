import { Navigate, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { MainLayout } from './components/layout/MainLayout'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { AppointmentsPage } from './pages/AppointmentsPage'
import { BiologicalDentistryPage } from './pages/BiologicalDentistryPage'
import { ContactPage } from './pages/ContactPage'
import { DoctorsPage } from './pages/DoctorsPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OfficePage } from './pages/OfficePage'
import { PatientFormsPage } from './pages/PatientFormsPage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { ServicesPage } from './pages/ServicesPage'
import { SitemapPage } from './pages/SitemapPage'

export default function App() {
  return (
    <HelmetProvider>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="appointments" element={<AppointmentsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="sitemap" element={<SitemapPage />} />
          <Route path="doctors" element={<DoctorsPage />} />
          <Route path="biological-dentistry" element={<BiologicalDentistryPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="office" element={<OfficePage />} />
          <Route path="patient-forms" element={<PatientFormsPage />} />
          {/* Addresses from the earlier version of the site */}
          <Route path="about" element={<Navigate to="/biological-dentistry" replace />} />
          <Route path="our-approach" element={<Navigate to="/biological-dentistry" replace />} />
          <Route path="technology" element={<Navigate to="/biological-dentistry#technology" replace />} />
          <Route path="meet-mr-clark" element={<Navigate to="/doctors" replace />} />
          <Route path="procedures" element={<Navigate to="/services" replace />} />
          <Route path="procedures/:slug" element={<Navigate to="/services" replace />} />
          <Route
            path="mercury-fillings"
            element={<Navigate to="/services/restoring-teeth#mercury-safe-replacement" replace />}
          />
          <Route
            path="soleasleep"
            element={<Navigate to="/services/sleep-apnea-services#solea-sleep" replace />}
          />
          <Route path="blog" element={<Navigate to="/" replace />} />
          <Route path="blog/:slug" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HelmetProvider>
  )
}
